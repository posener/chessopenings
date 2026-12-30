// Checks the rules engine against known move counts, every line for legal moves and missing reasons,
// every arrow in the lessons against the position it is drawn on, and the rules of a match between two
// people. Run: node check.js
require('./rules.js'); require('./openings.js'); require('./lessons.js'); require('./course.js'); require('./match.js');
const R = Rules, L = Lessons, perft = (s, d) => d ? R.legal(s).reduce((n, m) => n + (d > 1 ? perft(R.make(s, m), d - 1) : 1), 0) : 1;
for (const [f, d, want] of [
  [undefined, 4, 197281],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 4, 43238],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 3, 9467],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379],
]) { const got = perft(R.load(f), d); if (got !== want) console.log('ENGINE', got, want); }

let bad = 0, moves = 0, marks = 0; const notes = new Map(), all = [], keys = new Set();
const say = (...t) => { bad++; console.log(...t); };
let named = 0;
// Whatever a sentence says one piece does to another is drawn with it. These words make such a claim, and these are
// the kinds of arrow that show it.
const CLAIMS = [
  [/\b(protect(s|ed|ing|ion|or|ors)?|defend(s|ed|ing|er|ers)?|guard(s|ed|ing)?|cover(s|ed|ing)?|control(s|led|ling)?|support(s|ed|ing)?|watch(es|ed|ing)?|back(s|ed|ing)? (it |them )?up|keeps? an eye|takes? back|taking back|taken back|recaptures?|hold(s|ing)?|held)\b/i, ['guard', 'move']],
  [/\b(attack(s|ed|ing|er|ers)?|hit(s|ting)?|threat(s|en|ens|ened|ening)?|aim(s|ed|ing)?|point(s|ed|ing)?( \w+){0,3} at|look(s|ed|ing)?( \w+)? (at|down|along|toward)|eye(s|d|ing)?|pressure|press(es|ed|ing)?|targets?|bears? (down )?on|chas(e|es|ed|ing)|kick(s|ed)?|fork(s|ed|ing)?|strik(e|es|ing)|struck|hunt(s|ed|ing)?)\b/i, ['attack', 'xray', 'move']],
  [/\b(pin(s|ned|ning)?|skewer(s|ed)?)\b/i, ['xray', 'move']],
];
// What is not there has no arrow, so a marked square is enough.
const ABSENT = /\b(no|not|nothing|never|neither|cannot|without|unprotected|loses?)\b/i;
const undrawn = parts => {
  const words = parts.filter(p => !p.line).map(p => p.text).join(''), all = parts.flatMap(p => p.marks || []), out = [];
  // A numbered move ("3...h6", "5.d4") is notation, not a square the text points at.
  for (const sq of words.replace(/\d+\.(\.\.)?\S+/g, '').match(/\b[a-h][1-8]\b(?!-)/g) || []) if (!all.some(m => m.path.includes(R.index(sq)))) out.push(`${sq} is not marked`);
  if (/\?\s*$/.test(L.plain(parts))) return out; // a question claims nothing
  for (const [claim, kinds] of CLAIMS) {
    const found = claim.exec(words);
    if (found && !all.some(m => kinds.includes(m.kind)) && !(ABSENT.test(words) && all.length)) out.push(`"${found[0]}" has no arrow`);
  }
  return out;
};
// An arrow may also start where a move in its sentence ends, to show what the piece will do from there:
// "8.d4 <attacks the bishop:d4!c5>", or "<the knight comes to f6 and hits e4:g8-f6,f6!e4>".
const ahead = (m, parts, s) => parts.some(p => (p.line
  ? p.marks[0].path[1] === m.path[0] && !L.wrong(m, L.along(p.base, p.line).at(-1).board)
  : (p.marks || []).some(k => {
    if (k.kind !== 'move' || k.path.at(-1) !== m.path[0]) return false;
    const board = s.board.slice();
    board[k.path.at(-1)] = board[k.path[0]];
    board[k.path[0]] = null;
    return !L.wrong(m, board);
  })));
