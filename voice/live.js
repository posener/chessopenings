// The natural voice, made on this device: Kokoro (82 million parameters) on the graphics chip, in a worker
// so the board stays smooth while it works. The model is downloaded once and kept in the browser's file storage.
// In:  {load: true} | {make: {id, text, speed, soon}} | {hurry: id} | {order: [ids]} | {drop: [ids]}
// Out: {got, of} while the model arrives | {loaded: true} | {start: id} | {id, wav, secs, ms} | {id, error} | {error}
const LIB = 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm', HUB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/+esm', MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX', VOICE = 'af_heart';

// Words the voice says wrongly, spelled the way it says them right.
const SAY = [
  [/\bGiuoco\b/g, 'Joo-oko'], [/\bCaro-Kann\b/g, 'Kahro Kahn'], [/\bPirc\b/g, 'Peerts'], [/\bRuy\b/g, 'Rooey'], [/\bPetrov\b/g, 'Petroff'],
  [/\bPanov\b/g, 'Pahnoff'], [/\bPhilidor\b/g, 'Feelidor'], [/\bChigorin\b/g, 'Chee Gorin'], [/\bAlapin\b/g, 'Allapin'],
  [/\bNimzowitsch\b/g, 'Nimzovitch'], [/\bTartakower\b/g, 'Tartakover'],
  // The letter of the a-file, not the word "a".
  [/\b(the|White's|Black's) A (pawns?|file)\b/g, '$1 Eigh $2'], [/\bA(?= takes [A-H][1-8])/g, 'Eigh'],
];
const fix = t => SAY.reduce((s, [a, b]) => s.replace(a, b), t);

// Keeps the model's files in the browser's own file storage. The usual cache refuses a file this big on some
// browsers, and then the model would be downloaded again on every visit. A file counts once its ".ok" mark exists.
const shelf = {
  dir: null,
  folder: async () => (shelf.dir ??= await (await navigator.storage.getDirectory()).getDirectoryHandle('voice', { create: true })),
  name: k => String(k).replace(/^https?:\/\/[^/]+\//, '').replace(/[^\w.-]+/g, '_').slice(-150),
  async match(k) {
    try {
      const d = await shelf.folder(), n = shelf.name(k);
      await d.getFileHandle(n + '.ok');
      const f = await (await d.getFileHandle(n)).getFile();
      return new Response(f, { headers: { 'content-length': String(f.size) } });
    } catch { return undefined; }
  },
  async put(k, res) {
    let a = null;
    try {
      const d = await shelf.folder(), n = shelf.name(k), r = res.body.getReader();
      a = await (await d.getFileHandle(n, { create: true })).createSyncAccessHandle();
      a.truncate(0);
      for (let at = 0; ;) { const { done, value } = await r.read(); if (done) break; at += a.write(value, { at }); }
      a.flush(); a.close(); a = null;
      await d.getFileHandle(n + '.ok', { create: true });
    } catch (e) { a?.close(); console.warn('The natural voice could not be kept on this device:', e); }
  },
};

let tts = null, jobs = [], busy = false;

onmessage = ({ data: d }) => {
  if (d.load) load();
  if (d.make) {
    // What is about to be said goes before what is made in advance.
    const at = d.make.soon ? jobs.findIndex(j => !j.soon) : -1;
    at < 0 ? jobs.push(d.make) : jobs.splice(at, 0, d.make);
    run();
  }
  if (d.hurry !== undefined) {
    const k = jobs.findIndex(j => j.id === d.hurry);
    if (k >= 0) { const [j] = jobs.splice(k, 1), at = jobs.findIndex(x => !x.soon); j.soon = true; at < 0 ? jobs.push(j) : jobs.splice(at, 0, j); }
  }
  if (d.order) {
    // Made in advance: the nearest first, wherever the lesson has moved to.
    const at = new Map(d.order.map((id, k) => [id, k])), rank = j => (j.soon ? -1 : at.get(j.id) ?? Infinity);
    jobs.sort((a, b) => rank(a) - rank(b) || 0);
  }
  if (d.drop) jobs = jobs.filter(j => !d.drop.includes(j.id));
};

async function load() {
  try {
    const [{ KokoroTTS }, { env }] = await Promise.all([import(LIB), import(HUB)]);
    Object.assign(env, { useBrowserCache: false, useCustomCache: true, customCache: shelf });
    const seen = {};
    tts = await KokoroTTS.from_pretrained(MODEL, {
      dtype: 'fp32', device: 'webgpu',
      progress_callback: p => {
        if (p.status !== 'progress' || !p.total) return;
        seen[p.file] = [p.loaded, p.total];
        const all = Object.values(seen);
        postMessage({ got: all.reduce((s, x) => s + x[0], 0), of: all.reduce((s, x) => s + x[1], 0) });
      },
    });
    postMessage({ loaded: true });
    run();
  } catch (e) {
    postMessage({ error: String(e?.message || e) });
  }
}

async function run() {
  if (busy || !tts) return;
  busy = true;
  while (jobs.length) {
    const { id, text, speed } = jobs.shift();
    postMessage({ start: id });
    try {
      const t0 = performance.now(), a = await tts.generate(fix(text), { voice: VOICE, speed });
      const ms = performance.now() - t0, pcm = trim(a.audio, a.sampling_rate), wav = encode(pcm, a.sampling_rate);
      postMessage({ id, wav, secs: pcm.length / a.sampling_rate, ms }, [wav]);
    } catch (e) {
      postMessage({ id, error: String(e?.message || e) });
    }
  }
  busy = false;
}

// Cuts the silence before and after the words, leaving 40 ms, so sentences follow each other at an even pace.
function trim(x, rate) {
  const pad = Math.round(rate * 0.04), loud = v => Math.abs(v) > 0.004;
  let a = 0, b = x.length - 1;
  while (a < b && !loud(x[a])) a++;
  while (b > a && !loud(x[b])) b--;
  return x.subarray(Math.max(0, a - pad), Math.min(x.length, b + pad));
}

// 16-bit mono WAV, which every browser's audio player can play.
function encode(x, rate) {
  const b = new DataView(new ArrayBuffer(44 + x.length * 2)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); b.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 0x7fff, true);
  return b.buffer;
}
