// Reads sentences aloud: in the natural voice made on this device when it is switched on (voice/live.js),
// from recordings made with it, in Claude's voice where the page is offered it (Claude shows a reading-aloud bar
// around the page while it speaks), or in the device's own voice.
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
  let tts = null, banned = false, token = 0, hooks = null, rate = 1, touched = false, keep = [], gap = 0, change = () => {}, liveChange = () => {};

  const V = {
    key: clipKey,
    on: false, drawn: false, problem: '', who: '',
    // What can read, best first: 'natural' (recordings), 'claude', 'device'.
    get choices() { return [clips.size && 'natural', tts && !banned && 'claude', device && 'device'].filter(Boolean); },
    get ready() { return !banned && V.choices.length > 0 && !V.problem; },
    get touched() { return touched; },
    onChange(f) { change = f; },
    onLive(f) { liveChange = f; },
    choose(w) { V.who = w; V.problem = ''; },
    speed(r) { rate = r; tts?.setRate?.(r); if (live.state !== 'on') audio.defaultPlaybackRate = audio.playbackRate = r; },
    stop() { token++; hooks = null; clearTimeout(gap); audio.pause(); tts?.stop().catch(() => {}); if (device) synth.cancel(); drop(a => a.soon); },
    say(texts, h) {
      V.stop();
      const mine = token;
      hooks = h;
      if (banned || !texts.length) return h.fail?.();
      if (live.state === 'on') return live_(texts, h, mine);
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
    if (clips.size || live.state !== 'off') unlock();
    if (device && V.who !== 'claude' && !synth.speaking) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }
  };
  const unlock = () => { audio.src = hush; audio.play().catch(() => {}); };
  for (const e of ['touchend', 'click', 'keydown']) addEventListener(e, wake, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { const h = hooks; V.stop(); h?.fail?.(); } });

  // ---------- the natural voice, made on this device ----------
  // The worker makes one sentence at a time: first what is being said, then what will most likely be said next.
  // Each sentence is kept, at its speed, so going back and hearing it again is instant.
  const live = { state: 'off', got: 0, of: 0, error: '' }, FAST = 0.8, KEEP = 320; // sentences: more than a whole lesson
  const TEST = ['The knight comes out and guards the centre.', 'Black answers in the centre, and the bishop can come out.'];
  const asks = new Map(), made = new Map(); // job -> what waits for it; words at a speed -> {id, p, url}
  let worker = null, ids = 0, now = -1, loaded = null;
  V.live = live;

  // Sentences, so the first one can be heard while the rest are made. A short one joins the next.
  const pieces = t => {
    const out = [];
    for (const x of (t.match(/[^.!?]+(?:[.!?]+['")\]]*|$)/g) || [t]).map(x => x.trim()).filter(Boolean)) out.length && out.at(-1).length < 24 ? (out[out.length - 1] += ' ' + x) : out.push(x);
    return out;
  };
  function make(text, soon, keep) {
    const key = rate + ' ' + text, had = made.get(key);
    if (had) {
      made.delete(key); made.set(key, had);
      const a = asks.get(had.id);
      if (soon && a && !a.soon) { a.soon = true; worker.postMessage({ hurry: had.id }); }
      return had.p;
    }
    const id = ++ids, rec = { id, url: '' };
    rec.p = new Promise((ok, no) => asks.set(id, { key, soon, keep, ok, no }));
    rec.p.catch(() => {});
    made.set(key, rec);
    // The model's own pace changes less than the device voice's at the fast end, so faster speeds ask it for a little more.
    worker.postMessage({ make: { id, text, speed: rate > 1 ? rate + .1 : rate, soon } });
    for (const [k, x] of made) { if (made.size <= KEEP) break; if (asks.has(x.id)) continue; URL.revokeObjectURL(x.url); made.delete(k); }
    return rec.p;
  }
  // Takes back the jobs that are no longer wanted and not yet begun.
  function drop(which) {
    if (!worker) return;
    const gone = [];
    for (const [id, a] of asks) if (id !== now && !a.keep && which(a)) { gone.push(id); asks.delete(id); made.delete(a.key); a.no(new Error('dropped')); }
    if (gone.length) worker.postMessage({ drop: gone });
  }
  function heard({ data: d }) {
    if (d.of) { live.got = d.got; live.of = d.of; return liveChange(); }
    if (d.loaded) return loaded?.ok();
    if (d.start !== undefined) { now = d.start; return; }
    if (d.id !== undefined) {
      const a = asks.get(d.id);
      asks.delete(d.id);
      if (now === d.id) now = -1;
      if (!a) return;
      if (d.error) { made.delete(a.key); return a.no(new Error(d.error)); }
      const url = URL.createObjectURL(new Blob([d.wav], { type: 'audio/wav' })), rec = made.get(a.key);
      if (rec?.id === d.id) rec.url = url;
      return a.ok({ url, secs: d.secs, ms: d.ms });
    }
    if (d.error) loaded ? loaded.no(new Error(d.error)) : off('failed', d.error);
  }
  function off(state, why) {
    worker?.terminate();
    loaded?.no(new Error('off'));
    worker = null; loaded = null; now = -1;
    for (const a of asks.values()) a.no(new Error('off'));
    asks.clear();
    for (const x of made.values()) if (x.url) URL.revokeObjectURL(x.url);
    made.clear();
    Object.assign(live, { state, error: why ? String(why.message || why) : '' });
    if (why) console.warn('Natural voice:', why);
    change();
  }
  const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('too slow')), ms))]);

  // Whether this device could run it at all: it needs WebGPU, and a phone with little memory would not cope.
  V.canLive = async () => {
    if (!navigator.gpu || !window.Worker || (navigator.deviceMemory || 8) < 4) return false;
    try { return !!(await navigator.gpu.requestAdapter()); } catch { return false; }
  };
  // Starts the natural voice. With check (the first time), it makes sure the device is fast enough: a sentence
  // must take less time to make than to say. Resolves with the state it ends in: 'on', 'slow' or 'failed'.
  V.liveOn = async check => {
    if (worker) return live.state;
    unlock(); // the switch is a touch, so the player may sound later
    Object.assign(live, { state: 'loading', got: 0, of: 0, error: '' });
    change();
    worker = new Worker(new URL('voice/live.js', document.baseURI), { type: 'module' });
    worker.onmessage = heard;
    worker.onerror = e => { e.preventDefault?.(); loaded ? loaded.no(new Error(e.message || 'The voice did not start.')) : off('failed', e.message || 'The voice stopped.'); };
    navigator.storage?.persist?.().catch(() => {});
    try {
      await new Promise((ok, no) => { loaded = { ok, no }; worker.postMessage({ load: true }); });
      loaded = null;
      if (check) {
        live.state = 'checking';
        change();
        await within(make('Ready.', true, true), 60000);
        let best = Infinity;
        for (const t of TEST) { const r = await within(make(t, true, true), 30000); best = Math.min(best, r.ms / 1000 / r.secs); if (best < FAST) break; }
        if (best >= FAST) { off('slow', `a sentence took ${best.toFixed(2)} times as long to make as to say`); forget(); return 'slow'; }
      }
      live.state = 'on';
      change();
      return 'on';
    } catch (e) {
      if (worker || live.state !== 'off') { off('failed', e); if (check) forget(); }
      return live.state;
    }
  };
  V.liveOff = () => off('off');
  // Frees the space the model takes on a device that cannot use it.
  const forget = () => navigator.storage?.getDirectory?.().then(d => d.removeEntry('voice', { recursive: true })).catch(() => {});
  // Makes in advance what will most likely be said next.
  V.warm = texts => {
    if (live.state !== 'on') return;
    // Never more than is kept, or the first would be thrown out to make the last.
    const list = [...new Set(texts.flatMap(pieces))].slice(0, KEEP - 60), want = new Set(list.map(t => rate + ' ' + t));
    drop(a => !a.soon && !want.has(a.key));
    list.forEach(t => make(t, false));
    worker.postMessage({ order: list.map(t => made.get(rate + ' ' + t)?.id).filter(Boolean) });
  };

  function live_(texts, h, mine) {
    const parts = texts.flatMap((t, k) => pieces(t).map(p => ({ k, p }))), jobs = parts.map(x => make(x.p, true));
    let i = 0;
    const next = () => {
      if (mine !== token) return;
      if (i >= parts.length) return h.done?.();
      const j = i++;
      jobs[j].then(c => {
        if (mine !== token) return;
        audio.src = c.url;
        audio.defaultPlaybackRate = audio.playbackRate = 1;
        audio.onended = () => { if (mine === token) gap = setTimeout(next, parts[j + 1]?.k === parts[j].k ? 180 : 260); };
        audio.onerror = () => fallback(j);
        audio.play().then(() => { if (mine === token && (!j || parts[j - 1].k !== parts[j].k)) h.line?.(parts[j].k); }, e => { if (e?.name !== 'AbortError') fallback(j); });
      }, () => fallback(j));
    };
    // A sentence that could not be made or played: the rest goes to another voice.
    const fallback = j => {
      if (mine !== token) return;
      const k = parts[j].k, rest = { ...h, line: x => h.line?.(x + k) };
      device ? device_(texts.slice(k), rest, mine) : tts ? claude_(texts.slice(k), rest, mine) : h.fail?.();
    };
    next();
  }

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
