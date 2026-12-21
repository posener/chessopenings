// The trainer's sync server. A player signs in with Google; this checks Google's signed token, then keeps
// that player's progress, one record per lesson, the newer version of each one winning.
// Only Google's account number (sub) is stored: no name and no email.
//
// POST /login     {credential} from Google, as JSON (answers {token, name}) or as the form Google posts in its
//                 redirect mode (answers with a redirect to the app, the token in the address's #fragment)
// GET  /progress  Authorization: Bearer <token>  -> {docs: {lessonId: record}}
// POST /progress  {docs: {lessonId: record}}; a record carries `last`, the time it was made, and is kept only
//                 when it is newer than the stored one
// POST /logout    ends the session

const APP = 'https://posener.github.io/chessopenings/';
const ORIGINS = new Set(['https://posener.github.io', 'http://localhost:8766', 'http://127.0.0.1:8766']);
const ID = /^[\w.~-]{1,60}$/, MAX_RECORD = 4096, MAX_RECORDS = 400, DAY = 864e5;
const UPSERT = `INSERT INTO progress (sub, id, data, last) VALUES (?, ?, ?, ?)
  ON CONFLICT (sub, id) DO UPDATE SET data = excluded.data, last = excluded.last WHERE excluded.last > progress.last`;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin');
    const cors = ORIGINS.has(origin) ? { 'access-control-allow-origin': origin, vary: 'origin' } : {};
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400' } });
    }
    try {
      const res = await route(req, env, new URL(req.url));
      for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
      return res;
    } catch (e) {
      return json({ error: e.status ? e.message : 'The server failed.' }, e.status || 500, cors);
    }
  },
};

async function route(req, env, url) {
  const at = `${req.method} ${url.pathname}`;
  if (at === 'POST /login') return login(req, env);
  if (at === 'GET /progress') return json({ docs: await read(env, await who(req, env)) });
  if (at === 'POST /progress') return json(await write(env, await who(req, env), await body(req)));
  if (at === 'POST /logout') {
    const t = bearer(req);
    if (t) await env.DB.prepare('DELETE FROM sessions WHERE hash = ?').bind(await hash(t)).run();
    return json({ ok: true });
  }
  // Local testing only: .dev.vars sets DEV_LOGIN, and it is never deployed.
  if (at === 'POST /dev-login' && env.DEV_LOGIN === '1') { const b = await body(req); return json({ ...(await open(env, 'dev:' + b.sub)), name: 'Tester' }); }
  if (at === 'GET /') return new Response(`Progress sync for ${APP}\n`, { headers: { 'content-type': 'text/plain' } });
  throw fail('Not found.', 404);
}

async function login(req, env) {
  const form = !(req.headers.get('content-type') || '').includes('json');
  const data = form ? Object.fromEntries(await req.formData()) : await body(req);
  const claims = await verify(String(data.credential || ''), env.GOOGLE_CLIENT_ID);
  const { token } = await open(env, claims.sub), name = claims.given_name || claims.name || '';
  if (form) return new Response(null, { status: 303, headers: { location: `${APP}#signin=${token}&name=${encodeURIComponent(name)}` } });
  return json({ token, name });
}

// A new session: the player keeps the token, the server keeps only its hash.
async function open(env, sub) {
  const token = b64url(crypto.getRandomValues(new Uint8Array(32))), now = Date.now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO sessions (hash, sub, made, used) VALUES (?, ?, ?, ?)').bind(await hash(token), sub, now, now),
    env.DB.prepare('DELETE FROM sessions WHERE used < ?').bind(now - 400 * DAY),
  ]);
  return { token };
}

async function who(req, env) {
  const t = bearer(req), h = t && await hash(t);
  const row = h && await env.DB.prepare('SELECT sub, used FROM sessions WHERE hash = ?').bind(h).first();
  if (!row) throw fail('Signed out.', 401);
  if (Date.now() - row.used > DAY) await env.DB.prepare('UPDATE sessions SET used = ? WHERE hash = ?').bind(Date.now(), h).run();
  return row.sub;
}

async function read(env, sub) {
  const { results } = await env.DB.prepare('SELECT id, data FROM progress WHERE sub = ?').bind(sub).all();
  return Object.fromEntries(results.map(r => [r.id, JSON.parse(r.data)]));
}

async function write(env, sub, b) {
  const rows = Object.entries(b?.docs || {}).map(([id, v]) => {
    const data = JSON.stringify(v);
    if (!ID.test(id) || !v || typeof v !== 'object' || !Number.isFinite(v.last) || data.length > MAX_RECORD) throw fail(`Bad record ${id}.`);
    return [id, data, v.last];
  });
  if (!rows.length) return { ok: true };
  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM progress WHERE sub = ?').bind(sub).first();
  if (n + rows.length > MAX_RECORDS * 2) throw fail('Too many records.');
  await env.DB.batch(rows.map(([id, data, last]) => env.DB.prepare(UPSERT).bind(sub, id, data, last)));
  return { ok: true };
}

// ---------- Google's token ----------
let keys = null, keysUntil = 0;
async function googleKeys(fresh) {
  if (fresh || !keys || Date.now() > keysUntil) {
    const r = await fetch('https://www.googleapis.com/oauth2/v3/certs');
    const age = +((/max-age=(\d+)/.exec(r.headers.get('cache-control') || '') || [])[1] || 3600);
    keys = (await r.json()).keys;
    keysUntil = Date.now() + age * 1000;
  }
  return keys;
}

async function verify(jwt, audience) {
  if (!audience) throw fail('Google sign-in is not set up yet.', 503);
  const [h, p, s] = jwt.split('.');
  if (!s) throw fail('Sign-in was not accepted.', 401);
  let head, claims;
  try { head = JSON.parse(text(h)); claims = JSON.parse(text(p)); } catch { throw fail('Sign-in was not accepted.', 401); }
  const pick = ks => ks.find(k => k.kid === head.kid);
  const jwk = head.alg === 'RS256' && (pick(await googleKeys()) || pick(await googleKeys(true)));
  if (!jwk) throw fail('Sign-in was not accepted.', 401);
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const signed = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes(s), new TextEncoder().encode(`${h}.${p}`));
  const now = Date.now() / 1000;
  if (!signed || claims.aud !== audience || !['accounts.google.com', 'https://accounts.google.com'].includes(claims.iss) || !(claims.exp > now - 60) || !claims.sub) {
    throw fail('Sign-in was not accepted.', 401);
  }
  return claims;
}

// ---------- small helpers ----------
const json = (o, status = 200, headers = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', ...headers } });
const fail = (message, status = 400) => Object.assign(new Error(message), { status });
const bearer = req => (/^Bearer (\S+)$/.exec(req.headers.get('authorization') || '') || [])[1];
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4)), c => c.charCodeAt(0));
const text = s => new TextDecoder().decode(bytes(s));
const b64url = a => btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function hash(t) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
  return [...d].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function body(req) {
  const t = await req.text();
  if (t.length > 300000) throw fail('Too big.', 413);
  try { return JSON.parse(t); } catch { throw fail('Bad request.'); }
}
