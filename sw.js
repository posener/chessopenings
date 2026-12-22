// Keeps the trainer working offline. The page and its files come from the network when it answers
// within 3 seconds, so changes show at once; otherwise from the copy kept here. Fonts and recordings come
// from the copy once they have been fetched: a recording never changes, since its name is a hash of its words.
// So do the natural voice's code files, whose addresses name their exact version. The voice's model is kept by its own library.
const KEEP = 'openings-v3';
const FILES = ['./', 'rules.js', 'openings.js', 'lessons.js', 'course.js', 'voice/clips.js', 'voice/live.js', 'voice.js', 'app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(KEEP).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// The page's address carries the place in the lesson (?line=...). It is one page, so one copy is kept, without that part.
const name = r => (r.mode === 'navigate' ? r.url.split('?')[0] : r);
const keep = (r, res) => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(KEEP).then(c => c.put(name(r), copy)); } return res; };
const kept = r => caches.match(name(r), { ignoreSearch: r.mode !== 'navigate' }).then(m => m || (r.mode === 'navigate' ? caches.match('./') : undefined));

// Always asks the server (a quick check when nothing changed), so the page and its scripts never mix versions.
function fresh(r) {
  const net = fetch(r.url, { cache: 'no-cache' }).then(res => keep(r, res));
  const slow = new Promise(ok => setTimeout(ok, 3000)).then(() => kept(r)).then(m => m || net);
  return Promise.race([net, slow]).catch(() => kept(r).then(m => m || Response.error()));
}

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin && /\/voice\/[^/]+\.m4a$/.test(u.pathname)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => keep(r, res))));
  else if (u.origin === location.origin) e.respondWith(fresh(r));
  else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$|^cdn\.jsdelivr\.net$/.test(u.hostname)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => keep(r, res))));
});
