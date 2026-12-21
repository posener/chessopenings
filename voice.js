// Reads sentences aloud: from recordings made with a natural voice, in Claude's voice where the page is
// offered it (Claude shows a reading-aloud bar around the page while it speaks), or in the device's own voice.
// A part with a sentence that has no recording is read by one of the others.
// Voice.say(sentences, {line, done, fail}) calls line(i) as each sentence starts. Only the latest call is heard.
// A sentence's recording is named by a 53-bit hash of its words (cyrb53), in base 36.
const clipKey = s => {
  const t = s.replace(/\s+/g, ' ').trim();
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
};

globalThis.Voice = (() => {
  const synth = window.speechSynthesis, device = !!(synth && window.SpeechSynthesisUtterance);
  const clips = globalThis.CLIPS || new Set(), audio = new Audio();
  let tts = null, banned = false, token = 0, hooks = null, rate = 1, touched = false, keep = [], gap = 0, change = () => {};

  const V = {
    key: clipKey,
    on: false, drawn: false, problem: '', who: '',
    // What can read, best first: 'natural' (recordings), 'claude', 'device'.
    get choices() { return [clips.size && 'natural', tts && !banned && 'claude', device && 'device'].filter(Boolean); },
    get ready() { return !banned && V.choices.length > 0 && !V.problem; },
    get touched() { return touched; },
    onChange(f) { change = f; },
    choose(w) { V.who = w; V.problem = ''; },
    speed(r) { rate = r; tts?.setRate?.(r); audio.defaultPlaybackRate = audio.playbackRate = r; },
    stop() { token++; hooks = null; clearTimeout(gap); audio.pause(); tts?.stop().catch(() => {}); if (device) synth.cancel(); },
    say(texts, h) {
      V.stop();
      const mine = token;
      hooks = h;
      if (banned || !texts.length) return h.fail?.();
      const recorded = texts.every(t => clips.has(clipKey(t))), who = V.choices.includes(V.who) ? V.who : V.choices[0];
      if (who === 'natural' && recorded) return natural_(texts, h, mine);
      const other = who !== 'natural' ? who : device ? 'device' : tts ? 'claude' : '';
      other === 'claude' ? claude_(texts, h, mine) : other === 'device' ? device_(texts, h, mine) : h.fail?.();
    },
  };

  function natural_(texts, h, mine, from = 0) {
    const url = t => `voice/${clipKey(t)}.m4a`;
    let i = from;
    const next = () => {
      if (mine !== token) return;
      if (i >= texts.length) return h.done?.();
      const k = i++;
      audio.src = url(texts[k]);
      audio.defaultPlaybackRate = audio.playbackRate = rate;
      audio.onended = () => { if (mine === token) gap = setTimeout(next, 160); };
      audio.onerror = () => fallback(k);
      audio.play().then(() => { if (mine === token) h.line?.(k); }, e => { if (e?.name !== 'AbortError') fallback(k); });
      if (texts[k + 1]) fetch(url(texts[k + 1])).catch(() => {}); // so the next one is at hand
    };
    // A recording that does not play (offline before it was kept, say): the rest goes to another voice.
    const fallback = k => {
      if (mine !== token) return;
      const rest = { ...h, line: j => h.line?.(j + k) };
      device ? device_(texts.slice(k), rest, mine) : tts ? claude_(texts.slice(k), rest, mine) : h.fail?.();
    };
    next();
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
      if (why !== 'not-allowed' && V.who === 'device') { V.problem = 'This app did not play the voice. Opening the page in your phone’s browser usually fixes it.'; change(); }
      h.fail?.();
    };
    next();
  }
  const score = v => (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 4 : 0) + (/google|samantha|daniel|karen/i.test(v.name) ? 2 : 0) + (/en[-_](US|GB)/i.test(v.lang) ? 1 : 0);

  // Phones only allow sound after a touch, and the first sound has to come from that touch:
  // a moment of silence for the recordings' player and for the device voice.
  const hush = (() => { const n = 800, b = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true);
    for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); })();
  const wake = () => {
    if (touched) return;
    touched = true;
    if (clips.size) { audio.src = hush; audio.play().catch(() => {}); }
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
