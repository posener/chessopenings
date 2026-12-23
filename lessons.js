// Turns lesson text into words and drawings, and checks that each drawing is true of the position.
globalThis.Lessons = (() => {
  const R = Rules, LINK = /<([^<>:]+):((?:[^<>,]+,)*[^<>,]+)>/g;
  const MARK = /^(?:([a-h][1-8])([!+^])([a-h][1-8])|([@!])([a-h][1-8])|([a-h][1-8](?:[-~][a-h][1-8])+))$/;

  // 'f3!e5' -> {kind:'attack', path:[from, to]}. Kinds: attack, guard, xray, move, spot, weak.
  function mark(text) {
    const g = MARK.exec(text.trim());
    if (!g) return null;
    if (g[1]) return { kind: { '!': 'attack', '+': 'guard', '^': 'xray' }[g[2]], path: [R.index(g[1]), R.index(g[3])], text };
    if (g[4]) return { kind: g[4] === '@' ? 'spot' : 'weak', path: [R.index(g[5])], text };
    return { kind: 'move', path: g[6].split(/[-~]/).map(R.index), blocked: g[6].includes('~'), text };
  }

  // Text -> sentences, each a list of {text, marks?}.
  function read(text) {
    const parts = [];
    let at = 0;
    for (const m of text.matchAll(LINK)) {
      const marks = m[2].split(',').map(mark);
      if (marks.includes(null)) continue;
      if (m.index > at) parts.push({ text: text.slice(at, m.index) });
      parts.push({ text: m[1], marks });
      at = m.index + m[0].length;
    }
    if (at < text.length) parts.push({ text: text.slice(at) });
    const out = [[]];
    for (const p of parts) {
      if (p.marks) { out.at(-1).push(p); continue; }
      p.text.split(/(?<=[.?!])\s+/).forEach((t, i) => { if (i) out.push([]); if (t) out.at(-1).push({ text: t }); });
    }
    return out.filter(s => s.some(p => p.text.trim()));
  }

  const [FILE, RANK] = [i => i % 8, i => i >> 3];
  const between = (a, b) => {
    const dx = FILE(b) - FILE(a), dy = RANK(b) - RANK(a), n = Math.max(Math.abs(dx), Math.abs(dy)), out = [];
    for (let k = 1; k < n; k++) out.push(a + (dy / n) * k * 8 + (dx / n) * k);
    return out;
  };
  // Could this piece go from a to b on an empty board? Pawns differ for taking and walking.
  function reaches(p, a, b, taking) {
    const dx = FILE(b) - FILE(a), dy = RANK(b) - RANK(a), x = Math.abs(dx), y = Math.abs(dy);
    switch (p.toLowerCase()) {
      case 'n': return x * y === 2;
      case 'b': return x === y && x > 0;
      case 'r': return (x === 0) !== (y === 0);
      case 'q': return (x === y || x === 0 || y === 0) && x + y > 0;
      case 'k': return Math.max(x, y) === 1 || (y === 0 && x === 2 && FILE(a) === 4 && RANK(a) % 7 === 0); // a step, or castling
      default: {
        const up = p === 'P' ? -1 : 1;
        if (taking) return x === 1 && dy === up;
        return x === 0 && (dy === up || (dy === 2 * up && RANK(a) === (p === 'P' ? 6 : 1)));
      }
    }
  }
  // Null when the mark is true of this board, else what is wrong with it.
  function wrong(m, board) {
    const [a, b] = m.path, p = board[a];
    if (m.kind === 'spot') return null;
    if (m.kind === 'weak') return null;
    if (!p) return 'no piece there';
    const enemy = board[b] && R.colour(board[b]) !== R.colour(p), slides = 'brq'.includes(p.toLowerCase());
    const castle = p.toLowerCase() === 'k' && Math.abs(FILE(b) - FILE(a)) === 2;
    const blocks = slides || castle || p.toLowerCase() === 'p' ? between(a, b).filter(i => board[i]).length : 0;
    if (m.kind === 'move') {
      for (let k = 1; k < m.path.length; k++) {
        const taking = k === 1 && enemy;
        if (!reaches(p, m.path[k - 1], m.path[k], taking) && !(m.blocked && reaches(p, m.path[k - 1], m.path[k], !taking))) return 'piece does not move like that';
      }
      if (m.blocked) return blocks || board[b] || p.toLowerCase() === 'p' ? null : 'not blocked, use -';
      if (blocks) return 'blocked';
      if (board[b] && !enemy) return 'own piece there';
      return null;
    }
    if (!reaches(p, a, b, true)) return 'does not reach';
    if (m.kind === 'xray') return blocks === 1 && enemy ? null : `${blocks} in between, ${enemy ? 'enemy' : 'no enemy'} at the end`;
    if (blocks) return 'blocked';
    if (m.kind === 'attack') return enemy ? null : 'nothing to attack';
    return enemy ? 'that is an attack' : null;
  }

  // Splits '{problem | reason}'.
  const split = note => { const [a, b] = note.split(/\s*\|\s*/); return b === undefined ? { why: a.trim() } : { ask: a.trim(), why: b.trim() }; };

  // Names for moves and text that a voice can say.
  const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  function words(m, san) {
    const end = san.endsWith('#') ? ', checkmate' : san.endsWith('+') ? ', check' : '';
    if (m.castle) return (m.castle === 'K' ? 'Castle short' : 'Castle long') + end;
    const who = NAMES[m.piece], twin = m.piece !== 'p' && san.replace(/[+#x=]/g, '').length > 3;
    return `${who[0].toUpperCase()}${who.slice(1)}${twin ? ' from ' + R.name(m.from) : ''} ${m.take ? 'takes' : 'to'} ${R.name(m.to)}${m.promo ? ' and becomes a ' + NAMES[m.promo] : ''}${end}`;
  }
  const spoken = t => t.replace(/([a-h][1-8]|O-O(-O)?)[+#]/g, '$1').replace(/\b\d+\.(\.\.)?(?=[a-hNBRQKO])/g, '').replace(/\bO-O-O\b/g, 'castles long').replace(/\bO-O\b/g, 'castles short')
    .replace(/\b([a-h])x([a-h])([1-8])\b/g, (_, p, f, r) => `${p.toUpperCase()} takes ${f.toUpperCase()}${r}`)
    .replace(/\b([NBRQK])[a-h]?(x?)([a-h])([1-8])\b/g, (_, p, x, f, r) => `${NAMES[p.toLowerCase()]} ${x ? 'takes ' : ''}${f.toUpperCase()}${r}`)
    .replace(/\b([a-h])([1-8])\b/g, (_, f, r) => f.toUpperCase() + r).replace(/\b([a-h])-(pawn|file)/g, (_, f, w) => `${f.toUpperCase()} ${w}`).replace(/’/g, "'");
  const plain = sentence => sentence.map(p => p.text).join('');

  return { read, wrong, split, words, spoken, plain, NAMES };
})();