const test = (id, where, text, s, deeper) => {
  for (const raw of text.match(/<[^>]*>/g) || []) if (!/^<[^<>:]+:[^<>]+>$/.test(raw)) say('MARKUP', id, where, raw);
  const read = L.read(text), errs = [], got = L.lines(read, s, errs);
  if (read.some(x => L.plain(x).includes('<'))) say('MARKUP', id, where, text);
  for (const e of errs) say('LINE', id, where, e);
  // A pawn move right after another move needs its number, or it reads as the name of a square.
  const bare = /\d\.(\.\.)?(O-O(-O)?|[KQRBN]?[a-h]?x?[a-h][1-8])[+#]? [a-h][1-8]\b(?!-)/.exec(read.map(L.plain).join(' '));
  if (bare) say('LINE', id, where, 'number the pawn move:', bare[0]);
  // In a bonus line, words after a named move are drawn on the position that move leads to.
  for (const [i, x] of (deeper ? L.later(got, s) : read).entries()) for (const p of x) for (const m of (!p.line && p.marks) || []) {
    marks++;
    const w = L.wrong(m, p.then ? L.along(s, p.then).at(-1).board : s.board);
    if (w && !ahead(m, got[i], p.then ? L.along(s, p.then).at(-1) : s)) say('MARK', id, where, m.text, w);
  }
  for (const parts of got) for (const why of undrawn(parts)) say('DRAW', id, where, why, '|', L.plain(parts));
  named += got.flat().filter(p => p.line).length;
  if (process.argv.includes('--lines')) for (const p of got.flat()) if (p.line) console.log(id, where, '|', p.text, '=', p.line.map(x => (x ? x.san : '-')).join(' '));
  return got;
};
// A bonus line's practice moves must be legal from where it leaves the game, numbered as in the game, and have moves
// for each side that practices it. One written with what else is played is for the side that replies.
const practice = (id, prev, x, from) => {
  if (!x.moves) return say('bonus without moves to practice', id, prev.san);
  let t = from;
  const moved = new Set();
  for (const w of x.moves.split(' ')) {
    const [, n, dots, san] = /^(?:(\d+)(\.\.\.|\.))?(.+)$/.exec(w);
    if (n && (+n !== t.full || (dots === '...') !== (t.turn === 'b'))) say('practice moves numbered wrong', id, prev.san, w);
    const m = R.find(t, san);
    if (!m || R.san(t, m) !== san) return say('practice move not legal', id, prev.san, w);
    moved.add(t.turn);
    t = R.make(t, m);
  }
  if ([...x.sides].some(c => !moved.has(c))) say('no move to practice for a side', id, prev.san, x.moves);
  if (x.theirs && x.sides !== (prev.s.turn === 'w' ? 'b' : 'w')) say('only the side replying can practice this', id, prev.san, x.sides);
};
let lines = 0;
for (const o of OPENINGS) for (const l of o.lines) {
  const id = l.key.w || l.key.b; lines++;
  for (const c of 'wb') if (l.key[c]) { if (keys.has(l.key[c])) say('duplicate key', l.key[c]); keys.add(l.key[c]); if (!l.plan[c]) say('no plan', id, c); }
  let s = R.load(), prev = null, pictured = null, ply = 0; // pictured: the position of its first page
  // The app's reader takes ; as the start of a comment and [ ] as a tag, so notes must not use them.
  // Only the moves to practice a bonus line with stand in [ ], before the colon of its title.
  const text = l.moves.replace(/(\+\+[^:{}|\[]*)\[(?:w|b|wb) [^\];]*\]:/g, '$1:');
  if (/[;\[\]]/.test(text)) say('no ; [ or ] in notes', id, (text.match(/.{0,40}[;\[\]].{0,20}/) || [''])[0]);
  for (const t of l.moves.match(/\{[^}]*\}|[^\s{}]+/g)) {
    if (t[0] === '{') {
      if (notes.has(prev.k)) say('two notes', id, prev.san, 'and', notes.get(prev.k));
      notes.set(prev.k, id);
      const n = L.split(t.slice(1, -1));
      if (!n.ask) say('no problem text', id, prev.san);
      // The position after may be left out, where there is nothing to say that the board does not show.
      if (!n.why) say('no reason given', id, prev.san);
      const asked = test(id, prev.san + ' before', n.ask || '', prev.s);
      test(id, prev.san + ' why', n.why, s);
      test(id, prev.san + ' after', n.after || '', s);
      if (n.also) test(id, prev.san + ' also', n.also, prev.s);
      for (const x of n.more || []) {
        if (!x.title || !x.text) say('bonus without a title or a text', id, prev.san);
        test(id, prev.san + ' bonus title', x.title, x.theirs ? prev.s : s);
        test(id, prev.san + ' bonus', x.text, x.theirs ? prev.s : s, true);
        practice(id, prev, x, x.theirs ? prev.s : s);
      }
      // The problem text is a hint in practice: it must not give the move away.
      const named = prev.san.replace(/[+#x]/g, ''), said = L.read(n.ask || '').map(L.plain).join(' ');
      if (new RegExp('\\b' + named + '\\b').test(said) || (/^O-O/.test(prev.san) && /castl/i.test(said))) say('problem names the move', id, prev.san, '|', n.ask);
      const shown = asked.flat().flatMap(p => p.marks || []).find(k => (k.kind === 'move' || k.kind === 'other') && k.path[0] === prev.m.from && k.path.at(-1) === prev.m.to);
      if (shown) say('problem draws the move', id, prev.san, '|', n.ask);
      continue;
    }
    const m = R.find(s, t);
    if (!m) { say('ILLEGAL', id, t, R.fen(s)); break; }
    const san = R.san(s, m); if (san !== t) say('notation', id, t, san);
    prev = { k: R.fen(s).split(' ').slice(0, 2).join(' ') + san, san, s, m }; moves++;
    all.push([id, prev.k, san]); s = R.make(s, m);
    if (`${Math.ceil(++ply / 2)}${ply % 2 ? '.' : '...'}${san}` === l.idea?.at) pictured = s;
  }
  for (const c of 'wb') if (l.plan[c]) test(id, 'plan ' + c, l.plan[c], s);
  // The first page of a lesson: a text for each side, drawn on the position after the move it names.
  if (!pictured) say('first page without a move of the line', id, l.idea?.at);
  else for (const c of 'wb') {
    if (!l.key[c] !== !l.idea[c]) say(l.key[c] ? 'no first-page text' : 'first-page text for a side that is not offered', id, c);
    if (l.idea[c]) test(id, 'first page ' + c, l.idea[c], pictured);
  }
}
for (const [id, k, san] of all) if (!notes.has(k)) say('no reason', id, san);

// Every lesson stands on the map once, and every name belongs to a real line.
const spots = Course.LEVELS.flatMap(v => [...v.steps, ...(v.bonus || [])]), placed = spots.map(x => x[0]);
const sideOf = new Map(OPENINGS.flatMap(o => o.lines.flatMap(l => [...'wb'].filter(c => l.key[c]).map(c => [l.key[c], c]))));
for (const o of OPENINGS) for (const { key } of o.lines) {
  const both = Course.bothKey(key);
  if (!both) continue;
  sideOf.set(both, 'wb');
  if (placed.indexOf(both) < Math.max(placed.indexOf(key.w), placed.indexOf(key.b))) say('both sides before one of its colours', both);
}
for (const k of placed) if (!sideOf.has(k)) say('map has an unknown lesson', k);
for (const v of Course.LEVELS) {
  for (const [k] of v.steps) if (sideOf.get(k) === 'wb') say('practice of both sides belongs in a bonus', k);
  for (const [k] of v.bonus || []) if (sideOf.get(k) !== 'wb') say('only practice of both sides is a bonus', k);
}
for (const k of sideOf.keys()) { const n = placed.filter(x => x === k).length; if (n !== 1) say('on the map', n, 'times', k); }
const paths = OPENINGS.flatMap(o => o.lines.map(l => l.moves.replace(/\{[^}]*\}/g, ' ').trim().split(/\s+/).join(' ')));
// A well-known opening is played by the line said to teach it.
const pathOf = new Map(OPENINGS.flatMap(o => o.lines).flatMap((l, i) => Object.values(l.key).map(k => [k, paths[i]])));
for (const [moves, , key] of Course.KNOWN) if (!`${pathOf.get(key)} `.startsWith(moves + ' ')) say('known opening is not in its lesson', key, moves);
for (const n in Course.NAMES) if (!paths.some(p => (p + ' ').startsWith(n + ' '))) say('name without a line', n);
for (const p of paths) if (!Object.keys(Course.NAMES).some(n => (p + ' ').startsWith(n + ' '))) say('line without a name', p);

// In training, a wrong move that another line plays names both variations, without giving the move away.
const roads = OPENINGS.flatMap(o => o.lines.flatMap(l => [...'wb'].filter(c => l.key[c]).map(c => ({ id: l.key[c], c, p: l.moves.replace(/\{[^}]*\}/g, ' ').trim().split(/\s+/) }))));
const label = new Map(spots.map(x => [x[0], x[1]])), used = new Set(), turns = new Set();
for (const l of roads) for (let i = l.c === 'w' ? 0 : 1; i < l.p.length; i += 2) {
  const pre = l.p.slice(0, i).join(' ');
  for (const x of roads) if (x.p.slice(0, i).join(' ') === pre && x.p[i] && x.p[i] !== l.p[i]) {
    const t = Course.turn(l.id, l.p, i, x.p[i]), path = [...l.p.slice(0, i), x.p[i]].join(' ');
    used.add(path); if (Course.AIMS[l.id]?.from <= i) used.add(l.id);
    if (!t) { if (x.c === l.c) say('no variation names', l.id, path); continue; }
    turns.add(`${l.id} | ${path} | ${t.played} -> ${t.needed}`);
    if (t.needed.includes(l.p[i]) && !label.get(l.id).includes(l.p[i])) say('variation name gives the move away', l.id, path, '|', t.needed);
  }
}
for (const k of [...Object.keys(Course.TURNS), ...Object.keys(Course.AIMS)]) if (!used.has(k)) say('unused variation name', k);
if (process.argv.includes('--turns')) console.log([...turns].join('\n'));
// A match between two people: how a game ends, the colours, the score and the clocks.
const M = Match, is = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) say('MATCH', what, JSON.stringify(got), 'not', JSON.stringify(want)); };
const after = text => M.outcome(M.replay(text).states), at = fen => M.outcome([R.load(fen)]), drawn = how => ({ result: M.DRAW, how });
is('checkmate', after('f3 e5 g4 Qh4#'), { result: '0-1', how: 'mate' });
is('a game going on', after('e4 e5'), null);
is('a position twice', after('Nf3 Nf6 Ng1 Ng8'), null);
is('a position three times', after('Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1 Ng8'), drawn('repetition'));
is('stalemate', at('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'), drawn('stalemate'));
is('fifty moves', at('7k/8/6K1/8/8/8/8/R7 b - - 100 80'), drawn('fifty'));
is('bare kings', at('7k/8/6K1/8/8/8/8/8 b - - 0 1'), drawn('material'));
is('one knight', at('7k/8/6K1/8/8/8/8/N7 b - - 0 1'), drawn('material'));
is('bishops on one colour', at('7k/8/6K1/8/8/8/1b6/B7 b - - 0 1'), drawn('material'));
is('bishops on two colours', at('7k/8/6K1/8/8/8/b7/B7 b - - 0 1'), null);
is('a pawn is left', at('7k/8/6K1/8/8/8/P7/8 b - - 0 1'), null);
const fallen = (fen, c) => M.flag(R.load(fen), c).result;
is('time out', fallen('7k/8/6K1/8/8/8/P7/8 w - - 0 1', 'b'), '1-0');
is('time out against a lone king', fallen('7k/8/6K1/8/8/8/P7/8 w - - 0 1', 'w'), M.DRAW);
is('time out against a lone knight', fallen('7k/8/6K1/8/8/8/8/N7 w - - 0 1', 'b'), M.DRAW);
is('colours change', [[], [{ white: 1 }], [{ white: 1 }, { white: 0 }]].map(p => M.nextWhite(1, p)), [1, 0, 1]);
is('colours after a game was deleted', M.nextWhite(0, [{ white: 0 }, { white: 0 }]), 1);
is('score', M.score([{ white: 0, result: '1-0' }, { white: 1, result: '1-0' }, { white: 0, result: M.DRAW }, { white: 1, result: '' }]), [1.5, 1.5]);
is('points', [0, 0.5, 2, 2.5].map(M.points), ['0', '½', '2', '2½']);
is('clocks', [3600000, 600000, 60001, 20000, 19900, 1, 0, -5].map(M.clock), ['1:00:00', '10:00', '1:01', '0:20', '19.9', '0.1', '0.0', '0.0']);
is('Lichess', M.lichess('e4 e5 Qh5+', 'b'), 'https://lichess.org/analysis/pgn/e4_e5_Qh5?color=black#3');
// A game is kept as its moves: random games, with castling, en passant and promotions, play over the same, and
// fit in one record of the sync server.
let seed = 1; const rand = n => (seed = (seed * 48271) % 2147483647) % n, rare = new Set();
for (let g = 0; g < 40; g++) {
  let s = R.load(); const states = [s], sans = [];
  while (!M.outcome(states) && sans.length < 300) {
    const all = R.legal(s), odd = all.filter(m => m.castle || m.ep || m.promo), m = odd.length && rand(2) ? odd[rand(odd.length)] : all[rand(all.length)];
    for (const k of ['castle', 'ep', 'promo']) if (m[k]) rare.add(k);
    sans.push(R.san(s, m, all)); s = R.make(s, m); states.push(s);
  }
  const over = M.replay(sans.join(' '));
  is('a game played over', [over.played.length, R.fen(over.states.at(-1))], [sans.length, R.fen(s)]);
  if (sans.join(' ').length > 3500) say('MATCH', 'a game too long to keep', sans.length);
}
is('moves the random games tried', [...rare].sort(), ['castle', 'ep', 'promo']);
console.log({ lines, turns: turns.size, lessons: placed.length, moves, reasons: notes.size, marks, named, bad });
