// Reads sentences aloud: in Claude's voice where the page is offered it (Claude shows a reading-aloud bar
// around the page while it speaks), or in the device's own voice.
// Voice.say(sentences, {line, done, fail}) calls line(i) as each sentence starts. Only the latest call is heard.
globalThis.Voice = (() => {
  const synth = window.speechSynthesis, device = !!(synth && window.SpeechSynthesisUtterance);
  let tts = null, banned = false, token = 0, hooks = null, rate = 1, touched = false, speaking = false, keep = [], change = () => {};

  const V = {
    on: false, drawn: false, problem: '', who: '',
    // What can read, best first: 'claude', 'device'.
    get choices() { return [tts && !banned && 'claude', device && 'device'].filter(Boolean); },
    get ready() { return !banned && V.choices.length > 0 && !V.problem; },
    get touched() { return touched; },
    get busy() { return speaking; }, // something is being read, or about to be
    onChange(f) { change = f; },
    choose(w) { V.who = w; V.problem = ''; },
    speed(r) { rate = r; tts?.setRate?.(r); },
    stop() { token++; hooks = null; speaking = false; tts?.stop().catch(() => {}); if (device) synth.cancel(); },
    say(texts, h) {
      V.stop();
      const mine = token, ends = f => () => { if (mine === token) speaking = false; f?.(); };
      hooks = h = { line: h.line, done: ends(h.done), fail: ends(h.fail) };
      speaking = true;
      if (banned || !texts.length) return h.fail();
      const who = V.choices.includes(V.who) ? V.who : V.choices[0];
      who === 'claude' ? claude_(texts, h, mine) : who === 'device' ? device_(texts, h, mine) : h.fail?.();
    },
  };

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

  function device_(texts, h, mine) {
    if (!device) return h.fail?.();
    const best = synth.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => score(b) - score(a))[0];
    let i = 0, guard = 0;
    const next = () => {
      clearTimeout(guard);
      if (mine !== token) return;
      if (i >= texts.length) return h.done?.();
      const k = i++, u = new SpeechSynthesisUtterance(texts[k]);
      let begun = false;
      keep = [u]; // some browsers drop an utterance nobody holds
      if (best) u.voice = best;
      u.lang = best?.lang || 'en-US';
      u.rate = rate * 0.95;
      u.onstart = () => { if (mine !== token || begun) return; begun = true; h.line?.(k); clearTimeout(guard); guard = setTimeout(next, 4000 + texts[k].length * 130 / rate); };
      u.onend = () => { if (mine === token) next(); };
      u.onerror = e => { if (mine !== token || e.error === 'canceled' || e.error === 'interrupted') return; clearTimeout(guard); silent(e.error); };
      guard = setTimeout(() => { if (!begun) silent('silent'); }, 4000);
      synth.speak(u);
    };
    const silent = why => {
      if (mine !== token) return;
      if (tts && why !== 'not-allowed') return claude_(texts.slice(Math.max(0, i - 1)), { ...h, line: k => h.line?.(k + Math.max(0, i - 1)) }, mine);
      if (why !== 'not-allowed' && V.who === 'device') { V.problem = matchMedia('(pointer: fine)').matches ? 'This browser did not play the voice. Quitting the browser completely and opening it again often fixes it.' : 'This app did not play the voice. Opening the page in your phone’s browser usually fixes it.'; change(); }
      h.fail?.();
    };
    next();
  }
  const score = v => (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 4 : 0) + (/google|samantha|daniel|karen/i.test(v.name) ? 2 : 0) + (/en[-_](US|GB)/i.test(v.lang) ? 1 : 0);

  // Phones only allow sound after a touch, and the first sound has to come from that touch: a moment of silence.
  const wake = () => {
    if (touched) return;
    touched = true;
    if (device && V.who !== 'claude' && !synth.speaking) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }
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
