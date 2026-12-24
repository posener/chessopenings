// Reads sentences aloud: in Claude's voice where the page is offered it (Claude shows a reading-aloud bar
// around the page while it speaks), or in the device's own voice.
// Voice.say(sentences, {line, done, fail}) calls line(i) as each sentence starts. Only the latest call is heard.
globalThis.Voice = (() => {
  const synth = window.speechSynthesis, device = !!(synth && window.SpeechSynthesisUtterance);
  let tts = null, banned = false, token = 0, hooks = null, rate = 1, touched = false, speaking = false, keep = [], change = () => {};
  let primed = false, cleared = 0, lost = 0; // lost: times only the second try was heard
  const android = /android/i.test(navigator.userAgent);
  if (device) synth.getVoices(); // starts the device's voice engine now: on Android that takes a while
  // An iPhone mutes a page's voice while the phone is on silent, unless the page plays media. So the page says
  // that it does, and plays 50 ms of silence as a sound file.
  const SILENCE = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACA' + 'gICA'.repeat(133);
  const asMedia = () => {
    if (android) return; // only an iPhone needs this
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    if (primed) return;
    primed = true;
    new Audio(SILENCE).play().catch(() => { primed = false; }); // refused without a tap: try again next time
  };

  const V = {
    on: false, drawn: false, problem: '', who: '',
    // What can read, best first: 'claude', 'device'.
    get choices() { return [tts && !banned && 'claude', device && 'device'].filter(Boolean); },
    get ready() { return !banned && V.choices.length > 0; },
    get touched() { return touched; },
    get busy() { return speaking; }, // something is being read, or about to be
    onChange(f) { change = f; },
    choose(w) { V.who = w; V.problem = ''; },
    speed(r) { rate = r; tts?.setRate?.(r); },
    stop() { token++; hooks = null; speaking = false; tts?.stop().catch(() => {}); hush(); },
    say(texts, h) {
      V.stop();
      const mine = token, ends = f => () => { if (mine === token) speaking = false; f?.(); };
      hooks = h = { line: h.line, done: ends(h.done), fail: ends(h.fail) };
      speaking = true;
      if (banned || !texts.length) return h.fail();
      const who = V.choices.includes(V.who) ? V.who : V.choices[0];
      if (who === 'claude') return claude_(texts, h, mine);
      if (who !== 'device') return h.fail?.();
      asMedia();
      // After silence the lesson no longer waits for the voice. It is still tried, since it may come back.
      if (V.problem) { h.fail(); hooks = h = {}; }
      device_(texts, h, mine);
    },
  };

  // Stops the device's voice, if it has anything to say.
  function hush() {
    if (!device || !(synth.speaking || synth.pending)) return;
    synth.cancel();
    cleared = Date.now();
  }

  function claude_(texts, h, mine) {
    tts.speak(texts.map((text, i) => ({ text, id: mine + ':' + i, language: 'en', gapBeforeMs: 120 })), { rate })
      .then(() => { if (mine === token) h.done?.(); })
      .catch(e => {
        if (e?.code === 'not_granted') { banned = true; V.on = false; change(); }
        if (mine !== token) return;
        if (['rate_limited', 'unavailable', 'upstream_error'].includes(e?.code) && device) return device_(texts, h, mine);
        h.fail?.();
      });
  }

  // `plain`: the second try, after silence, with whatever voice the device picks by itself.
  function device_(texts, h, mine, plain) {
    if (!device) return h.fail?.();
    const best = plain || lost > 1 ? null : synth.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => score(b) - score(a))[0];
    let i = 0, guard = 0, over = false;
    const next = () => {
      clearTimeout(guard);
      if (over || mine !== token) return;
      if (i >= texts.length) return h.done?.();
      const k = i++, u = new SpeechSynthesisUtterance(texts[k]);
      let begun = false;
      keep = [u]; // some browsers drop an utterance nobody holds
      if (best) u.voice = best;
      u.lang = (best?.lang || 'en-US').replace('_', '-');
      u.rate = rate * 0.95;
      u.onstart = () => {
        if (over || mine !== token || begun) return;
        begun = true;
        if (plain && !k) lost++;
        if (V.problem) { V.problem = ''; change(); }
        h.line?.(k);
        clearTimeout(guard);
        guard = setTimeout(next, 4000 + texts[k].length * 130 / rate);
      };
      u.onend = () => { if (mine === token) next(); };
      u.onerror = e => { if (over || mine !== token || e.error === 'canceled' || e.error === 'interrupted') return; clearTimeout(guard); silent(e.error); };
      guard = setTimeout(() => {
        if (begun) return;
        // Android's voice engine can take many seconds to get ready, and has no voices until then. A cancel
        // would drop the sentence it holds. So the lesson goes on, and the sentence is read when it is ready.
        if (!android || synth.getVoices().length) return silent('silent');
        report('still getting ready');
        h.fail?.();
        h = {};
      }, 4000);
      synth.resume(); // an iPhone can leave the voice paused after the app was in the background
      synth.speak(u);
    };
    const silent = why => {
      if (over || mine !== token) return;
      over = true;
      const from = Math.max(0, i - 1), rest = texts.slice(from), on = { ...h, line: k => h.line?.(k + from) };
      if (tts && why !== 'not-allowed') return claude_(rest, on, mine);
      if (!plain && why !== 'not-allowed') { hush(); return device_(rest, on, mine, true); }
      if (why !== 'not-allowed') report(why);
      h.fail?.();
    };
    // An iPhone can lose a sentence that is queued in the same instant as a cancel.
    const wait = cleared + 100 - Date.now();
    if (wait > 0) setTimeout(next, wait);
    else next();
  }
  // The menu says so when the device gives no sound, with what to try and what happened.
  function report(why) {
    if (V.who !== 'device') return;
    const what = matchMedia('(pointer: fine)').matches ? 'This browser did not play the voice. Quitting the browser completely and opening it again often fixes it.'
      : android ? 'This phone did not play the voice. Restarting the phone may fix it. If not, see whether a sample plays in the phone’s “Text-to-speech” settings.'
      : 'This app did not play the voice. Closing it completely and opening it again often fixes it. If not, open the page in your phone’s browser.';
    V.problem = `${what} (Details: ${why}, ${synth.getVoices().length} voices.)`;
    change();
  }
  const score = v => (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 4 : 0) + (/google|samantha|daniel|karen/i.test(v.name) ? 2 : 0) + (/en[-_](US|GB)/i.test(v.lang) ? 1 : 0);

  // Phones only allow sound after a touch, and the first sound has to come from that touch: a moment of silence.
  // A swipe that only scrolls the page does not count, so that waits for a tap.
  const wake = () => {
    if (touched || navigator.userActivation?.isActive === false) return;
    touched = true;
    if (!device || V.who === 'claude') return;
    if (V.on) asMedia();
    // Android needs only the tap itself, so nothing is queued there ahead of the first sentence.
    if (!android && !synth.speaking) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }
  };
  for (const e of ['touchend', 'click', 'keydown']) addEventListener(e, wake, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { const h = hooks; V.stop(); h?.fail?.(); } });

  V.connect = async slot => {
    const got = await window.claude?.use?.('tts');
    if (!got) return;
    tts = got;
    V.problem = '';
    tts.onLine(({ id }) => { const [t, i] = String(id).split(':').map(Number); if (t === token) hooks?.line?.(i); });
    tts.onState(({ state, reason }) => { if (state === 'idle' && reason === 'viewer_stopped') { V.on = false; change(); } });
    slot.hidden = false;
    V.drawn = !!(await tts.soundButton?.(slot, { tone: 'light' }).catch(() => false));
    slot.hidden = !V.drawn;
    if (V.drawn) tts.onSound(({ on }) => { V.on = on; change(true); });
    change();
  };
  return V;
})();
