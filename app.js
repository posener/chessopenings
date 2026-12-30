// The trainer: lessons on a board, drawn and spoken reasons, spaced repetition, saved progress.
{
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const DAYS = [0, 1, 3, 7, 16, 35, 90]; // gap after reaching each level
  const R = Rules, L = Lessons;

  // ---------- pieces ----------
  const ART = {
    p: ['M22.5 9a5.2 5.2 0 0 1 3.3 9.2C29.5 20 31 24 29.500 28c3.500 2 6 5.500 6 11h-26c0-5.500 2.500-9 6-11-1.500-4 0-8 3.700-9.800A5.200 5.200 0 0 1 22.500 9z', 'M15.500 28.500h14'],
    r: ['M10 39h25v-4h-3.500L30 19l4-3V8h-5v3.500h-4V8h-5v3.500h-4V8h-5v8l4 3-1.500 16H10z', 'M15 19h15M13.500 35h18'],
    n: ['M12 39h23.500c.5-10-.5-17-3.500-22-2.800-4.600-6.500-7-11-7.500L19 5l-3 4.500c-2.700 1.500-4.300 4.500-5 8L7 25c-.8 1.800.5 4.500 2.500 5 1.500.4 3-.3 4-1.500 2-1 4.500-1.500 7-2-1 3.500-7.500 5.500-8.500 12.500z', 'M16.500 14.500v2M10 26l1-1M26 14c4 4 5.500 11 5.500 21'],
    b: ['M22.500 10c5 4 9 8.500 9 14 0 3.500-1.500 6-3.500 8l1 3h6v4H10v-4h6l1-3c-2-2-3.500-4.500-3.500-8 0-5.500 4-10 9-14zM20 7.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0', 'M22.500 17v8M18.500 21h8M17 32h11'],
    q: ['M11 39h23v-4h-2l-1-4 6-16-8 8-1.500-12-5 11-5-11L16 23l-8-8 6 16-1 4h-2zM5.800 12.800a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0-4.400 0M15.300 9a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0-4.400 0M25.300 9a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0-4.400 0M34.800 12.800a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0-4.400 0', 'M14 31h17M13 35h19'],
    k: ['M22.500 13c2.500 0 4 2 3.500 5 2-2 4-2.500 6-2.500 3.500 0 6 2.500 6 6 0 4-3 7-6.500 9.500l.5 4h2v4H11v-4h2l.5-4C10 28.500 7 25.500 7 21.500c0-3.500 2.500-6 6-6 2 0 4 .5 6 2.500-.5-3 1-5 3.500-5zM21 13V10h-3V7h3V4h3v3h3v3h-3v3z', 'M13.500 31h18M13 35h19M22.500 19v11'],
  };
  $('defs').innerHTML = Object.entries(ART).map(([k, [body, lines]]) => ['w', 'b'].map(c => {
    const [fill, edge, mark] = c === 'w' ? ['#fff', '#24102b', '#24102b'] : ['#2a1232', '#12051a', '#e9cfe4'];
    return `<symbol id="${c + k}" viewBox="0 0 45 45"><path d="${body}" fill="${fill}" stroke="${edge}" stroke-width="1.7" stroke-linejoin="round"/><path d="${lines}" fill="none" stroke="${mark}" stroke-width="1.600" stroke-linecap="round"/></symbol>`;
  }).join('')).join('');
  const NAMES = L.NAMES;
  const ref = p => '#' + R.colour(p) + p.toLowerCase();

  // ---------- lines ----------
  const notes = new Map(); // position + move -> {ask, why}; shared by every line that gets there
  let LINES = new Map(); // one entry for each line and colour, under the key its progress is stored by
  const other = c => (c === 'w' ? 'b' : 'w'), colour = c => (c === 'w' ? 'White' : 'Black');

  // Reads moves with {notes}, forgiving PGN headers, move numbers, variations and results.
  function parse(text) {
    let t = text.replace(/^\s*\[[^\]]*\]\s*$/gm, ' ').replace(/;[^\n]*/g, ' ');
    const kept = [];
    t = t.replace(/\{([^}]*)\}/g, (_, n) => ` {${kept.push(n.trim()) - 1}} `);
    while (/\([^()]*\)/.test(t)) t = t.replace(/\([^()]*\)/g, ' ');
    t = t.replace(/\$\d+/g, ' ').replace(/\d+\.(\.\.)?|…/g, ' ').replace(/(^|\s)(1-0|0-1|1\/2-1\/2|\*)(?=\s|$)/g, ' ');
    const steps = [];
    let s = R.load(), path = '';
    for (const w of t.split(/\s+/).filter(Boolean)) {
      const n = /^\{(\d+)\}$/.exec(w);
      if (n) { if (steps.length) steps.at(-1).note = L.split(kept[+n[1]].replace(/\[%[^\]]*\]/g, '').trim()); continue; }
      const m = R.find(s, w);
      if (!m) return { error: `“${w.slice(0, 12)}” is not a legal move after ${steps.length ? number(steps.length - 1) + steps.at(-1).san : 'the start'}.` };
      const san = R.san(s, m);
      path += ' ' + san;
      const next = R.make(s, m);
      steps.push({ m, san, path, before: s, after: next, by: s.turn, k: R.fen(s).split(' ').slice(0, 2).join(' ') + san, words: L.words(m, san) });
      s = next;
    }
    return { steps };
  }
  const number = i => (i >> 1) + 1 + (i % 2 ? '...' : '.');

  function build() {
    LINES = new Map();
    for (const o of OPENINGS) for (const l of o.lines) {
      const { steps } = parse(l.moves);
      steps.forEach(x => { if (x.note) notes.set(x.k, x.note); });
      const at = steps.findIndex((x, i) => number(i) + x.san === l.idea.at) + 1; // the moves its first page shows
      for (const side of 'wb') if (l.key[side]) LINES.set(l.key[side], { id: l.key[side], name: l.name, side, group: o.name, idea: l.idea[side], at, plan: l.plan[side], steps, base: l });
      // Practice of both sides: every move is yours. It has no lesson of its own, only the two colours' lessons.
      const both = Course.bothKey(l.key);
      if (both) LINES.set(both, { id: both, name: l.name, side: 'wb', group: o.name, idea: '', plan: '', steps, base: l });
    }
  }
  const noteOf = x => (x.note?.why || x.note?.ask ? x.note : notes.get(x.k)) || {};
  // Where a lesson stands on the map: its level, its short label and why to learn it.
  const spots = new Map(Course.LEVELS.flatMap((v, n) => [...v.steps, ...(v.bonus || [])].map(([id, label, why]) => [id, { level: n + 1, label, why }])));
  // The lessons that count: a level's path. Its bonus lessons are extra, and are never suggested as something new.
  const counted = Course.LEVELS.flatMap(v => v.steps.map(([id]) => id));
  const label = l => spots.get(l.id)?.label || l.name;
  // A line's side is w, b, or wb for practice of both sides, where every move is the player's.
  const both = l => l.side === 'wb', owns = (l, x) => !!x && l.side.includes(x.by);
  const role = l => (both(l) ? 'both sides' : `as ${colour(l.side)}`);
  const as = l => (spots.has(l.id) ? `Level ${spots.get(l.id).level}, ${role(l)}` : role(l)[0].toUpperCase() + role(l).slice(1));

  // The longest well-known opening a lesson starts with, where its line comes earlier on the journey. The lesson
  // plays those moves by itself, on a page of their own: `lead` is how many moves that page covers. Practice still
  // asks for them. The page links to the earlier lesson of that line, in the same colour where there is one.
  const skips = new Map();
  function skipped(l) {
    if (!skips.has(l.id)) {
      const order = [...spots.keys()], earlier = order.slice(0, order.indexOf(l.id)).map(id => LINES.get(id)), path = `${l.steps.at(-1).path} `;
      const found = Course.KNOWN.filter(([moves]) => path.startsWith(` ${moves} `)).map(([moves, name, key]) => {
        const line = LINES.get(key).base, taught = line === l.base ? [] : earlier.filter(x => x.base === line);
        return taught.length && { n: moves.split(' ').length, name, to: (taught.find(x => x.side === l.side) || taught[0]).id };
      }).filter(Boolean);
      skips.set(l.id, found.sort((a, b) => b.n - a.n)[0]);
    }
    return skips.get(l.id);
  }
  const lead = l => skipped(l)?.n || 0;
  // The name of the road after n moves, and whether it is still the main line of its opening.
  function road(l, n) {
    let now = null;
    for (let i = 0; i < n; i++) {
      const t = Course.NAMES[l.steps[i].path.trim()];
      if (t) now = { name: t.replace('*', ''), main: !now || (now.main && t[0] === '*'), at: i };
    }
    return now;
  }
  // What to say when move i names the road, or when another lesson turns off there.
  function fork(l, i) {
    const was = road(l, i), now = road(l, i + 1), named = now?.at === i, from = i ? l.steps[i - 1].path : '', alts = new Map();
    if (!now || (!named && !was)) return null;
    for (const x of LINES.values()) {
      const y = x.steps[i], t = y && Course.NAMES[y.path.trim()];
      if (t && y.san !== l.steps[i].san && (i ? x.steps[i - 1].path : '') === from) {
        if (!alts.has(y.san)) alts.set(y.san, { text: number(i) + y.san, san: y.san, words: y.words, name: t.replace('*', ''), m: y.m, lines: [] });
        alts.get(y.san).lines.push(x);
      }
    }
    // Too many to list is left out. The first moves have the most, and there a learner does not need them.
    const others = alts.size > (i < 2 ? 2 : 4) ? [] : [...alts.values()];
    if (!named && !others.length) return null;
    if (others.length) {
      // Each move shows itself on the board; each name opens its lesson: the first on the journey for the same side.
      const order = [...spots.keys()], first = `So far it is the ${now.name}.`, start = others.length > 1 ? 'Other options are: ' : 'Other option is: ';
      const lesson = o => o.lines.sort((a, b) => (b.side === l.side) - (a.side === l.side) || order.indexOf(a.id) - order.indexOf(b.id))[0].id;
      const all = others.map(o => ({ ...o, marks: [{ kind: 'other', path: [o.m.from, o.m.to], name: o.name }] }));
      return [
        { parts: [{ text: first }], say: L.spoken(first), marks: [], road: true },
        { parts: [{ text: start }, ...all.flatMap((o, k) => [{ text: o.text, marks: o.marks, line: [{ m: o.m, san: o.san }], base: l.steps[i].before }, { text: ' for the ' }, { text: o.name, lesson: lesson(o) }, { text: k < all.length - 1 ? ', ' : '.' }])],
          say: L.spoken(`${start}${all.map(o => `${o.words.toLowerCase()} for the ${o.name}`).join(', ')}.`), marks: all.flatMap(o => o.marks), road: true },
      ];
    }
    const first = !was ? `This is now the ${now.name}.` : now.main ? `Still the main line, now called the ${now.name}.`
      : was.main ? `Until here it was the main line of the ${was.name}. From now on it is the ${now.name}.` : `From now on it is the ${now.name}, a branch of the ${was.name}.`;
    return [{ parts: [{ text: first }], say: L.spoken(first), marks: [], road: true }];
  }
  // What else is often played instead of the other side's move i, with the usual answer. Read after the rest.
  function also(l, i) {
    const v = l.steps[i], t = !owns(l, v) && noteOf(v).also;
    return t ? fromText(t, v.before).map((b, k) => ({ ...b, road: true, also: true, brk: !k, marks: b.marks.map(m => ({ ...m, kind: 'other', quiet: true })) })) : [];
  }
  // The bonus lines of move i: offered by name under the comment, and shown only when asked for. One written with
  // what else is played is for the side that has to meet it.
  function bonuses(l, i) {
    const v = l.steps[i];
    return (noteOf(v).more || []).filter(x => !x.theirs || !owns(l, v)).map(x => bonusBeat({ ...x, base: x.theirs ? v.before : v.after }));
  }
  const bonusBeat = x => ({ ...fromText(x.title, x.base)[0], say: '', marks: [], bonus: x });
  // The bonus lines a lesson can practice, each with how many moves of the game come before its own (`at`). Practice
  // of both sides has none: each line has moves for one side or the other.
  function drills(l) {
    if (both(l)) return [];
    return l.steps.flatMap((v, i) => (noteOf(v).more || []).filter(x => x.sides?.includes(l.side) && (!x.theirs || !owns(l, v)))
      .map(x => ({ ...x, at: x.theirs ? i : i + 1, base: x.theirs ? v.before : v.after })));
  }
  // A bonus line being practiced is the game up to where it leaves, then its own moves. It is known by those moves.
  const branches = new Map();
  function drillLine(id, key) {
    const at = `${id} ${key}`;
    if (!branches.has(at)) {
      const l = LINES.get(id), d = l && drills(l).find(x => x.moves === key);
      if (!d) return null;
      branches.set(at, { ...l, steps: parse(`${l.steps.slice(0, d.at).map(x => x.san).join(' ')} ${d.moves}`).steps, drill: d });
    }
    return branches.get(at);
  }
  // What a comment says about move i. A bonus line's own moves have no comment but the line itself.
  const commentOn = (l, i) => (l.drill && i >= l.drill.at ? [bonusBeat(l.drill)] : [...told(noteOf(l.steps[i]), l.steps[i]), ...roads(l, i)]);
  const practiced = d => prog.get(S.id)?.extra?.[d.moves]; // clean runs of a bonus line
  const roads = (l, i) => [...(fork(l, i) || []), ...also(l, i), ...bonuses(l, i)];
  // The same line for another side: w, b or wb. The London and the Queen's Gambit Exchange have a line of
  // their own for each colour, under the same label.
  const version = (l, side) => { const all = [...LINES.values()].filter(x => x.side === side); return all.find(x => x.base === l.base) || all.find(x => label(x) === label(l)); };

  // ---------- saved progress ----------
  // prog: id -> {box, due, last, runs, clean, log, seen, told, won, bad, miss:{ply:count}, fails:{ply:[count, time]}}. Box 0 is learned but never recalled;
  // told: heard with reasons; won: trained without a miss at least once; bad: misses in the last run.
  // miss: what still needs work, clean runs bring it down; fails: every mistake ever made there, and when the last one was.
  let prog = new Map();
  const local = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('openings.' + k)); localStorage.setItem('openings.' + k, JSON.stringify(v)); } catch { return null; } };
  prog = new Map(Object.entries(local('progress') || {}));
  const keep = () => local('progress', Object.fromEntries(prog));
  const dayStart = (plus = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + plus); return d.getTime(); };
  // Runs without a mistake. Progress from before this was counted gives an estimate from its box.
  const cleanRuns = p => p?.clean ?? (p?.won ? Math.max(1, p.box || 0) : 0);
  // Mistakes in each practice run, oldest first. A record from before this was kept knows only its totals and its
  // last run, so it gives the whole history when every run was clean, else just the last one.
  const runsOf = p => p?.log || (!p?.runs ? [] : p.clean === p.runs ? Array(Math.min(p.runs, 20)).fill(0) : [p.bad || 0]);
  // Every mistake made in a line. A record from before these were kept knows only what still needs work, and the
  // time only if there was a single run: 0 means unknown.
  const failsOf = p => ({ ...Object.fromEntries(Object.entries(p?.miss || {}).map(([i, n]) => [i, [n, p.runs === 1 && p.played || 0]])), ...p?.fails });
  const isDue = id => { const p = prog.get(id); return !!p?.seen && p.due < dayStart(1); };

  // ---------- signing in and syncing ----------
  // Signed in with Google, progress also lives on the sync server (sync/ in this repository), so every device
  // gets it. Each lesson's record carries `last`, the time it changed: the newer record wins, here and there.
  const SYNC = local('server') || 'https://chess.chess-e72.workers.dev'; // a test server can stand in
  const GOOGLE = '174645412629-a0ultq32fe8qcrdcq4rod5h15f8oc5n2.apps.googleusercontent.com'; // the Google sign-in client's ID: public, like on every page with a Google button
  let account = local('account'), syncing = null, syncAgain = false, syncTimer = 0;
  // Signing in is a trip to Google's page and back to this one, so Google names this site, and it works the
  // same in the installed app. Google returns its signed token in the address's #fragment, which never reaches
  // a server. The trip's state must come back unchanged, and its one-time nonce is sealed inside the token.
  const back = new URLSearchParams(location.hash.slice(1)), trip = local('trip');
  let arrived = null;
  if (back.has('state') && (back.has('id_token') || back.has('error'))) {
    history.replaceState(null, '', location.pathname + location.search);
    local('trip', null);
    arrived = trip && back.get('state') === trip.state && back.get('id_token') ? { token: back.get('id_token'), nonce: trip.nonce } : { failed: true };
  }
  function goSignIn() {
    const code = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    const t = { state: code(), nonce: code() };
    local('trip', t);
    location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
      client_id: GOOGLE, redirect_uri: new URL('./', location.href).href, response_type: 'id_token', scope: 'openid profile', nonce: t.nonce, state: t.state, prompt: 'select_account',
    });
  }
  // `quiet`: kept here only for now, as during a game, and sent with the next change. A change is always newer
  // than the record it replaces, even one from a device whose clock is ahead, so a deletion is not undone.
  function put(kind, id, value, quiet) {
    prog.set(id, { ...value, last: Math.max(Date.now(), (prog.get(id)?.last || 0) + 1) });
    keep();
    if (account && !quiet) { clearTimeout(syncTimer); syncTimer = setTimeout(sync, 1500); }
  }
  async function call(path, body) {
    const res = await fetch(SYNC + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', ...(account ? { authorization: 'Bearer ' + account.token } : {}) }, body: body && JSON.stringify(body) });
    const out = await res.json().catch(() => ({}));
    if (res.status === 401 && account) signedOut('You were signed out. Sign in again to keep syncing.');
    if (!res.ok) throw Object.assign(new Error(out.error || 'Failed.'), { status: res.status });
    return out;
  }
  // Takes in what is newer on the server, then sends what is newer here.
  async function sync() {
    if (!account) return;
    if (syncing) { syncAgain = true; return; }
    syncing = (async () => {
      try {
        const there = (await call('/progress')).docs || {};
        let changed = false;
        for (const [id, v] of Object.entries(there)) if ((v.last || 0) > (prog.get(id)?.last || 0)) { prog.set(id, v); changed = true; }
        const out = [];
        for (const [id, v] of prog) if ((v.last || 1) > (there[id]?.last || 0)) out.push([id, { ...v, last: v.last || 1 }]);
        // Lessons go first, in batches the server takes. A record too long for it stays on this device.
        const send = out.filter(([, v]) => JSON.stringify(v).length <= 4096).sort(([a], [b]) => a.startsWith('match.') - b.startsWith('match.'));
        for (let i = 0; i < send.length; i += 50) await call('/progress', { docs: Object.fromEntries(send.slice(i, i + 50)) });
        if (changed) { keep(); learnt(); drawList(); drawTop(); Board.changed(); if (S.phase === 'advice' && !S.at) suggest(); }
        drawAccount();
      } catch (e) {
        if (account) drawAccount(e.status ? 'Syncing failed. It will try again.' : 'Offline. Your progress will sync when you are back online.');
      }
    })();
    await syncing;
    syncing = null;
    if (syncAgain) { syncAgain = false; sync(); }
  }
  async function signIn(credential, nonce) {
    drawAccount('Signing in…');
    try {
      const { token, name } = await call('/login', { credential, nonce });
      account = { token, name };
      local('account', account);
      await sync();
    } catch { drawAccount('Signing in failed. Try again.'); }
  }
  function signedOut(why) {
    account = null;
    local('account', null);
    drawAccount(why);
  }
  function signOut() {
    const token = account?.token;
    signedOut('Signed out. Your progress stays in this browser too.');
    if (token) fetch(SYNC + '/logout', { method: 'POST', headers: { authorization: 'Bearer ' + token } }).catch(() => {});
  }
  function drawAccount(note) {
    // Sign in sits at the top of the menu; once signed in, the account moves to the bottom.
    if (account) $('save').after($('acct')); else $('side').querySelector('.dhead').after($('acct'));
    $('acct').hidden = !GOOGLE && !account;
    $('accth').hidden = !account;
    $('accth').textContent = account?.name ? `Signed in as ${account.name}` : 'Signed in';
    $('acctnote').textContent = note || (account ? '' : 'Keeps your progress on all your devices.');
    $('gsignin').hidden = !!account || !GOOGLE;
    $('signout').hidden = !account;
    $('save').hidden = !!account;
  }

  // Moves already explained to this player for this colour are not explained again at length.
  // `told` marks a finished explained lesson; `seen` alone can come from the first version, which had none.
  let known = new Set();
  function learnt() {
    known = new Set();
    for (const l of LINES.values()) if (prog.get(l.id)?.told) l.steps.forEach(x => known.add(l.side + x.k));
  }

  // ---------- lesson ----------
  // phase: advice (what to do next), intro (the idea), ask (your problem to solve), why (your move explained),
  // opp (their move explained), wait, end (the plan from here).
  // at: moves played so far. view: the position on show while looking back, -1 for the live one.
  // missed: the moves that count as a miss in this run. used: how many hints each move took.
  // pre: the premoves waiting for their turn, in order: {from, to}.
  // peek: the missed move whose position is on show, -1 for none. Only on the end screen and with the record at the start.
  // drill: the moves of the bonus line being practiced, '' for the lesson's own line.
  const S = { id: 'it-quiet', drill: '', mode: 'learn', at: 0, view: -1, peek: -1, phase: 'advice', slips: 0, tries: 0, missed: [], msg: null, sel: -1, show: 0, hints: 0, used: {}, pre: [], result: '' };
  const prefs = { voice: true, speed: 1, auto: false, ...local('prefs') };
  delete prefs.live; // whether the natural voice, since taken out, was on
  delete prefs.slow;
  if (![1, 1.2, 1.5].includes(prefs.speed)) prefs.speed = 1; // there was a slower speed once
  let timer = 0, beats = [], beat = -1, only = null;
  const line = () => (S.drill ? drillLine(S.id, S.drill) : LINES.get(S.id));
  const step = () => line().steps[S.at];
  const live = () => S.view < 0;
  const past = () => !live() || S.peek >= 0; // looking at an earlier position
  const shown = () => (S.peek >= 0 ? S.peek : live() ? S.at : S.view);
  // In a lesson, looking back reopens your move at its first step: named, and not yet on the board.
  const reopened = () => !live() && S.peek < 0 && !!S.half;
  const ownFirst = () => reopened() && owns(line(), line().steps[S.view]);
  const stateAt = n => (n ? line().steps[n - 1].after : line().steps[0].before);
  const mine = () => owns(line(), step()) && !['end', 'advice'].includes(S.phase);
  // A lesson's first page shows the position its text is about, not the start: how many moves in that is, else 0.
  const pictured = () => (S.phase === 'intro' && S.mode === 'learn' && live() ? line().at : 0);

  // `now` skips the opening screen and starts with the first move.
  function start(id, mode, now, drill = '') {
    clearTimeout(timer);
    showLesson();
    if (drill || both(LINES.get(id))) mode = 'drill';
    around = false;
    Object.assign(S, { id, drill, mode, at: 0, view: -1, slips: 0, tries: 0, missed: [], msg: null, sel: -1, show: 0, hints: 0, used: {}, pre: [], result: '', phase: 'intro' });
    const l = line();
    if (mode === 'drill' || now) return begin();
    show();
    playFirst(pictured());
  }
  function begin() {
    const n = S.mode === 'learn' ? lead(line()) : 0;
    if (!n) return carryOn();
    Object.assign(S, { at: n, phase: 'lead' });
    show();
    playFirst(S.at);
  }
  // From the start, or from the page of first moves, to the move that is next.
  function carryOn() {
    S.phase = mine() ? 'ask' : 'wait';
    // In a lesson the other side's first move comes at once: there is nothing to read before it.
    if (S.phase === 'wait' && S.mode === 'learn') return theirs();
    show();
    if (S.phase === 'wait') reply(500);
  }
  // The first moves play one at a time, on a lesson's first page and on the page of well-known moves. Meanwhile
  // `replay` is how many of them the board shows, else null.
  let replay = null, replayTimer = 0;
  function playFirst(end) {
    if (calm.matches || !end) return;
    replay = 0;
    drawBoard();
    drawBeat();
    const more = () => {
      const m = line().steps[replay].m;
      replay = replay + 1 < end ? replay + 1 : null;
      drawBoard(m);
      if (replay !== null) replayTimer = setTimeout(more, 1200);
      else drawBeat();
    };
    replayTimer = setTimeout(more, 500);
  }
  function stopFirst() {
    clearTimeout(replayTimer);
    replay = null;
  }
  // In such a lesson Back and Forward take the first moves in one step too.
  const whole = (n, back) => { const k = S.mode === 'learn' ? lead(line()) : 0; return n > 0 && n < k ? (back ? 0 : k) : n; };
  // The page's own words: the name leads to the lesson that teaches these moves, each move can be seen again.
  function leadBeats(l) {
    const { n, name, to } = skipped(l), first = l.steps.slice(0, n), base = l.steps[0].before;
    const moves = first.flatMap((x, i) => [{ text: i ? ' ' : '' }, { text: (i % 2 ? '' : `${(i >> 1) + 1}.`) + x.san, base, line: first.slice(0, i + 1), marks: [{ kind: 'move', path: [x.m.from, x.m.to] }] }]);
    return [{ parts: [{ text: 'Start from the ' }, { text: name, lesson: to }, { text: ': ' }, ...moves, { text: '.' }],
      say: L.spoken(`Start from the ${name}: ${first.map(x => x.san).join(', ')}.`), marks: [] }];
  }
  // The other side's move waits for Next. Auto play makes it come by itself, and so does the result after the last move.
  const playing = () => S.mode === 'drill' || prefs.auto;
  function reply(ms) { if (playing() || !step()) timer = setTimeout(function go() { if (Voice.busy) timer = setTimeout(go, 200); else theirs(); }, ms); }
  function advance(phase, quick, made) {
    const m = step().m;
    Object.assign(S, { at: S.at + 1, view: -1, tries: 0, show: 0, hints: 0, sel: -1, msg: null, phase });
    show(quick ? null : m, made);
  }
  // The other side answers, or the line is over.
  function theirs() {
    clearTimeout(timer);
    if (drag) return void (timer = setTimeout(theirs, 80)); // a premove is being dragged: the reply waits for it
    if (!step()) return finish();
    if (S.mode === 'drill' && !line().steps[S.at + 1]) { const m = step().m; Object.assign(S, { at: S.at + 1, view: -1, tries: 0, show: 0, hints: 0, sel: -1, msg: null, phase: 'wait' }); return finish(m); }
    // In a lesson its title is shown first, and the piece moves after it.
    if (S.mode === 'learn') {
      Object.assign(S, { view: -1, tries: 0, show: 0, hints: 0, sel: -1, msg: null, phase: 'coming' });
      return show();
    }
    const skip = S.mode === 'drill';
    const sel = S.sel;
    S.pre = S.pre.slice(0, premoved(step().after).n);
    advance(skip && line().steps[S.at + 1] ? 'ask' : 'opp');
    if (S.pre.length) { timer = setTimeout(playPre, 280); hold(sel); } // the reply slides in first
    else if (sel >= 0 && mine() && R.colour(stateAt(S.at).board[sel]) === step().by) { S.sel = sel; mark(); } // picked up early, not yet placed
  }
  // Premoves, in practice: while the other side's reply is coming, the next moves can already be made, as many as
  // the line has left. Each is played after the reply before it.
  const early = () => S.mode === 'drill' && !both(line()) && live() && S.peek < 0 && (S.phase === 'wait' || (S.phase === 'ask' && S.pre.length > 0))
    && line().steps.slice(S.at).filter(x => owns(line(), x)).length > S.pre.length;
  // The board as it looks once the premoves are played, and how many of them still have their piece.
  function premoved(s) {
    const board = [...s.board], own = i => board[i] && R.colour(board[i]) === line().side;
    let n = 0;
    for (const { from, to } of S.pre) {
      if (!own(from)) break;
      board[to] = board[from];
      board[from] = null;
      if (/k/i.test(board[to]) && Math.abs(to - from) === 2) {
        const [a, b] = to > from ? [to + 1, to - 1] : [to - 2, to + 1];
        if (own(a)) { board[b] = board[a]; board[a] = null; }
      }
      n++;
    }
    return { board, n };
  }
  const onBoard = () => premoved(stateAt(S.at)).board;
  // A piece picked up for a premove stays picked up when the position moves on.
  function hold(sel) {
    if (sel >= 0 && early() && R.colour(onBoard()[sel]) === line().side) { S.sel = sel; mark(); }
  }
  // Where a piece could go once the reply is played. Pieces in the way may move, so they do not stop it. Its own
  // side's pieces do, unless the reply could take them: then it takes back. `any`: a later reply may take them too.
  function reach(s, i, any) {
    const p = s.board[i], c = R.colour(p), k = p.toLowerCase(), x = i % 8, y = i >> 3, up = c === 'w' ? -1 : 1;
    const taken = new Set(R.legal(s).map(m => m.to));
    return [...s.board].map((_, to) => to).filter(to => {
      const dx = to % 8 - x, dy = (to >> 3) - y, ax = Math.abs(dx), ay = Math.abs(dy), q = s.board[to];
      if (to === i || (q && R.colour(q) === c && (any ? q.toLowerCase() === 'k' : !taken.has(to)))) return false;
      if (k === 'n') return ax * ay === 2;
      if (k === 'b') return ax === ay;
      if (k === 'r') return !dx || !dy;
      if (k === 'q') return ax === ay || !dx || !dy;
      if (k === 'k') return Math.max(ax, ay) === 1 || (!dy && ax === 2 && x === 4 && y === (c === 'w' ? 7 : 0));
      return (dy === up && ax < 2) || (!dx && dy === 2 * up && y === (c === 'w' ? 6 : 1));
    });
  }
  // The squares the picked-up piece can go to.
  const goes = (i, any) => (i < 0 ? [] : early() ? reach({ ...stateAt(S.at), board: onBoard(), turn: other(line().side), ep: -1 }, i, any) : R.legal(stateAt(shown())).filter(m => m.from === i).map(m => m.to));
  function playPre() {
    clearTimeout(timer);
    if (drag) return void (timer = setTimeout(playPre, 80));
    if (S.phase !== 'ask' || !live() || !S.pre.length) return;
    const [p, ...rest] = S.pre, x = step(), sel = S.sel;
    if (x.m.from !== p.from || x.m.to !== p.to) return attempt(p.from, p.to, true); // wrong, or not legal after this reply: the rest is dropped too
    S.pre = rest;
    played(true);
    hold(sel);
  }
  // A move by hand: played now, or added to the premoves.
  function move(from, to, quick) {
    if (ownFirst()) {
      const x = line().steps[S.view];
      S.sel = -1;
      return x.m.from === from && x.m.to === to ? stepForward(quick) : draw();
    }
    if (!early() && !S.pre.length) return attempt(from, to, quick);
    // Tapping another piece of your own picks that one up instead, but a drag onto it can only mean taking back there.
    if (early() && goes(from, quick).includes(to)) S.pre = [...S.pre, { from, to }];
    S.sel = -1;
    draw();
  }
  // The main button, and what the voice does by itself when a part is finished.
  function next() {
    clearTimeout(timer);
    if (!live() && S.mode === 'learn') return stepForward(isLanded());
    if (!live() || S.peek >= 0) return look(S.peek >= 0 && S.phase !== 'end' ? Infinity : whole(shown() + 1), true);
    if (S.phase === 'intro') return begin();
    if (S.phase === 'lead') return carryOn();
    if (S.phase === 'opp') { if (!step()) return finish(); S.phase = 'ask'; return show(); }
    if (S.phase === 'why' || S.phase === 'wait') return theirs();
    if (S.phase === 'coming') return advance('opp', isLanded(), true);
    if (S.phase === 'ask') return S.mode === 'learn' ? played(isLanded()) : S.pre.length ? playPre() : null;
    if (S.phase === 'end' && S.drill) return start(S.id, 'drill', false, S.slips || hinted().length ? S.drill : '');
    goOn();
  }
  // From an end screen to the line it suggests, in the suggested mode or the one asked for.
  // A lesson heard before starts at once: its first screen would only ask the same question again.
  function goOn(mode) {
    const a = advice(S.at > 0, !!mode), l = mode === 'learn' ? lessonFor(a.l) : a.l, m = mode || a.mode;
    follow({ l, mode: m, now: a.now || (S.at > 0 && m === 'learn' && !!prog.get(l.id)?.told) });
  }
  function played(quick) {
    const skip = S.mode === 'drill';
    if (owns(line(), line().steps[S.at + 1])) return advance('ask', quick); // both sides: the reply is yours too
    advance(skip ? 'wait' : 'why', quick, true);
    if (skip) reply(650);
  }
  function attempt(from, to, quick) {
    const x = step();
    if (!mine()) return;
    clearTimeout(timer); // auto play must not move on under a move just made
    S.sel = -1;
    S.pre = [];
    if (S.phase !== 'ask') S.phase = 'ask';
    if (x.m.from === from && x.m.to === to) return played(quick);
    const s = stateAt(S.at), tried = R.legal(s).find(m => m.from === from && m.to === to);
    if (!tried) { draw(); return onward(1000); }
    const san = R.san(s, tried), path = x.path.slice(0, x.path.lastIndexOf(' ') + 1) + san, words = L.words(tried, san);
    const same = [...LINES.values()].filter(l => l.steps[S.at]?.path === path), twin = same.find(l => l.side === x.by), loss = punish(s, tried);
    if (S.drill) {
      // The lesson's own move here is not a mistake, only not what this bonus line plays.
      const main = LINES.get(S.id).steps[S.at]?.path === path, help = S.hints < hints().length ? ' Tap Hint for help.' : '';
      if (!main) slip();
      const no = main ? 'That is the lesson’s usual move. This bonus line plays something else.' : pick(NOPE);
      S.msg = { text: `${words}? ${no}${help}`, say: `${no}${help}` };
    } else if (S.mode === 'drill') {
      // Training explains nothing: it only says the move is not this line's, and which variation it belongs to.
      // A move that only the other colour's lessons know is a mistake to learn from, so it still counts as a miss.
      if (!twin) slip();
      // What is said comes from a few fixed sentences, so it can be recorded one day; the screen names the move.
      const help = S.hints < hints().length ? ' Tap Hint for help.' : '', no = pick(NOPE);
      const turn = same.length ? Course.turn(both(line()) ? version(line(), x.by).id : S.id, line().steps.map(v => v.san), S.at, san) : null;
      S.msg = turn ? { text: `${words}? You are playing the ${turn.played}, but here you need the ${turn.needed}.${help}` }
        : twin ? { text: `${words} is a good move, but it belongs to another lesson: ${twin.name}. This line plays something else.`, say: pick(TWIN) }
        : { text: `${words}? ${no}${help}`, say: `${no}${help}` };
    } else if (twin) S.msg = { text: `${words} is a good move too. It belongs to another lesson: ${twin.name}. Look for a different one here.`, say: pick(TWIN) };
    else S.msg = loss || ((say => ({ text: `${words}: ${say[0].toLowerCase() + say.slice(1)}`, say }))(pick(MEH)));
    show();
    $('board').querySelector(`[data-i="${from}"]`)?.classList.add('no');
  }
  // A few ways to say the same thing, so the coach does not sound like a machine.
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const NOPE = ['That is not this line’s move. Try again.', 'Not this move. Look again.', 'This line plays something else.', 'Not this one. What does the position need?'];
  const TWIN = ['A good move, but it belongs to another lesson. This line plays something else.', 'That move is from another lesson. This line goes another way.'];
  const MEH = ['That move is possible, but it does not solve the problem.', 'Playable, but it leaves the problem where it is.', 'That move does not deal with the problem. Look again.'];
  const LOSS = ['That move loses material. It can simply be taken.', 'Careful: that piece can just be taken.', 'That gives material away for nothing.'];
  const YES = ['Yes.', 'Right.', 'Correct.', 'Good.'];
  // If the moved piece can simply be won, say by what.
  const WORTH = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 99 };
  function gain(s, sq) {
    const takes = R.legal(s).filter(m => m.to === sq).sort((a, b) => WORTH[a.piece] - WORTH[b.piece])[0];
    return takes ? Math.max(0, WORTH[s.board[sq].toLowerCase()] - gain(R.make(s, takes), sq)) : 0;
  }
  function punish(s, m) {
    const after = R.make(s, m), won = gain(after, m.to) - (m.take && !m.ep ? WORTH[s.board[m.to].toLowerCase()] : 0);
    if (won <= 0) return null;
    const by = R.legal(after).filter(x => x.to === m.to).sort((a, b) => WORTH[a.piece] - WORTH[b.piece])[0];
    return { text: `${L.words(m, R.san(s, m))} loses material. The ${NAMES[by.piece]} on ${R.name(by.from)} can take it.`, say: pick(LOSS), marks: [{ kind: 'attack', path: [by.from, m.to] }, { kind: 'weak', path: [m.to] }] };
  }
  function slip() {
    if (!S.missed.includes(S.at)) { S.slips++; S.missed.push(S.at); }
    S.tries++;
  }
  // The hint button gives one more hint each time: what their last move did, what the position asks for,
  // which piece to move, and where. The last two give the move away, so they count as a miss.
  function hints() {
    const l = line(), x = step(), last = l.steps[S.at - 1], n = noteOf(x), out = [];
    const theirs = last && last.by !== x.by ? noteOf(last) : {};
    if (theirs.why) out.push({ beats: [sayOnly(`${colour(last.by)} played ${last.words.toLowerCase()}.`), ...told(theirs, last).map(b => ({ ...b, brk: false }))] });
    if (n.ask) out.push({ beats: fromText(n.ask, x.before) });
    const p = x.before.board[x.m.from].toLowerCase(), from = R.name(x.m.from), to = R.name(x.m.to), castle = p === 'k' && Math.abs(x.m.to - x.m.from) === 2;
    out.push({ gives: 1, beats: fromText(`<Move the ${NAMES[p]} on ${from}:@${from}>.`) });
    out.push({ gives: 2, beats: fromText(castle ? `<Castle ${x.m.to > x.m.from ? 'short' : 'long'}:@${to}>.` : `<Move it to ${to}:@${to}>.`) });
    out.forEach(h => { const b = h.beats.find(b => !b.silent); if (b) b.brk = true; }); // each hint on a line of its own
    return out;
  }
  function hint() {
    if (tryLine) closeTry();
    const all = hints();
    clearTimeout(timer);
    S.pre = [];
    if (S.hints >= all.length) return narrate(true, true); // every hint is out: hear them again
    const h = all[S.hints++];
    S.used[S.at] = S.hints;
    if (h.gives) { slip(); S.show = h.gives; }
    S.msg = null;
    show();
  }

  // The moves that were found, but only after a hint. A run with any is a partial success, not a clean one.
  const hinted = () => Object.keys(S.used).map(Number).filter(i => !S.missed.includes(i));
  const PARTLY = label => `<svg class="part" viewBox="0 0 20 16" role="img" aria-label="${label}"><path class="yes" d="M1.5 8l3 3.5L10 4"/><path class="no" d="M12 7l6 6M18 7l-6 6"/></svg>`;
  function finish(moved) {
    if (S.phase === 'end') return;
    S.phase = 'end';
    const p = prog.get(S.id), box = p?.box || 0, was = p?.seen, clean = !S.slips && !hinted().length;
    if (S.drill) {
      // A bonus line has no review dates: only its clean runs are kept, with the lesson's record.
      if (clean) put('prog', S.id, { ...p, extra: { ...p?.extra, [S.drill]: (p?.extra?.[S.drill] || 0) + 1 } });
    } else if (S.mode === 'learn') {
      if (!was) put('prog', S.id, { ...p, box: 0, due: dayStart(), runs: 0, miss: {}, seen: true, told: true, played: Date.now() });
      else if (!p.told) put('prog', S.id, { ...p, told: true, played: Date.now() });
    } else {
      const miss = { ...p?.miss }, fails = failsOf(p);
      let to = box, due = p?.due;
      if (clean) {
        for (const k in miss) if (--miss[k] < 1) delete miss[k];
        if (!was || isDue(S.id)) { to = Math.min(6, box + 1); due = dayStart(DAYS[to]); }
      } else if (!S.slips) {
        // With hints the level stays. A line that was due comes back after the gap of that level.
        if (!was || isDue(S.id)) due = dayStart(DAYS[Math.max(1, box)]);
      } else {
        S.missed.forEach(i => { miss[i] = (miss[i] || 0) + 1; fails[i] = [(fails[i]?.[0] || 0) + 1, Date.now()]; });
        to = Math.max(1, S.slips > 1 ? box - 2 : box - 1);
        due = dayStart(DAYS[to]);
      }
      put('prog', S.id, { extra: p?.extra, box: to, due, runs: (p?.runs || 0) + 1, clean: cleanRuns(p) + (clean ? 1 : 0), miss, fails, seen: true, told: !!p?.told, bad: S.slips, log: [...runsOf(p), S.slips || (clean ? 0 : -1)].slice(-20), won: clean || !!p?.won, played: Date.now() });
      if (clean) creditShared();
      const d = Math.round((due - dayStart()) / 864e5);
      S.result = `Back ${when(d)}`;
    }
    learnt();
    show(moved);
    drawList();
    drawTop();
  }

  // A clean run also counts in your other lines that play the same move from the same position, so a move
  // you just found is not one they say you keep missing. Their `played` time stays: you did not play them.
  function creditShared() {
    const l = line(), found = new Set(l.steps.filter(x => owns(l, x)).map(x => x.k)); // k holds whose move it is
    for (const o of LINES.values()) {
      const q = prog.get(o.id);
      if (o.id === l.id || !q?.miss) continue;
      const miss = { ...q.miss };
      for (const i in miss) if (found.has(o.steps[i]?.k) && --miss[i] < 1) delete miss[i];
      if (JSON.stringify(miss) !== JSON.stringify(q.miss)) put('prog', o.id, { ...q, miss, fails: failsOf(q), played: q.played || q.last });
    }
  }
  const dueIds = () => [...LINES.keys()].filter(isDue);
  // `skip` holds moves just found in a run: those are not the ones to send you back for.
  const often = (l, skip) => Object.entries(prog.get(l.id)?.miss || {}).filter(([i, n]) => n > 1 && l.steps[i] && !skip?.has(l.steps[i].k)).sort((a, b) => b[1] - a[1])[0];
  const weak = (l, skip) => prog.get(l.id)?.bad > 2 || !!often(l, skip);
  // The next new lesson: the first one on the path that you have not met.
  const nextNew = () => LINES.get(counted.find(id => !prog.get(id)?.seen));
  // Where to hear the reasons again: for practice of both sides, the colour that missed more.
  const lessonOf = (l, missed = S.missed) => (both(l) ? version(l, missed.filter(i => l.steps[i]?.by === 'b').length * 2 > missed.length ? 'b' : 'w') : l);
  // The lesson behind the Learn button of a line that has not been started: its past mistakes choose the colour.
  const lessonFor = l => lessonOf(l, Object.keys(prog.get(l.id)?.miss || {}));
  const ago = d => d < 2 || d >= 400 ? 'You have not played it for a while.' : `You last played it ${d < 7 ? 'a few days' : d < 14 ? 'about a week' : d < 30 ? 'a few weeks' : d < 60 ? 'about a month' : 'months'} ago.`;
  const when = d => d < 1 ? 'today' : d === 1 ? 'tomorrow' : `in ${d} days`;
  // A missed move that opens its position on the board.
  const missLink = (l, i) => `<button data-miss="${i}" aria-pressed="${S.peek === i}" title="See it on the board">${esc(number(i) + l.steps[i].san)}</button>`;
  // The moves of this run that were missed or took a hint, in the order they were played.
  function troubles(l) {
    const list = [...new Set([...S.missed, ...Object.keys(S.used).map(Number)])].sort((a, b) => a - b);
    return list.length ? `<ul class="missed run">${list.map(i => `<li>${S.missed.includes(i) ? '<b class="no" role="img" aria-label="Missed">✗</b>' : PARTLY('Found with a hint')}${missLink(l, i)}<span>${S.used[i] ? `used ${S.used[i]} ${S.used[i] === 1 ? 'hint' : 'hints'}` : ''}</span></li>`).join('')}</ul>` : '';
  }
  // The learner's record on a line, shown before it starts.
  function record(l) {
    const p = prog.get(l.id);
    if (!p?.seen) return '<p class="rec">You have not played this line yet.</p>';
    const since = t => Math.max(0, Math.round((dayStart() - new Date(t).setHours(0, 0, 0, 0)) / 864e5)), said = d => (d < 1 ? 'Today' : d === 1 ? 'Yesterday' : `${d} days ago`);
    const due = Math.round((p.due - dayStart()) / 864e5), runs = p.runs || 0, log = runsOf(p).slice(-10);
    // The latest day first, then the most often. Each move opens its position.
    const missed = Object.entries(failsOf(p)).filter(([i]) => l.steps[i]).map(([i, [n, t]]) => ({ i: +i, n, d: t ? since(t) : Infinity }))
      .sort((a, b) => (a.d === b.d ? 0 : a.d - b.d) || b.n - a.n || a.i - b.i)
      .map(({ i, n, d }) => `<li>${missLink(l, i)}<span>${n === 1 ? 'Once' : `${n} times`}</span><span>${d === Infinity ? 'Earlier' : said(d)}</span></li>`);
    const rows = [
      ['Practiced', runs ? { html: `<span class="runlog">${runs > log.length ? '<i aria-label="Earlier runs">…</i>' : ''}${log.map(n => (n < 0 ? PARTLY('With hints') : n ? `<b class="no" role="img" aria-label="${n} ${n === 1 ? 'mistake' : 'mistakes'}">${n}</b>` : '<b class="yes" role="img" aria-label="No mistakes">✓</b>')).join('')}</span>` } : 'Not yet. You have heard the reasons.'],
      ['Last played', said(since(p.played || p.last || Date.now()))],
      runs && ['Next review', due < 1 ? 'Due now' : when(due)[0].toUpperCase() + when(due).slice(1)],
      missed.length && ['Mistakes', { html: `<ul class="missed">${missed.join('')}</ul>` }],
    ].filter(Boolean);
    return `<dl class="rec">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v.html || esc(v)}</dd>`).join('')}</dl>`;
  }
  // What to do next, and why. `done` means right after a lesson, when its result counts too.
  // `after`: the line to go on to, leaving aside whether this one should be tried again first.
  function advice(done, after) {
    const l = line();
    if (done && S.mode === 'learn') return { l, mode: 'drill' }; // after a lesson, Forward goes on to practice it
    // After a run with mistakes the screen offers both, with no words: this picks the highlighted one, which Forward follows.
    if (done && !after && !S.slips && hinted().length) return { l, mode: 'drill', now: true };
    if (done && !after && S.slips) return S.slips > 2 || often(l) ? { l: lessonOf(l), mode: 'learn', now: true } : { l, mode: 'drill', now: true };
    const found = done ? new Set(l.steps.filter(x => owns(l, x)).map(x => x.k)) : null;
    const back = dueIds().map(id => LINES.get(id)).filter(x => !done || x.id !== l.id)
      .sort((a, b) => weak(b, found) - weak(a, found) || prog.get(a.id).box - prog.get(b.id).box || prog.get(a.id).due - prog.get(b.id).due)[0];
    if (back) {
      const p = prog.get(back.id), m = often(back, found), days = Math.round((Date.now() - (p.played || p.last || 0)) / 864e5), title = `${done ? 'Continue to' : 'Go back to'}: ${label(back)}`;
      if (both(back) && weak(back, found)) return { l: back, mode: 'drill', back: true, title, why: `${m ? `You keep missing ${number(+m[0])}${back.steps[m[0]].san} there` : `You missed ${p.bad} moves there last time`}. Try it once more.`, go: 'Practice' };
      if (!both(back) && !p.told && !p.won) return { l: back, mode: 'learn', back: true, title, why: `You met this line without its reasons. Hear why each move is played.`, go: 'Learn it' };
      if (weak(back, found)) return { l: back, mode: 'learn', back: true, title, why: m ? `In that line you keep missing ${number(+m[0])}${back.steps[m[0]].san}.` : `You missed ${p.bad} moves in that line last time.`, go: 'Learn it' };
      if (!p.won) return { l: back, mode: 'drill', back: true, title, why: `You have not practiced this one without a mistake yet. Do that before you start a new line.`, go: 'Practice' };
      return { l: back, mode: 'drill', back: true, title, why: `${ago(days)} Practice it once now to keep it fresh.`, go: 'Practice' };
    }
    const n = nextNew();
    if (n) {
      const to = spots.get(n.id), from = spots.get(l.id), over = done && from && to.level > from.level;
      const passed = over && Course.LEVELS[from.level - 1].steps.every(([id]) => prog.get(id)?.seen);
      return { l: n, mode: 'learn', title: `Next: ${to.label}`, why: `${passed ? `That was the last one in level ${from.level}. ` : ''}${to.why}`, go: 'Start' };
    }
    const soon = [...LINES.values()].filter(x => prog.get(x.id)?.seen).sort((a, b) => prog.get(a.id).due - prog.get(b.id).due)[0], d = soon ? Math.round((prog.get(soon.id).due - dayStart()) / 864e5) : 0;
    return { l: soon || l, mode: 'drill', rest: true, title: 'Nothing left for today', why: `You have learned every line. Go and play a real game. The next one to come back is ${label(soon || l)}, ${when(d)}.`, go: 'Practice it now' };
  }
  // I'm feeling lucky: practice of a random line that was learned, and not the one just played when there is another.
  const learned = () => [...LINES.values()].filter(l => { const p = prog.get(l.id); return both(l) ? p?.seen : p?.told || p?.won; });
  let lucky = '';
  function feelLucky() {
    const all = learned(), at = l => prog.get(l.id).played || prog.get(l.id).last || 0, newest = Math.max(...all.map(at));
    const others = all.filter(l => l.id !== lucky), rested = others.filter(l => at(l) < newest);
    const l = pick([rested, others, all].find(x => x.length) || []);
    if (!l) return;
    lucky = l.id;
    follow({ l, mode: 'drill' });
  }
  // The opening screen: the suggested lesson, before anything is played.
  function suggest() {
    const a = advice();
    Object.assign(S, { id: a.l.id, drill: '', mode: a.mode, at: 0, view: -1, phase: 'advice' });
    show();
  }
  function follow(a) {
    start(a.l.id, a.mode, a.now);
    if (Math.abs($('trainer').getBoundingClientRect().top) > 1) $('trainer').scrollIntoView();
  }

  // ---------- what the teacher says ----------
  // A beat is one sentence: what is shown, what is said, and what is drawn while it is said.
  // `base` is the position the text is about: moves named in it are counted from there, and can be shown on the board.
  const fromText = (t, base) => (base ? L.lines(L.read(t || ''), base) : L.read(t || '')).map(parts => ({ parts, say: L.spoken(L.plain(parts)), marks: parts.flatMap(p => p.marks || []) }));
  const sayOnly = say => ({ say: L.spoken(say), silent: true, marks: [] });
  // Heard with its reason in an earlier lesson: it is not read out again.
  const old = (l, x) => known.has(l.side + x.k) && !prog.get(S.id)?.told;
  // A move is told as why it was played and then, on a line of its own, what the position is like after it.
  const told = (n, x) => {
    const after = fromText(n.after, x.after);
    if (after.length) after[0].brk = true;
    return [...fromText(n.why || 'There is no note for this move.', x.after), ...after];
  };
  // Every move in a lesson is one screen in two steps: first its title, with the explanation greyed out, and once the
  // piece has moved the explanation itself. The other side's piece moves by itself; yours waits for you.
  const yourHead = v => `Your move: ${v.words.toLowerCase()}`;
  const theirHead = v => `${colour(v.by)}: ${v.words.toLowerCase()}`;
  const title = text => ({ ...sayOnly(text), move: true });
  function yours(l, i) {
    const v = l.steps[i];
    return { beats: [title(`${yourHead(v)}.`), ...commentOn(l, i).map(b => ({ ...b, mute: old(l, v) }))] };
  }
  function theirBeats(l, i) {
    const v = l.steps[i];
    return [title(`${colour(v.by)} plays ${v.words.toLowerCase()}.`), ...commentOn(l, i)];
  }
  function script() {
    const l = line(), x = step(), last = l.steps[S.at - 1], you = colour(l.side), they = colour(other(l.side)), out = { head: '', sub: '', beats: [], tail: '' }, sides = LINKS.filter(c => c !== l.side && version(l, c));
    if (!live()) {
      if (reopened()) { const v = l.steps[S.view], mineToo = owns(l, v); return { ...out, head: mineToo ? yourHead(v) : theirHead(v), sub: number(S.view) + v.san, ...(mineToo ? yours(l, S.view) : { beats: theirBeats(l, S.view) }), dim: true }; }
      const v = l.steps[S.view - 1];
      if (!v) return { ...out, head: 'The starting position' };
      if (S.mode === 'learn' && S.view === lead(l)) return { ...out, head: 'First moves', beats: leadBeats(l) };
      const opp = !owns(l, v);
      if (!opp && S.mode === 'learn') return { ...out, head: yourHead(v), sub: number(S.view - 1) + v.san, ...yours(l, S.view - 1) };
      return { ...out, head: opp || both(l) ? theirHead(v) : v.words, sub: number(S.view - 1) + v.san, beats: opp ? theirBeats(l, S.view - 1) : commentOn(l, S.view - 1) };
    }
    if (S.phase === 'advice') {
      const a = advice(S.at > 0);
      return { ...out, head: a.title, sub: a.rest || (a.l === l && S.at) ? '' : as(a.l), beats: fromText(a.why), acts: [['next', a.go]] };
    }
    if (S.phase === 'lead') return { ...out, head: 'First moves', beats: leadBeats(l) };
    if (S.phase === 'intro') return { ...out, tail: record(l), drills: drills(l), acts: prog.get(l.id)?.told ? [['train', 'Skip to practice'], ['next', 'Learn it again']] : [['next', 'Start'], ['train', 'Skip to practice']], sides, head: `${label(l)}, as ${you}`, sub: `After ${number(l.at - 1)}${l.steps[l.at - 1].san}`, beats: fromText(l.idea, stateAt(l.at)) };
    // A training run shows the record until the learner's first move.
    const opening = S.mode === 'drill' && !S.hints && !S.msg && !l.steps.slice(0, S.at).some(v => owns(l, v));
    // A practice starts with the record and the bonus lines on offer; a bonus line's starts with the line itself.
    const atStart = () => (!opening ? { tail: '' } : l.drill ? { tail: `<p class="rec">Play your moves from the first one.${practiced(l.drill) ? ' You have practiced this line without a mistake.' : ''}</p>` } : { tail: record(l), drills: drills(l) });
    if (S.phase === 'wait') return { ...out, ...atStart(), head: owns(l, last) ? `${YES[S.at % YES.length]} ${last.words}` : `You play ${you}`, ...(owns(l, last) && S.mode === 'learn' ? yours(l, S.at - 1) : {}), quiet: true };
    if (S.phase === 'why') return { ...out, head: yourHead(last), sub: number(S.at - 1) + last.san, ...yours(l, S.at - 1) };
    if (S.phase === 'coming') return { ...out, head: theirHead(x), sub: number(S.at) + x.san, beats: theirBeats(l, S.at), dim: true };
    if (S.phase === 'opp') return { ...out, head: theirHead(last), sub: number(S.at - 1) + last.san, beats: theirBeats(l, S.at - 1) };
    if (S.phase === 'ask') {
      const from = last && last.by !== l.side && S.mode === 'drill' ? `${they} played ${last.words.toLowerCase()}.` : '';
      out.was = from;
      if (both(l)) Object.assign(out, { was: last ? `${YES[S.at % YES.length]} ${last.words}.` : 'Find the moves of both sides, White’s and Black’s.' });
      if (S.mode === 'drill') {
        // Training shows only the hints asked for; the newest one is the one read out.
        const given = hints().slice(0, S.hints), told = given.flatMap(h => h.beats);
        Object.assign(out, { head: both(l) ? `${colour(x.by)} to move` : 'Your move', sub: l.drill ? `Bonus: ${l.drill.title}` : `Practice, ${role(l)}`, from: given.length ? told.length - given.at(-1).beats.length : 0 });
        if (S.msg) return { ...out, beats: told, msg: S.msg, speak: [{ say: L.spoken(S.msg.say || S.msg.text), marks: S.msg.marks || [] }] };
        const said = told.length ? told : from && !both(l) ? [sayOnly(from)] : [], back = l.drill ? ['train', 'Practice the main line', 'plain'] : ['learn', prog.get(l.id)?.told ? 'Learn it again' : 'Learn it', 'plain'];
        return { ...out, ...atStart(), beats: opening && l.drill ? [...said, bonusBeat(l.drill)] : said, sides: opening && !l.drill ? sides : [], acts: opening && !both(l) ? [back] : [] };
      }
      Object.assign(out, { head: yourHead(x), sub: number(S.at) + x.san, dim: true }, yours(l, S.at));
      if (S.msg) return { ...out, msg: S.msg, speak: [{ say: L.spoken(S.msg.say || S.msg.text), marks: S.msg.marks || [] }] };
      return out;
    }
    // The end of a practice run, clean or not, has one layout: how it went, the moves that needed help, this line
    // again, and in a box of its own the line to continue to.
    const missed = S.slips, helped = hinted().length, redo = missed || helped;
    const head = missed ? `${missed} ${missed === 1 ? 'move' : 'moves'} missed` : helped ? `${helped} ${helped === 1 ? 'move' : 'moves'} with a hint` : 'Perfect';
    if (S.mode !== 'drill') return { ...out, head: 'Your plan from here', beats: fromText(l.plan, l.steps.at(-1).after), acts: [['learn', 'Learn again', 'plain'], ['train', 'Practice', 'main']] };
    // With help needed, the highlighted button is in this line's row, else in the box.
    const a = advice(true), on = advice(true, true), look = mine => (mine ? 'main' : 'plain');
    const learn = (x, from) => (both(x) ? badge(from.side) : '') + 'Learn';
    const again = l.drill
      ? [['redrill', 'Practice', look(redo)], ['train', 'Main line', 'plain']]
      : [['learn', learn(l, lessonOf(l)), look(redo && a.mode === 'learn')], ['train', 'Practice', look(redo && a.mode !== 'learn')],
        ...LINKS.filter(c => c !== l.side && version(l, c)).map(c => ['to-' + c, badge(c), 'icon', c === 'wb' ? 'Practice both sides' : `Play it as ${colour(c)}`])];
    const title = on.rest ? on.title : `Continue to: ${label(on.l)}`, side = on.rest ? '' : as(on.l);
    const box = on.l.id === l.id ? '' : `<div class="up"><p class="head">${esc(title)}${side ? `<small>${esc(side)}</small>` : ''}</p><div class="acts">${buttons([
      ['on-learn', learn(on.l, lessonFor(on.l)), look(!redo && on.mode === 'learn')], ['on-drill', 'Practice', look(!redo && on.mode !== 'learn')]])}</div></div>`;
    const result = l.drill ? '' : S.result;
    return {
      ...out, head, sub: l.drill ? `Bonus: ${l.drill.title}` : result, moves: troubles(l), again,
      drills: l.drill ? drills(LINES.get(S.id)).filter(d => d.moves !== S.drill) : drills(l), tail: box,
      beats: [sayOnly(`${head}.`), ...(result ? [sayOnly(`${result}.`)] : []), ...(l.drill ? [bonusBeat(l.drill)] : []), ...(box ? [sayOnly(`${title}.`)] : [])],
    };
  }

  // `made`: you have just played the move the comment on screen was asking for.
  function show(moved, made) {
    only = null;
    if (!made) beat = -1;
    S.peek = -1;
    draw(moved);
    narrate(false, false, made);
  }
  // Auto play in a lesson: presses Next once the current part was read, up to the plan at the end. It stops after a
  // wrong move, and waits while a piece is picked up.
  function onward(ms) {
    if (!prefs.auto || tryLine) return;
    // Looking back at an earlier move, it plays on from there. In practice only when asked to: a look back is not cut short.
    if (past() ? !S.roll && (S.mode !== 'learn' || S.peek >= 0) : S.mode !== 'learn' || S.msg || !['intro', 'lead', 'ask', 'why', 'opp'].includes(S.phase)) return;
    clearTimeout(timer);
    timer = setTimeout(() => (drag || S.sel >= 0 || replay !== null ? onward(1000) : next()), ms);
  }
  function setAuto() {
    if (tryLine) closeTry();
    prefs.auto = !prefs.auto;
    local('prefs', prefs);
    drawAuto();
    if (!prefs.auto && isLanded() && S.phase === 'ask') { landed = ''; drawBoard(); drawBeat(); }
    if (past()) { S.roll = prefs.auto; prefs.auto ? beat < 0 && onward(300) : clearTimeout(timer); }
    else if (S.phase === 'wait') { if (step()) { clearTimeout(timer); reply(300); } }
    else if (S.mode === 'learn') prefs.auto ? beat < 0 && onward(300) : clearTimeout(timer);
  }
  // Reads the current part.
  // In a lesson your move is named and its arrow drawn. It then waits for you to move the piece or press Next; auto
  // play moves it for you.
  let pointed = '';
  const spot = () => `${S.id} ${S.at}`;
  const selfTurn = () => inLesson() && !tryLine && live() && S.mode === 'learn' && S.peek < 0 && S.phase === 'ask' && !S.msg && mine();
  function point(ms, wait = 800) {
    const at = spot(), still = () => selfTurn() && spot() === at;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!still()) return;
      pointed = at;
      drawBeat();
      if (!prefs.auto) return;
      timer = setTimeout(function go() {
        if (!still()) return;
        if (drag || S.sel >= 0 || document.querySelector('dialog[open]')) return void (timer = setTimeout(go, 400));
        played(isLanded());
      }, wait);
    }, ms);
  }
  // Reads the current part. `made`: your move is on the board, so what is left is the explanation.
  const coming = () => inLesson() && !tryLine && S.mode === 'learn' && S.peek < 0
    && (live() ? S.phase === 'coming' : reopened() && !owns(line(), line().steps[S.view]));
  // Their piece moves by itself once the title is read; the explanation is then read from where it stopped.
  function bring(ms) {
    const at = `${S.id} ${shown()} ${live()}`;
    clearTimeout(timer);
    timer = setTimeout(function go() {
      if (!coming() || at !== `${S.id} ${shown()} ${live()}`) return;
      if (drag || document.querySelector('dialog[open]')) return void (timer = setTimeout(go, 400));
      if (live()) advance('opp', isLanded(), true);
      else stepForward(isLanded());
    }, ms);
  }
  function narrate(asked, all, made) {
    if (!inLesson()) return Voice.stop();
    const t = script(), named = beats.findIndex(b => b.move);
    const theirsNext = coming();
    if (!t.speak && named >= 0 && (theirsNext || selfTurn())) {
      beat = -1;
      if ((!Voice.on && !asked) || !Voice.ready || (!Voice.touched && !asked)) { Voice.stop(); drawBeat(); return theirsNext ? bring(900) : point(0, 1500); }
      const then = () => { beat = -1; drawBeat(); theirsNext ? bring(350) : point(0); };
      const at = screenNow(), moves = theirsNext || prefs.auto;
      const spoken = i => { beat = i; drawBeat(); if (i === named && moves) setTimeout(() => { if (at === screenNow() && !tryLine && (coming() || selfTurn())) land(); }, 150); };
      Voice.say(beats.slice(0, named + 1).map(b => b.say), { line: spoken, done: then, fail: then });
      return drawBeat();
    }
    const from = t.speak || all ? 0 : made ? named + 1 : t.from || 0, list = (t.speak || beats).slice(from).filter(b => !b.bonus);
    const reading = 1200 + 60 * list.map(b => b.say).join(' ').length; // about the time it takes to read it
    beat = -1;
    if ((!Voice.on && !asked) || !Voice.ready || (t.quiet && !asked)) { Voice.stop(); drawBeat(); return onward(reading); }
    if (!Voice.touched && !asked) return;
    const mute = asked ? -1 : list.findIndex(b => b.mute);
    Voice.say((mute < 0 ? list : list.slice(0, mute)).map(b => b.say), {
      line: i => { beat = t.speak ? -1 : i + from; drawBeat(); },
      fail: () => { beat = -1; drawBeat(); onward(reading); },
      done: () => {
        beat = -1;
        drawBeat();
        onward(450);
      },
    });
    drawBeat(); // the arrows wait for their sentence
  }
  // ---------- drawing ----------
  let around = false; // practice of both sides, seen from Black's side
  const flipped = () => (both(line()) ? around : line().side === 'b');
  const place = i => { const [c, r] = [i % 8, i >> 3]; return flipped() ? [7 - c, 7 - r] : [c, r]; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // In a lesson a piece moves while the title naming its move is read, before the card goes on to the next step.
  // `landed` is the screen whose move is already on the board.
  let landed = '';
  const screenNow = () => `${S.id} ${shown()} ${live()} ${S.phase}`;
  const isLanded = () => landed === screenNow();
  function land() {
    if (isLanded()) return;
    landed = screenNow();
    drawBoard(line().steps[shown()].m, 600);
    drawBeat();
  }
  function drawBoard(moved, time = 320) {
    // While a named move is shown, the board is its position, and no piece can be picked up.
    const tried = tryLine && L.along(tryLine.base, tryLine.moves.slice(0, tryLine.k)), first = pictured();
    const ahead = !tried && isLanded() ? 1 : 0;
    const n = replay ?? (first || shown() + ahead), s = tried ? tried.at(-1) : stateAt(n), last = tried ? tryLine.moves[tryLine.k - 1]?.m : n ? line().steps[n - 1].m : null, x = !tried && live() ? step() : null;
    const myTurn = !tried && !ahead && !first && replay === null && (ownFirst() || (live() && S.peek < 0 && mine() && S.phase !== 'why')), focus = document.activeElement?.dataset?.i;
    const to = !tried && !first && (ownFirst() || (live() && S.peek < 0)) ? goes(S.sel) : [], own = tried ? '' : early() ? line().side : myTurn && !S.pre.length ? s.turn : '';
    const board = !tried && live() && S.peek < 0 ? premoved(s).board : s.board, blue = new Set(S.pre.flatMap(p => [p.from, p.to]));
    let html = '';
    for (let k = 0; k < 64; k++) {
      const i = flipped() ? 63 - k : k, p = board[i], dark = ((i >> 3) + i) % 2, can = own && p && R.colour(p) === own;
      const c = ['sq', dark && 'd', last && (last.from === i || last.to === i) && 'last', S.sel === i && 'sel', can && 'mine',
        blue.has(i) && 'pre',
        S.show === 1 && x?.m.from === i && 'nudge', to.includes(i) && 'to' + (p ? ' full' : '')].filter(Boolean).join(' ');
      const label = R.name(i) + (p ? `, ${R.colour(p) === 'w' ? 'white' : 'black'} ${NAMES[p.toLowerCase()]}` : '');
      html += `<button class="${c}" data-i="${i}" tabindex="${k === 0 ? 0 : -1}" aria-label="${label}">${p ? `<svg class="pc"><use href="${ref(p)}"/></svg>` : ''}${k % 8 === 0 ? `<i class="r">${8 - (i >> 3)}</i>` : ''}${k > 55 ? `<i class="f">${'abcdefgh'[i % 8]}</i>` : ''}</button>`;
    }
    $('board').innerHTML = html;
    if (focus) { const b = $('board').querySelector(`[data-i="${focus}"]`); b.tabIndex = 0; b.focus({ preventScroll: true }); }
    if (moved && !calm.matches && board[moved.to] === s.board[moved.to]) {
      const [fx, fy] = place(moved.from), [tx, ty] = place(moved.to), sq = $('board').querySelector(`[data-i="${moved.to}"]`), el = sq.querySelector('.pc'), w = sq.offsetWidth;
      // Above the arrows only while it slides in, so the arrows stay visible afterwards.
      sq.style.zIndex = 4;
      const run = el?.animate([{ transform: `translate(${(fx - tx) * w}px,${(fy - ty) * w}px)` }, { transform: 'none' }], { duration: time, easing: 'ease-in-out' });
      if (run) run.onfinish = run.oncancel = () => { sq.style.zIndex = ''; };
      else sq.style.zIndex = '';
    }
  }
  const INK = { attack: '#e02f25', xray: '#e02f25', weak: '#e02f25', guard: '#1f6fe5', move: '#1c9a4b', other: '#6b5a70', spot: '#3f1749' };
  function drawMark(m) {
    const c = INK[m.kind], pts = m.path.map(i => place(i).map(v => v + .5));
    if (m.kind === 'spot' || m.kind === 'weak') {
      const [x, y] = pts[0];
      return `<rect x="${x - .44}" y="${y - .44}" width=".88" height=".88" rx=".16" fill="none" stroke="#fff" stroke-width=".15"/><rect x="${x - .44}" y="${y - .44}" width=".88" height=".88" rx=".16" fill="none" stroke="${c}" stroke-width=".085"/>`;
    }
    return pts.slice(1).map(([bx, by], k) => {
      const [ax, ay] = pts[k], len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len;
      const P = (d, o) => `${(ax + ux * d - uy * o).toFixed(3)},${(ay + uy * d + ux * o).toFixed(3)}`, a = k ? .1 : .3, e = len - .2;
      const shaft = `M${P(a, 0)}L${P(m.kind === 'guard' ? e - .1 : e - .26, 0)}`, dash = m.kind === 'move' || m.kind === 'other' ? ' stroke-dasharray=".2 .12"' : m.kind === 'xray' ? ' stroke-dasharray=".06 .16"' : '';
      const tip = m.kind === 'guard' ? (([x, y]) => `<circle cx="${x}" cy="${y}" r=".15" fill="${c}" stroke="#fff" stroke-width=".045"/>`)(P(e, 0).split(',')) : `<polygon points="${P(e - .3, .2)} ${P(e, 0)} ${P(e - .3, -.2)}" fill="${c}" stroke="#fff" stroke-width=".045" stroke-linejoin="round"/>`;
      return `<path d="${shaft}" stroke="#fff" stroke-width=".175" stroke-linecap="round"/><path d="${shaft}" stroke="${c}" stroke-width=".11" stroke-linecap="${dash ? 'butt' : 'round'}"${dash}/>${tip}`;
    }).join('');
  }
  function playArrow(m) {
    const [ax, ay] = place(m.from).map(v => v + .5), [bx, by] = place(m.to).map(v => v + .5);
    const len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len;
    const P = (d, o) => `${ax + ux * d - uy * o},${ay + uy * d + ux * o}`, e = len - .08;
    return `<polygon points="${[P(.3, .09), P(e - .38, .09), P(e - .38, .25), P(e, 0), P(e - .38, -.25), P(e - .38, -.09), P(.3, -.09)].join(' ')}" fill="#ffc933" stroke="#3f1749" stroke-width=".05" stroke-linejoin="round" opacity=".95"/>`;
  }
  // The move number of each named move, in the middle of its arrow: on white for White, on dark for Black.
  function numbers(list) {
    const groups = [];
    for (const m of list) {
      const [[ax, ay], [bx, by]] = m.path.map(i => place(i).map(v => v + .5)), len = Math.hypot(bx - ax, by - ay);
      const at = (.3 + len - .2) / 2 / len; // the middle of the arrow as drawn, which stops short of both squares' centres
      const spot = { m, x: ax + (bx - ax) * at, y: ay + (by - ay) * at, r: len < 1.5 ? .17 : .2 };
      // Arrows that cross or share their middle have their numbers side by side.
      const group = groups.find(g => Math.hypot(g[0].x - spot.x, g[0].y - spot.y) < .34);
      if (group) group.push(spot);
      else groups.push([spot]);
    }
    return groups.flatMap(g => g.map(({ m, x, y, r }, k) => {
      const cx = g[0].x + (k - (g.length - 1) / 2) * 2 * r, cy = g[0].y, dark = m.by === 'b';
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${dark ? '#24102b' : '#fff'}" stroke="${dark ? '#fff' : INK[m.kind]}" stroke-width=".045"/><text x="${cx}" y="${cy}" dy="${r * .48}" text-anchor="middle" font-size="${r * 1.42}" font-weight="700" fill="${dark ? '#fff' : '#24102b'}">${m.n}</text>`;
    })).join('');
  }
  // The opening a branch leads to, written in the square its arrow points at, on the side away from where it comes.
  function names(list) {
    return list.filter(m => m.name).map(m => {
      const [[, ay], [bx, by]] = m.path.map(i => place(i).map(v => v + .5));
      const rows = m.name.replace('Counterattack', 'Counter- attack').split(' ').reduce((all, w) => (all.length && `${all.at(-1)} ${w}`.length <= 8 ? [...all.slice(0, -1), `${all.at(-1)} ${w}`] : [...all, w]), []);
      const size = rows.length > 2 ? .21 : .23, h = rows.length * size * 1.1 + .07, top = by < ay ? by - .48 : by > ay ? by + .48 - h : by - h / 2;
      return `<rect x="${bx - .48}" y="${top}" width=".96" height="${h}" rx=".09" fill="${INK.other}" stroke="#fff" stroke-width=".035"/>` + rows.map((t, k) =>
        `<text x="${bx}" y="${top + .035 + size * (k * 1.1 + .86)}" text-anchor="middle" font-size="${size}" font-weight="700" fill="#fff"${t.length * size * .56 > .9 ? ' textLength=".9" lengthAdjust="spacingAndGlyphs"' : ''}>${esc(t)}</text>`).join('');
    }).join('');
  }
  // Draws what is being said, or everything in the text when nobody is speaking.
  function drawBeat() {
    if (tryLine) {
      // The move just played, and where a bonus line has got to, what its words point at.
      const { moves, k, marks } = tryLine, now = moves[k - 1];
      const extra = marks || (k === moves.length ? beats.flatMap(s => s.parts).filter(q => q.then && sameMoves(q.then, moves)).flatMap(q => q.marks) : []);
      return void ($('marks').innerHTML = (now ? playArrow(now.m) : '') + (extra.length ? `<g class="then">${extra.map(drawMark).join('')}</g>` : ''));
    }
    if (S.peek >= 0) return void ($('marks').innerHTML = playArrow(line().steps[S.peek].m));
    const t = S.msg && live() && S.phase === 'ask' && (S.msg.marks || S.mode !== 'drill') ? S.msg.marks || [] : null;
    const moving = replay !== null && pictured(); // the first page's drawings wait for the pieces to get there
    const list = only || t || (dimmed || moving ? [] : beat >= 0 ? beats[beat]?.marks || [] : Voice.busy ? [] : beats.flatMap(b => b.marks)), seen = new Set();
    if (ownFirst() && !only && !isLanded()) { const x = line().steps[S.view]; $('marks').innerHTML = playArrow(x.m); $('coach').classList.remove('saying'); return; }
    const x = live() && S.phase === 'ask' && mine() && !isLanded() ? step() : null, arrow = x && (S.mode === 'learn' ? S.msg || pointed === spot() : S.show > 1) && !only;
    // Squares at the bottom, then arrows from longest to shortest, so a short arrow is never hidden under a long one.
    const order = { spot: 0, weak: 0, other: 1, move: 1, guard: 2, attack: 3, xray: 3 };
    const square = m => m.kind === 'spot' || m.kind === 'weak', length = m => m.path.slice(1).reduce((n, b, k) => n + Math.hypot(b % 8 - m.path[k] % 8, (b >> 3) - (m.path[k] >> 3)), 0);
    const drawn = list.filter(m => { const k = m.kind + m.path + (m.n || '') + (m.name || ''); return !seen.has(k) && seen.add(k); }).sort((a, b) => square(b) - square(a) || length(b) - length(a) || order[a.kind] - order[b.kind]);
    const numbered = drawn.filter(m => m.n).length > 1 ? drawn.filter(m => m.n) : [];
    $('marks').innerHTML = (arrow ? playArrow(x.m) : '') + drawn.map(drawMark).join('') + numbers(numbered) + names(drawn);
    $('coach').classList.toggle('saying', beat >= 0 && !beats[beat]?.silent);
    $('coach').querySelectorAll('.s').forEach(e => {
      const on = +e.dataset.k === beat;
      e.classList.toggle('on', on);
      if (on) { const c = $('coach'), top = e.offsetTop - c.offsetTop; if (top < c.scrollTop || top + e.offsetHeight > c.scrollTop + c.clientHeight) c.scrollTop = top - 8; }
    });
    $('coach').querySelectorAll('.mk').forEach(e => e.classList.toggle('on', only === marksOf(e)));
  }
  const marksOf = e => beats[e.dataset.b]?.parts[e.dataset.p]?.marks;
  // A tap on coloured words or a move draws only that for a moment, then everything again. A second tap brings
  // everything back at once.
  let isolation = 0;
  function isolate(marks) {
    clearTimeout(isolation);
    only = only === marks ? null : marks;
    drawBeat();
    if (only) isolation = setTimeout(() => { if (only === marks) { only = null; drawBeat(); } }, 3000);
  }

  // ---------- a line, played on the board ----------
  // The button after a series of named moves plays it, and the card shows only that line: the sentences about it, or
  // a whole bonus line. Back and Forward step through it and a tap on a move goes to it. The close button, a tap on
  // the board, or the same button again brings the whole comment back. A tap on a move in the whole comment only
  // draws that move, like other coloured words.
  let tryLine = null; // {zoom: what the card shows, b, p: which words, base, moves, k: how many are played, marks, ran}
  let tryTimer = 0;
  const CLOSE = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const sameMoves = (a, b) => a.length === b.length && a.every((x, i) => x?.san === b[i]?.san);
  // The sentences about the series that ends at part p of sentence b, and where they are on the card.
  function lineOf(b, p) {
    const { base, line: moves } = beats[b].parts[p];
    const about = q => q.line && q.base === base && q.line.length <= moves.length && sameMoves(q.line, moves.slice(0, q.line.length));
    const from = [...beats.keys()].filter(k => k === b || (!beats[k].bonus && beats[k].parts?.some(about)));
    return { beats: from.map(k => beats[k]), from };
  }
  // The board goes k moves into a line.
  function seek(zoom, b, p, base, moves, k, marks) {
    clearTimeout(timer);
    clearTimeout(tryTimer);
    stopFirst();
    Voice.stop();
    beat = -1;
    only = null;
    S.sel = -1;
    S.pre = [];
    tryLine = { zoom, b, p, base, moves, k, marks };
    drawCoach();
    drawTry(k > 0);
  }
  function playLine(zoom, b, p) {
    const { base, line: moves } = zoom.beats[b].parts[p];
    // With movement turned off, straight to the move asked for; otherwise the line is played from its start.
    seek(zoom, b, p, base, moves, calm.matches ? moves.length : moves.findIndex(x => x) + 1);
    const on = tryLine, more = () => { if (tryLine === on && on.k < moves.length) tryTimer = setTimeout(() => { on.k++; if (!moves[on.k - 1]) on.k++; drawTry(true); more(); }, 1500); };
    on.ran = true;
    drawTryHead();
    more();
  }
  function openTry(b, p) {
    if (tryLine?.ran && tryLine.b === b && tryLine.p === p) return closeTry();
    if (tryLine) return playLine(tryLine.zoom, b, p);
    const zoom = { ...lineOf(b, p), top: $('coach').scrollTop };
    playLine(zoom, zoom.from.indexOf(b), p);
  }
  // A bonus line: the card shows all of it and it is read out, while the board plays what its name promises, the
  // first series in it.
  function openMore(k) {
    const { title, text, base } = beats[k].bonus;
    const told = L.later(L.lines(L.read(text), base), base).map(parts => ({ parts, say: L.spoken(L.plain(parts)), marks: [] }));
    const find = test => told.flatMap((s, b) => s.parts.map((q, p) => (test(s.parts, q) ? [b, p] : null))).find(Boolean);
    const [b, p] = find(ends) || find((parts, q) => q.line);
    playLine({ title, beats: told, top: $('coach').scrollTop }, b, p);
    if (!Voice.on || !Voice.ready) return;
    const light = i => {
      if (tryLine?.zoom.beats !== told) return;
      $('coach').classList.toggle('saying', i >= 0);
      $('coach').querySelectorAll('.s').forEach(e => e.classList.toggle('on', +e.dataset.k === i));
    };
    Voice.say(told.map(s => s.say), { line: light, done: () => light(-1), fail: () => light(-1) });
  }
  // A tap on a word of the line on the card takes the board to the position it is about. Outside a bonus, words that
  // are not a move bring the whole comment back and show their drawings there.
  function goTo(b, p) {
    const q = beats[b].parts[p], moves = q.line || q.then;
    if (moves) return seek(tryLine.zoom, b, p, q.base, moves, moves.length, q.line ? null : q.marks);
    const k = tryLine.zoom.from[b];
    closeTry();
    isolate(beats[k].parts[p].marks);
  }
  function drawTry(moving) {
    $('boardwrap').classList.add('trying');
    drawBoard(moving ? tryLine.moves[tryLine.k - 1].m : undefined);
    drawBeat();
    drawTryHead();
    drawSteps();
  }
  function drawTryHead() {
    const { zoom, b, p, base, moves, k, ran } = tryLine, all = moves.filter(x => x).length;
    const at = k && L.along(base, moves.slice(0, k - 1)).at(-1), move = k ? `${at.full}${at.turn === 'w' ? '.' : '...'}${moves[k - 1].san}` : '';
    const what = zoom.title ? `Bonus: ${esc(zoom.title)}` : `Showing ${esc(move)}`;
    $('coach').querySelector('.head').innerHTML = `<button class="say" data-act="untry" aria-label="Back to the lesson" title="Back to the lesson">${CLOSE}</button>${what}${all > 1 && k ? `<small>${moves.slice(0, k).filter(x => x).length} of ${all}</small>` : ''}`;
    $('coach').querySelectorAll('.mk, .play').forEach(e => e.classList.toggle('on', e.matches(ran ? '.play' : '.mk') && +e.dataset.b === b && +e.dataset.p === p));
  }
  function stepTry(d) {
    clearTimeout(tryTimer);
    let k = tryLine.k + d;
    while (k > 0 && k <= tryLine.moves.length && !tryLine.moves[k - 1]) k += d;
    if (k < 1 || k > tryLine.moves.length) return closeTry();
    tryLine.k = k;
    tryLine.marks = null;
    drawTry(d > 0);
  }
  function closeTry() {
    const { zoom } = tryLine;
    tryLine = null;
    clearTimeout(tryTimer);
    Voice.stop();
    $('boardwrap').classList.remove('trying');
    drawCoach();
    $('coach').scrollTop = zoom.top;
    drawBoard();
    drawBeat();
    drawSteps();
    if (live() && S.phase === 'wait') reply(600); else if (selfTurn()) point(800); else onward(1500);
  }

  const SAY = '<button class="say" data-act="say" aria-label="Say it again" title="Say it again"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.750 9.750 0 0 0-6.740 2.740L3 8M3 3v5h5"/><path d="M10.800 9.400v6l4.900-3z" fill="currentColor" stroke-width="1.200"/></svg></button>';
  const FORK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-7M12 14C12 9 6 10 6 4M12 14c0-5 6-4 6-10M3.500 6.500L6 4l2.500 2.500M15.500 6.500L18 4l2.500 2.500"/></svg>';
  // Whose moves a lesson plays: a white pawn, a black pawn, or half of each. Used wherever a lesson is named by its side.
  const LINKS = ['w', 'b', 'wb'];
  const half = (c, x) => `<svg x="${x}" width="12" height="24" viewBox="${x} 0 12 24"><rect width="24" height="24" fill="${c === 'w' ? '#6d3a7c' : '#fff'}"/><use href="${ref(c === 'w' ? 'P' : 'p')}" x="1" y="1" width="22" height="22"/></svg>`;
  const badge = side => `<svg class="badge" viewBox="0 0 24 24" aria-hidden="true">${half(side[0], 0)}${half(side.at(-1), 12)}</svg>`;
  const buttons = acts => acts.map(([a, n, look, tip], i) => `<button data-act="${a}"${tip ? ` class="icon" title="${tip}" aria-label="${tip}"` : (look ? look === 'main' : !i) ? ' class="first"' : ''}>${n}</button>`).join('');
  let dimmed = false; // the explanation is greyed out until its move is made
  // A move that rests on others ("5.Nxe5" after "4.Bxc6 dxc6") ends a series, and a button after it plays the
  // series. One button for each in a sentence: a later move that goes on from it has the button instead.
  const ends = (parts, p) => p.line?.filter(Boolean).length > 1
    && !parts.slice(parts.indexOf(p) + 1).some(q => q.line?.length > p.line.length && p.line.every((x, i) => x?.san === q.line[i]?.san));
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
  const tappable = (parts, p, k, i) => {
    const at = `data-b="${k}" data-p="${i}"`, words = `<span role="button" tabindex="0" class="mk ${p.line ? 'move' : p.marks[0].kind}" ${at}>${esc(p.text)}</span>`;
    return ends(parts, p) ? `<span class="nb">${words}<button class="play" ${at} aria-label="Play these moves on the board" title="Play these moves">${PLAY}</button></span>` : words;
  };
  // A sentence on the card: its coloured words can be tapped, and the name of a lesson opens it.
  const inked = (b, k) => b.parts.map((p, i) => (p.marks ? tappable(b.parts, p, k, i) : p.lesson ? `<span role="link" tabindex="0" class="lk" data-lesson="${esc(p.lesson)}" title="Open this lesson">${esc(p.text)}</span>` : esc(p.text))).join('');
  const sentence = (b, k) => `<span class="s" data-k="${k}">${inked(b, k)}</span>`;
  // Keep the words on the screen: a little smaller before they have to scroll.
  function fit() {
    $('coach').style.fontSize = '';
    for (let px = 16; px >= 14 && $('coach').scrollHeight > $('coach').clientHeight + 1; px--) $('coach').style.fontSize = px + 'px';
  }
  // Only the line being looked at.
  function drawLine() {
    beats = tryLine.zoom.beats;
    dimmed = false;
    $('coach').classList.remove('dim', 'saying');
    $('coach').innerHTML = `<p class="head"></p><p>${beats.map(sentence).join(' ')}</p>`;
    $('coach').scrollTop = 0;
    drawTryHead();
    fit();
  }
  function drawCoach(short = 0) {
    if (tryLine) return drawLine();
    const t = script(), acts = [...(t.acts || []), ...(t.sides || []).map(c => ['to-' + c, badge(c), 'icon', c === 'wb' ? 'Practice both sides' : `Play it as ${colour(c)}`])];
    // Bonus lines go last, and are never left out to save room.
    const comment = t.beats.filter(b => !b.bonus), bonus = t.beats.filter(b => b.bonus);
    beats = [...(short ? comment.slice(0, -short) : comment), ...bonus];
    const said = roads => beats.map((b, k) => (b.silent || b.bonus || !!b.road !== roads ? '' : `${b.brk && beats.slice(0, k).some(x => !x.silent && !!x.road === roads) ? '<br>' : ''}${sentence(b, k)}`)).filter(Boolean).join(' ');
    const words = said(false), roads = said(true), silent = both(line()) && !beats.length && !t.speak; // both sides: only hints and corrections are read
    const offers = beats.map((b, k) => (b.bonus ? `<p class="extra" data-more="${k}"><span>${b.bonus.moves === S.drill ? '<b>Watch this line</b>' : `<b>Bonus:</b> ${inked(b, k)}`}</span><button class="play" aria-label="Show this line" title="Show this line">${PLAY}</button></p>` : '')).join('');
    const practice = t.drills?.length ? `<div class="drills"><b>Practice a bonus line:</b>${t.drills.map(d => `<button data-drill="${esc(d.moves)}">${PLAY}<span>${esc(d.title)}</span>${practiced(d) ? '<i role="img" aria-label="practiced without a mistake">✓</i>' : ''}</button>`).join('')}</div>` : '';
    $('coach').innerHTML = `<p class="head">${Voice.ready && !silent ? SAY : ''}${esc(t.head)}${t.sub ? `<small>${esc(t.sub)}</small>` : ''}</p>${t.was ? `<p class="was">${esc(t.was)}</p>` : ''}${t.moves || ''}${words ? `<p>${words}</p>` : ''}${roads ? `<p class="road">${FORK}<span>${roads}</span></p>` : ''}${offers}${t.msg ? `<p class="bad">${esc(t.msg.text)}</p>` : ''}${t.again ? `<p class="retry">Retry?</p><div class="acts again">${buttons(t.again)}</div>` : ''}${practice}${t.tail}${acts.length ? `<div class="acts" id="acts">${buttons(acts)}</div>` : ''}`;
    $('coach').classList.toggle('dim', !!t.dim);
    dimmed = !!t.dim;
    $('coach').scrollTop = 0;
    fit();
    // A long list of mistakes scrolls anyway, so it stays easy to read.
    if ($('coach').querySelector('ul.missed') && !t.again && $('coach').scrollHeight > $('coach').clientHeight + 1) $('coach').style.fontSize = '16px';
    // Still too long: leave out the other roads, the least important part. A note on what else is played stays whole:
    // half of it would be no use, so the card scrolls.
    const last = beats.at(-1 - bonus.length);
    if (last?.road && !last.also && last.marks.length && $('coach').scrollHeight > $('coach').clientHeight + 1) return drawCoach(short + 1);
    const b = t.msg ? $('coach').querySelector('.bad') : null;
    if (b && $('coach').scrollHeight > $('coach').clientHeight + 1) $('coach').scrollTop = b.offsetTop - $('coach').offsetTop - 8;
  }

  function drawSteps() {
    $('prev').disabled = !tryLine && shown() === 0;
    $('main').disabled = !tryLine && live() && S.phase === 'ask' && S.mode === 'drill';
  }
  function draw(moved) {
    landed = '';
    const l = line(), n = shown();
    stopFirst();
    tryLine = null;
    clearTimeout(tryTimer);
    $('boardwrap').classList.remove('trying');
    remember();
    drawBoard(moved);
    drawCoach();
    drawBeat();
    const now = road(l, n);
    $('l-name').textContent = label(l);
    $('l-sub').textContent = as(l).replace(' as', '') + (now ? `. ${now.name}` : '');
    { const t = both(l) ? 'Turn the board' : `Turn the board: play this opening as ${colour(other(l.side))}`; $('flip').title = t; $('flip').setAttribute('aria-label', t); }
    $('moves').innerHTML = l.steps.slice(0, S.at).map((x, i) => `${road(l, i + 1)?.at === i ? `<em>${esc(road(l, i + 1).name)}</em>` : ''}<span>${i % 2 ? '' : `<b>${(i >> 1) + 1}.</b>`}<button data-ply="${i + 1}" aria-current="${n === i + 1}">${esc(x.san)}</button></span>`).join('');
    drawSteps();
    // Hints are for practice only.
    const asking = live() && S.phase === 'ask' && mine(), total = asking ? hints().length : 0;
    drawAuto();
    $('hint').hidden = S.mode !== 'drill';
    $('hint').disabled = !asking;
    $('hint').setAttribute('aria-pressed', asking && S.hints > 0);
    $('hintn').textContent = asking && S.hints ? `${S.hints}/${total}` : '';
    { const t = !asking ? 'Hint' : S.hints < total ? `Hint ${S.hints + 1} of ${total}` : 'Hear the hints again'; $('hint').title = t; $('hint').setAttribute('aria-label', t); }
    // The same game, from the same side, at the move on show.
    const on = pictured() || n, played = l.steps.slice(0, Math.max(S.at, on)).map(x => x.san.replace(/[+#]/g, '')).join('_');
    $('lichess').href = `https://lichess.org/analysis${played ? '/pgn/' + played : ''}?color=${flipped() ? 'black' : 'white'}${played ? '#' + on : ''}`;
  }
  function drawTop() {
    const due = dueIds().length, won = counted.filter(id => prog.get(id)?.won).length, a = advice();
    $('stat').textContent = $('hstat').textContent = `${won} of ${counted.length} mastered${due ? `, ${due} to go back to` : ''}`;
    $('review').textContent = a.title;
    drawMap(a);
  }

  // ---------- progress ----------
  // Each level is one path. A small pawn on each stop says whose moves it plays.
  let cols = 0;
  const LOOP = '<svg class="ico" viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 0 2.300-5.200M5 4.500v4h4"/></svg>';
  const wide = () => Math.max(3, Math.min(6, Math.floor($('levels').clientWidth / 128)));
  function drawMap(a = advice()) {
    cols = wide();
    $('next').innerHTML = `<div><h3>${esc(a.title)}</h3><p>${a.rest ? '' : esc(as(a.l)) + '. '}${esc(a.why)}</p></div><div class="go2"><button class="btn" data-go="next">${esc(a.go)}</button>${learned().length ? '<button class="btn plain" data-go="lucky" title="Practice a random opening you have learned">I’m feeling lucky</button>' : ''}</div>`;
    $('levels').innerHTML = Course.LEVELS.map((v, n) => `<section class="level"><h3 class="lv"><span>Level ${n + 1}: ${esc(v.name)}</span><small>${v.steps.filter(([id]) => prog.get(id)?.won).length} of ${v.steps.length}<span class="vh"> mastered</span></small></h3>${path(v.steps, a)}${v.bonus ? `<h4 class="bonus">Bonus: both sides</h4>${path(v.bonus, a)}` : ''}</section>`).join('');
  }
  function path(steps, a) {
    return `<ol style="--cols:${cols}">${steps.map(([id, text], k) => {
        const p = prog.get(id), l = LINES.get(id), row = Math.floor(k / cols), at = k % cols, end = k === steps.length - 1, runs = cleanRuns(p);
        const state = a.l.id === id && !a.rest ? 'now' : p?.seen && isDue(id) ? 'due' : p?.won ? 'done' : p?.seen ? 'seen' : 'new';
        const again = state === 'due' || (state === 'now' && a.back); // the round arrow says it; the words are only for screen readers
        const note = again ? '' : { now: 'Next', seen: 'Almost there' }[state] || '';
        const turn = end ? '' : at === cols - 1 ? ' down' : row % 2 ? ' left' : ' right';
        const said = runs ? `Practiced ${runs === 1 ? 'once' : runs + ' times'} without a mistake` : 'Not practiced without a mistake yet';
        const tile = again ? LOOP : state === 'done' ? `${runs}×` : k + 1;
        return `<li class="${state}${turn}${p?.won ? ' past' : ''}" style="grid-row:${row + 1};grid-column:${row % 2 ? cols - at : at + 1}"><button data-id="${esc(id)}" aria-label="${esc(text)}, ${role(l)}. ${again ? 'Go back here. ' : note ? note + '. ' : ''}${said}."><span class="tile">${tile}${runs && state !== 'done' ? `<i class="runs">${runs}×</i>` : ''}${badge(l.side)}</span><b>${esc(text)}</b>${note ? `<small>${note}</small>` : ''}</button></li>`;
      }).join('')}</ol>`;
  }
  function drawAuto() {
    const b = $('auto'), t = prefs.auto ? 'Stop auto play' : 'Auto play';
    b.hidden = S.mode === 'drill'; // practice always plays the other side's moves by itself
    b.setAttribute('aria-pressed', prefs.auto);
    b.title = t;
    b.querySelector('path').setAttribute('d', prefs.auto ? 'M8.500 6v12M15.500 6v12' : 'M8 5.500v13l10.500-6.500z');
  }
  function drawVoice(sound) {
    $('voice').hidden = Voice.drawn;
    $('speedbox').hidden = !Voice.ready;
    const choices = Voice.choices, names = { claude: 'Claude’s voice (shows a reading-aloud bar)', device: 'This device’s voice' };
    if (!choices.includes(Voice.who)) Voice.choose(choices[0] || '');
    $('whobox').hidden = choices.length < 2;
    if ($('who').dataset.list !== String(choices)) { $('who').innerHTML = choices.map(c => `<option value="${c}">${names[c]}</option>`).join(''); $('who').dataset.list = String(choices); }
    $('who').value = Voice.who;
    $('voice').setAttribute('aria-checked', Voice.on && Voice.ready);
    $('voice').disabled = !Voice.ready;
    $('speed').value = prefs.speed;
    $('voicenote').textContent = Voice.problem || (Voice.ready ? '' : 'This app cannot read aloud. Open the page in your phone’s browser to hear the lessons.');
    drawCoach();
    drawBeat();
    if (sound && Voice.on) narrate();
  }
  function mini(l) {
    const b = l.steps.at(-1).after.board;
    return `<svg class="mini" viewBox="0 0 8 8" role="img" aria-label="Position after ${esc(l.name)}"><rect width="8" height="8" fill="#f5e6ee"/><path fill="#a76a95" d="${b.map((_, i) => ((i >> 3) + i) % 2 ? `M${i % 8} ${i >> 3}h1v1h-1z` : '').join('')}"/>${b.map((p, i) => (p ? `<use href="${ref(p)}" x="${i % 8}" y="${i >> 3}" width="1" height="1"/>` : '')).join('')}</svg>`;
  }
  function go(l) {
    if (!l) return '';
    const p = prog.get(l.id), d = p?.seen ? Math.round((p.due - dayStart()) / 864e5) : 0, now = p?.seen && d < 1;
    return `<button class="go${now ? ' now' : ''}" data-id="${esc(l.id)}"><b><span class="as">${badge(l.side)}${both(l) ? 'Both' : colour(l.side)}</span><span>${!p?.seen ? (spots.has(l.id) ? `Level ${spots.get(l.id).level}` : 'New') : now ? 'Today' : d === 1 ? 'Tomorrow' : `In ${d} days`}</span></b><span class="bar" role="img" aria-label="Level ${p?.seen ? p.box : 0} of 6">${[1, 2, 3, 4, 5, 6].map(k => `<i${p?.seen && p.box >= k ? ' class="on"' : ''}></i>`).join('')}</span></button>`;
  }
  function drawList() {
    const q = $('find').value.trim().toLowerCase(), g = new Map();
    for (const l of LINES.values()) { if (!g.has(l.group)) g.set(l.group, new Map()); const m = g.get(l.group); m.has(l.base) ? m.get(l.base).push(l) : m.set(l.base, [l]); }
    const html = [...g].map(([name, m]) => {
      const o = OPENINGS.find(x => x.name === name), hits = [...m.values()].filter(ls => !q || `${name} ${ls[0].name} ${o?.first || ''}`.toLowerCase().includes(q));
      if (!hits.length) return '';
      return `<article class="open">${mini([...m.values()][0][0])}<header><h3>${esc(name)}</h3><p class="first">${esc(o?.first || '')}</p>${o ? `<div class="idea"><p><b>White’s idea.</b> ${esc(o.white)}</p><p><b>Black’s idea.</b> ${esc(o.black)}</p></div>` : ''}</header>
      <ul class="rows">${hits.map(ls => {
        const [w, b, two] = LINKS.map(c => ls.find(l => l.side === c));
        const miss = ls.flatMap(l => Object.entries(prog.get(l.id)?.miss || {}).filter(([i]) => l.steps[i]).map(([i, n]) => [n, number(+i) + l.steps[i].san])).sort((x, y) => y[0] - x[0])[0];
        return `<li><div class="nm">${esc(ls[0].name)}${miss ? `<small>You tend to miss ${esc(miss[1])}</small>` : ''}</div>${go(w) || '<span class="none">Black only</span>'}${go(b) || '<span class="none">White only</span>'}${go(two)}</li>`;
      }).join('')}</ul></article>`;
    }).join('');
    $('list').innerHTML = html || '<p>No opening matches that search.</p>';
  }

  // ---------- input ----------
  let drag = null;
  // Shows the picked-up piece's squares without rebuilding the board, which would cut a touch short.
  function mark() {
    const board = onBoard(), to = goes(S.sel), blue = new Set(S.pre.flatMap(p => [p.from, p.to]));
    for (const b of $('board').children) {
      const i = +b.dataset.i;
      b.classList.toggle('sel', i === S.sel);
      b.classList.toggle('pre', blue.has(i));
      b.classList.toggle('to', to.includes(i));
      b.classList.toggle('full', to.includes(i) && !!board[i]);
    }
  }
  const squareAt = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('#board .sq');
  function tap(i) {
    if (tryLine) return closeTry();
    if (replay !== null) { stopFirst(); drawBoard(); return drawBeat(); } // a tap shows the first moves all played
    if (pictured()) return next();
    if (ownFirst()) {
      const s = stateAt(S.view), p = s.board[i];
      if (p && R.colour(p) === s.turn) { S.sel = S.sel === i ? -1 : i; return mark(); }
      return S.sel >= 0 ? move(S.sel, i) : undefined;
    }
    if (reopened()) return next();
    if (!live() || S.peek >= 0) return look(Infinity);
    if (['intro', 'lead', 'why', 'advice'].includes(S.phase) && !mine()) return next();
    const p = onBoard()[i], pre = early(), queued = S.pre.length > 0;
    if (!mine() && !pre && !queued) return;
    if (pre && S.sel >= 0 && goes(S.sel).includes(i)) return move(S.sel, i);
    if (p && R.colour(p) === (pre ? line().side : queued ? '' : stateAt(S.at).turn)) { S.sel = S.sel === i ? -1 : i; return mark(); }
    if (S.sel >= 0) return move(S.sel, i);
    if (queued) { S.pre = []; draw(); } // a tap beside the pieces takes the premoves back
  }
  $('board').addEventListener('pointerdown', e => {
    const sq = e.target.closest('.sq');
    if (!sq || e.button) return;
    if (tryLine) return closeTry();
    const i = +sq.dataset.i;
    if (sq.classList.contains('mine') && !(early() && goes(S.sel).includes(i))) {
      const was = S.sel === i;
      S.sel = i;
      mark();
      const el = sq.querySelector('.pc');
      drag = { i, was, x: e.clientX, y: e.clientY, el, far: false };
      sq.style.zIndex = 6;
      e.preventDefault();
    } else tap(i);
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.far && Math.hypot(dx, dy) < 6) return;
    drag.far = true;
    drag.el.classList.add('drag');
    drag.el.style.transform = `translate(${dx}px,${dy}px)`;
  });
  addEventListener('pointerup', e => {
    if (!drag) return;
    const d = drag, to = squareAt(e);
    drag = null;
    if (!d.far) { if (d.was) S.sel = -1; d.el.parentNode.style.zIndex = ''; mark(); return; }
    if (to && +to.dataset.i !== d.i) move(d.i, +to.dataset.i, true);
    else { S.sel = -1; draw(); }
  });
  addEventListener('pointercancel', () => { if (drag) { drag = null; S.sel = -1; draw(); } });
  $('board').addEventListener('click', e => { if (!e.detail) { const sq = e.target.closest('.sq'); if (sq) tap(+sq.dataset.i); } }); // keyboard only
  // Reached with Tab, the board's squares take the arrow keys. After a click or a touch the arrows step through the moves.
  let byKey = false;
  addEventListener('keydown', e => { if (e.key === 'Tab') byKey = true; }, true);
  addEventListener('pointerdown', () => { byKey = false; }, true);
  $('board').addEventListener('keydown', e => {
    if (!byKey) return;
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key], all = [...$('board').children], k = all.indexOf(e.target);
    if (!d || k < 0) return;
    e.preventDefault();
    const to = all[k + d];
    if (to && (Math.abs(d) > 1 || (k >> 3) === ((k + d) >> 3))) { e.target.tabIndex = -1; to.tabIndex = 0; to.focus(); }
  });

  // Back and forward stop at every move, the other side's too. The lesson's own screen stands for the
  // last move only while it explains that move; otherwise that move gets a step of its own.
  const top = () => (S.at && !['why', 'opp', 'lead'].includes(S.phase) ? S.at + 1 : S.at);
  // Going forward to where the line is also brings the other side's move, if that is what comes next.
  const look = (n, on) => { clearTimeout(timer); S.sel = -1; S.pre = []; S.view = n >= top() ? -1 : Math.max(0, n); S.half = false; if (live()) S.roll = false; if (live() && S.phase === 'wait' && (on || playing() || !step())) return theirs(); show(); };
  // Back and Forward in a lesson. Your own move has two steps: named, then made and explained.
  function jump(n, first, moved, made) {
    clearTimeout(timer);
    S.sel = -1;
    S.pre = [];
    const there = S.phase !== 'end' && n === S.at && first === ['ask', 'coming'].includes(S.phase);
    S.view = there || n > S.at ? -1 : n;
    S.half = first && !live();
    if (live()) S.roll = false;
    show(moved, made);
  }
  const yourStep = j => j >= lead(line()) && j < line().steps.length && owns(line(), line().steps[j]);
  function stepBack() {
    const n = shown(), k = lead(line());
    if (live() && S.phase === 'end') return yourStep(n - 1) ? jump(n - 1, true) : jump(n, false);
    if (ownFirst() || (live() && S.phase === 'ask' && mine())) return jump(n, false);
    if (n <= k) return jump(0, false);
    if (yourStep(n - 1)) return jump(n - 1, true);
    if (yourStep(n - 2)) return jump(n - 2, true);
    jump(n - 1, false);
  }
  function stepForward(quick) {
    const n = shown();
    if (reopened()) return jump(n + 1, false, quick ? null : line().steps[n].m, true);
    if (n < lead(line())) return jump(lead(line()), false);
    if (n < line().steps.length) return jump(n, true);
    jump(n + 1, false);
  }
  $('prev').onclick = () => tryLine ? stepTry(-1) : S.mode === 'learn' ? stepBack() : look(S.peek >= 0 && S.phase !== 'end' ? Infinity : whole((live() && S.peek < 0 ? top() : shown()) - 1, true));
  $('main').onclick = () => (tryLine ? stepTry(1) : next());
  // Left and right do what Back and Forward do, but never leave a finished line: a held key would start the next one.
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && tryLine && !document.querySelector('dialog[open]')) { e.preventDefault(); return closeTry(); }
    const b = { ArrowLeft: $('prev'), ArrowRight: $('main') }[e.key];
    if (!b || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !inLesson() || document.querySelector('dialog[open]') || e.target.closest?.('input,select,textarea')) return;
    e.preventDefault();
    if (b.disabled || (!tryLine && b === $('main') && live() && S.peek < 0 && ['end', 'advice'].includes(S.phase))) return;
    b.click();
  });
  $('hint').onclick = hint;
  $('auto').onclick = setAuto;
  $('voice').onclick = () => { if (!Voice.ready) return; Voice.on = prefs.voice = !Voice.on; local('prefs', prefs); drawVoice(); if (!Voice.on) { Voice.stop(); beat = -1; drawBeat(); } };
  $('who').onchange = e => { Voice.choose(prefs.who = e.target.value); local('prefs', prefs); drawVoice(); };
  $('speed').onchange = e => { prefs.speed = +e.target.value; local('prefs', prefs); Voice.speed(prefs.speed); };
  $('coach').onclick = e => {
    const a = e.target.closest('[data-act]')?.dataset.act, m = e.target.closest('.mk'), play = e.target.closest('.play'), more = e.target.closest('[data-more]');
    if (a === 'untry') return closeTry();
    const drill = e.target.closest('[data-drill]');
    if (drill) return start(S.id, 'drill', false, drill.dataset.drill);
    if (a === 'redrill') return start(S.id, 'drill', false, S.drill);
    if (more && !m) return openMore(+more.dataset.more);
    if (play) return openTry(+play.dataset.b, +play.dataset.p);
    if (m) {
      if (tryLine) return goTo(+m.dataset.b, +m.dataset.p);
      clearTimeout(timer); Voice.stop(); beat = -1; return isolate(marksOf(m));
    }
    const to = e.target.closest('[data-lesson]');
    if (to) return open(to.dataset.lesson);
    // A missed move: its position and an arrow for the move. Again: back to where the lesson is.
    const miss = e.target.closest('[data-miss]')?.dataset.miss;
    if (miss) {
      const c = $('coach'), top = c.scrollTop;
      clearTimeout(timer);
      Voice.stop();
      beat = -1;
      S.sel = -1;
      S.pre = [];
      S.peek = S.peek === +miss ? -1 : +miss;
      if (S.peek < 0 && S.phase === 'wait' && playing()) return theirs();
      draw();
      c.scrollTop = top;
      return $('coach').querySelector(`[data-miss="${miss}"]`).focus({ preventScroll: true });
    }
    if (a === 'say') { clearTimeout(timer); only = null; narrate(true, true); }
    if (a === 'next') next();
    if (a?.startsWith('on-')) goOn(a.slice(3));
    if (a === 'train') start(S.id, 'drill');
    if (a === 'learn') start(lessonOf(line()).id, 'learn', true);
    if (a?.startsWith('to-')) open(version(line(), a.slice(3)).id);
  };

  $('coach').onkeydown = e => { if (e.key === 'Enter' && e.target.matches('.mk, .lk')) e.target.click(); };

  // The menu button sits left of the title where the title bar shows, else above the board.
  const roomy = matchMedia('(min-width:641px) and (min-height:481px)');
  const placeMenu = () => (onHome() ? $('hometop') : !$('match').hidden ? $('mtop') : roomy.matches ? $('top') : $('bar')).prepend($('more'));
  // The way back to My journey ends the same bar.
  const placeBack = () => (roomy.matches ? $('top') : $('bar')).append($('home-back'));
  roomy.addEventListener('change', () => { placeMenu(); placeBack(); });
  placeMenu();
  placeBack();
  $('home-back').onclick = () => goHome();

  // ---------- screens ----------
  // The app opens on My journey, at its top, where the Next card is. A lesson takes the screen; going back, or the
  // browser's back button, returns to the journey and scrolls down to that lesson.
  function onHome() { return !$('home').hidden; }
  function inLesson() { return !$('trainer').hidden; }
  let glide = 0;
  function showStop(id) {
    clearTimeout(glide);
    glide = setTimeout(() => {
      const b = $('levels').querySelector(`[data-id="${id}"]`);
      if (!onHome() || !b) return;
      const stuck = $('hometop').offsetHeight + $('nextwrap').offsetHeight + b.closest('.level').querySelector('.lv').offsetHeight, r = b.getBoundingClientRect();
      // Into the middle of what the bars at the top leave free.
      scrollTo({ top: scrollY + r.top - stuck - Math.max(0, (innerHeight - stuck - r.height) / 2), behavior: calm.matches ? 'auto' : 'smooth' });
      b.classList.add('here');
    }, 250);
  }
  function showHome() {
    const from = inLesson() ? S.id : ''; // not when the app opens: it starts at the top
    clearTimeout(timer);
    stopFirst();
    Voice.stop();
    Board.close();
    $('home').hidden = false;
    $('trainer').hidden = true;
    $('tomap').hidden = true;
    placeMenu();
    drawMap();
    scrollTo(0, 0);
    if (from) showStop(from);
  }
  function showLesson() {
    if (inLesson()) return;
    const up = history.state?.board ? history.state.board.depth + 1 : 1; // the entries back to My journey
    Board.close();
    $('home').hidden = true;
    $('trainer').hidden = false;
    $('tomap').hidden = false;
    placeMenu();
    scrollTo(0, 0);
    if (!history.state?.lesson) history.pushState({ lesson: true, up }, '');
  }
  function goHome() {
    const up = history.state?.board?.depth || (history.state?.lesson ? history.state.up || 1 : 0);
    if (up) history.go(-up); else showHome();
  }
  addEventListener('popstate', e => {
    if (e.state?.board) Board.show(e.state.board);
    else if (!e.state?.lesson) { if (!onHome()) showHome(); }
    else if (fits(e.state.S)) restore(e.state);
    else if (!inLesson()) { showLesson(); show(); }
  });
  // Where the learner is goes into the address: the line, the mode and the move. The history entry also holds the
  // whole run, mistakes and hints included, so a reload goes on from the same place.
  function remember() {
    if (!inLesson()) return;
    const n = shown();
    try { history.replaceState({ lesson: true, up: history.state?.up, S: { ...S, sel: -1 }, around }, '', `?${new URLSearchParams({ line: S.id, mode: S.mode === 'drill' ? 'practice' : 'learn', ...(S.drill && { bonus: S.drill }), ...(n && { move: n }) })}`); } catch { /* the browser limits how often */ }
  }
  const fits = s => !!s?.phase && LINES.has(s.id) && s.at <= ((s.drill ? drillLine(s.id, s.drill) : LINES.get(s.id))?.steps.length ?? -1);
  function restore(was) {
    clearTimeout(timer);
    Object.assign(S, { drill: '' }, was.S);
    around = !!was.around;
    if (!Array.isArray(S.pre)) S.pre = [];
    showLesson();
    draw();
    if (S.phase === 'wait') reply(600);
    else if (selfTurn() || coming()) narrate();
    else if (S.pre.length) timer = setTimeout(playPre, 600);
  }
  // An address opened without its run, from a link or a bookmark. Practice starts at the first move, since a run
  // that skips moves would count as a clean one.
  function openAt(place) {
    const l = LINES.get(place.get('line')), at = Math.min(Math.max(0, parseInt(place.get('move'), 10) || 0), l.steps.length), bonus = place.get('bonus');
    start(l.id, place.get('mode') === 'practice' ? 'drill' : 'learn', false, bonus && drillLine(l.id, bonus) ? bonus : '');
    if (S.mode !== 'learn' || !at) return;
    Object.assign(S, { at, phase: owns(l, l.steps[at - 1]) ? 'why' : 'opp' });
    show();
  }
  // The top bar stays at the top, the Next card sticks below it and the level headings below that,
  // whatever their heights.
  const height = (el, v, on) => new ResizeObserver(([e]) => on.style.setProperty(v, `${e.borderBoxSize?.[0]?.blockSize ?? e.target.offsetHeight}px`)).observe(el);
  height($('hometop'), '--th', $('home'));
  height($('nextwrap'), '--nh', $('progress'));
  // A voice bar shown by the app around this page makes it shorter while it speaks. The board keeps
  // the size it had, and the text box gives up that room instead, so nothing jumps.
  let tallW = 0, tall = 0;
  new ResizeObserver(([e]) => {
    const { width: w, height: h } = e.contentRect;
    if (!w) return;
    if (Math.abs(w - tallW) > 1 || h > tall) { tallW = w; tall = h; $('trainer').style.setProperty('--tall', `${h}px`); }
  }).observe($('trainer'));
  // A line you have trained once without a mistake opens straight into training; any other starts with its reasons.
  const open = id => start(id, prog.get(id)?.won ? 'drill' : 'learn');
  $('again').onclick = () => start(S.id, S.mode, false, S.drill);
  // Turning the board plays the same opening from the other side: the same line where there is one,
  // else the one that shares the most moves. Turning it back returns to the line you came from.
  let turned = null;
  const counterpart = l => {
    if (turned?.to === l.id && LINES.has(turned.from)) return LINES.get(turned.from);
    const shared = x => { let k = 0; while (l.steps[k] && l.steps[k].path === x.steps[k]?.path) k++; return k; };
    return version(l, other(l.side)) || [...LINES.values()].filter(x => x.group === l.group && x.side === other(l.side)).sort((a, b) => shared(b) - shared(a))[0];
  };
  $('flip').onclick = () => {
    if (both(line())) { around = !around; return draw(); }
    const l = line(), to = counterpart(l);
    if (!to) return;
    turned = { from: l.id, to: to.id };
    open(to.id);
  };
  $('review').onclick = () => follow(advice());
  $('next').onclick = e => { const b = e.target.closest('[data-go]'); if (b) b.dataset.go === 'lucky' ? feelLucky() : follow(advice()); };
  // The side menu. The lesson pauses while it is open and goes on where it was when it closes.
  const side = $('side');
  let away = false;
  $('more').onclick = () => { if (tryLine) closeTry(); clearTimeout(timer); Voice.stop(); beat = -1; drawBeat(); side.showModal(); };
  $('signout').onclick = signOut;
  $('gsignin').onclick = goSignIn;
  const outside = (e, d) => { const b = d.getBoundingClientRect(); return e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom; };
  const resume = () => { if (away || !inLesson()) return void (away = false); if (live() && S.phase === 'wait') reply(500); else if (S.pre.length) timer = setTimeout(playPre, 500); else narrate(); };
  side.onclick = e => { if (e.target.closest('[data-close]') || outside(e, side)) side.close(); };
  side.addEventListener('close', resume);
  // The opening list and the instructions open from the menu, over the board.
  const browse = $('browse'), guide = $('guide');
  const fromMenu = d => { away = true; side.close(); d.showModal(); d.scrollTop = 0; };
  $('tobrowse').onclick = () => { $('find').value = ''; drawList(); fromMenu(browse); };
  $('toguide').onclick = () => fromMenu(guide);
  for (const d of [browse, guide]) {
    d.addEventListener('click', e => { if (e.target.closest('[data-close]') || outside(e, d)) d.close(); });
    d.addEventListener('close', resume);
  }
  $('tomap').onclick = () => { away = true; side.close(); goHome(); };
  $('toboard').onclick = () => { away = true; side.close(); Board.open(); };
  $('levels').onclick = e => { const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id); };
  addEventListener('resize', () => { if (onHome() && wide() !== cols) drawMap(); });
  $('moves').onclick = e => { const b = e.target.closest('[data-ply]'); if (b) look(+b.dataset.ply); };
  $('find').oninput = drawList;
  $('list').onclick = e => {
    const row = e.target.closest('[data-id]');
    if (!row) return;
    away = true;
    browse.close();
    open(row.dataset.id);
  };

  // ---------- start ----------
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ S: { ...S, sel: -1 }, form: ['find'].map(i => $(i).value) }));
  const boot = was => {
    build();
    learnt();
    Voice.on = prefs.voice;
    Voice.choose(prefs.who || '');
    Voice.speed(prefs.speed);
    Voice.onChange(drawVoice);
    if (was?.form) ['find'].forEach((i, k) => { $(i).value = was.form[k] ?? ''; });
    const from = [was, history.state].find(x => fits(x?.S)), place = new URLSearchParams(location.search);
    if (from) restore(from);
    else {
      // The entry under a lesson is always My journey, so Back leads there.
      if (history.state?.lesson || place.has('line')) history.replaceState(null, '', location.pathname);
      suggest();
      if (LINES.has(place.get('line'))) openAt(place);
    }
    draw();
    drawList();
    drawTop();
    drawVoice();
    // My journey always opens at its top; the browser must not put an old scroll position back.
    history.scrollRestoration = 'manual';
    if (onHome()) showHome();
    // A game on the Mobile Chess Board is taken up again, once the rest of this script has run.
    queueMicrotask(() => Board.restore(history.state, place));
  };
  hot?.ready ? hot.ready(boot) : boot(hot?.data);

  // ---------- installing ----------
  // As a website it can live on the home screen and work offline. Not inside Claude, which shows it in a frame.
  const framed = window.top !== window;
  if ('serviceWorker' in navigator && window.isSecureContext && !framed) navigator.serviceWorker.register('sw.js').catch(() => {});
  const ua = navigator.userAgent, apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1 && !/Android/.test(ua));
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let offer = null;
  function drawInstall() {
    $('install').hidden = framed || installed() || (!offer && !apple);
    $('installbtn').hidden = !offer;
    $('installtip').textContent = offer ? 'It then opens from your home screen, full screen, and works offline.' : 'To install it, tap Share, then Add to Home Screen. It then opens full screen and works offline.';
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; drawInstall(); setTimeout(offerOnce, 1500); });
  addEventListener('appinstalled', () => { offer = null; drawInstall(); });
  const install = async () => {
    if (!offer) return;
    offer.prompt();
    await offer.userChoice.catch(() => {});
    offer = null;
    drawInstall();
  };
  $('installbtn').onclick = install;
  drawInstall();
  // The first time installing is possible, a sheet from the bottom offers it. Only once.
  const sheet = $('offer');
  function offerOnce() {
    if (local('offered') || framed || installed() || (!offer && !apple)) return;
    if (document.querySelector('dialog[open]') || Board.playing()) return void setTimeout(offerOnce, 5000);
    local('offered', true);
    $('offer-text').textContent = offer ? 'It opens from your home screen, full screen, and works offline.' : 'Tap Share, then Add to Home Screen. It then opens full screen and works offline.';
    $('offer-yes').textContent = offer ? 'Install' : 'Got it';
    $('offer-no').hidden = !offer;
    sheet.showModal();
  }
  $('offer-yes').onclick = () => { sheet.close(); install(); };
  $('offer-no').onclick = () => sheet.close();
  sheet.onclick = e => { if (outside(e, sheet)) sheet.close(); };
  if (apple) setTimeout(offerOnce, 2500);

  // ---------- screen always on ----------
  // Only while a board is showing, not on My journey, and always during a game on the Mobile Chess Board. The
  // browser lets go of the lock whenever the page is hidden, so it is asked again when the page comes back.
  let lock = null, asking = false;
  const canLock = 'wakeLock' in navigator;
  const wanted = () => document.visibilityState === 'visible' && (Board.playing() || (!!prefs.awake && (inLesson() || Board.reviewing())));
  async function keepOn(asked) {
    if (!wanted()) { lock?.release().catch(() => {}); lock = null; return drawAwake(); }
    if (!canLock || lock || asking) return drawAwake();
    asking = true;
    try {
      const got = await navigator.wakeLock.request('screen');
      // The board may be gone by the time the browser answers.
      if (!wanted()) got.release().catch(() => {});
      else {
        lock = got;
        got.addEventListener('release', () => { if (lock === got) { lock = null; drawAwake(); } });
      }
      drawAwake();
    } catch { drawAwake(asked ? 'This browser did not allow it.' : ''); }
    asking = false;
  }
  function drawAwake(problem) {
    $('awake').disabled = !canLock;
    $('awake').setAttribute('aria-checked', canLock && !!prefs.awake);
    $('awakenote').textContent = !canLock ? 'This browser cannot do it' : problem || 'While a board is showing';
  }
  $('awake').onclick = () => {
    prefs.awake = !prefs.awake;
    local('prefs', prefs);
    keepOn(true);
  };
  document.addEventListener('visibilitychange', () => keepOn());
  new MutationObserver(() => keepOn()).observe($('home'), { attributeFilter: ['hidden'] });
  addEventListener('pointerdown', () => { if (!lock && wanted()) keepOn(); }, true);
  keepOn();
  drawAccount();
  if (arrived?.token) signIn(arrived.token, arrived.nonce);
  else { if (arrived) drawAccount('Signing in did not finish. Try again.'); sync(); }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(); });
  addEventListener('online', () => sync());
  Voice.connect($('slot')).catch(() => {});
  // The natural voice was taken out. Frees the space its download took on devices that had it.
  navigator.storage?.getDirectory?.().then(d => d.removeEntry('voice', { recursive: true })).catch(() => {});

  // ---------- two players ----------
  // The Mobile Chess Board (board.js) keeps its series and games with the lesson records, so they sync the same way.
  Board.init({
    records: prog, esc, badge,
    put: (id, value, quiet) => put('match', id, value, quiet),
    home: () => goHome(),
    keepOn: () => keepOn(),
    placed: () => placeMenu(),
    // The other screens give way, and a lesson stops where it is.
    leave: () => {
      if (inLesson()) { clearTimeout(timer); stopFirst(); tryLine = null; Voice.stop(); beat = -1; }
      $('home').hidden = $('trainer').hidden = true;
      $('tomap').hidden = false;
    },
  });
}
