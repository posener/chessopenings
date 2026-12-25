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
  // ---------- moves named in the text ----------
  // Every move named in a lesson can be shown on the board. A move with its number ("8...Nxd4", "9.Nxd4") is placed by
  // that number, counting from the position the text is about. A piece move, a capture or castling right after another
  // move ("9.Nxd4 Qxd4") follows it. Pawn walks need their number there, or they would read as squares.
  const SAN = '(?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|(?:[a-h]x)?[a-h][1-8](?:=[QRBN])?)[+#]?';
  const NUMBERED = new RegExp('(?<![\\w.])(\\d+)(\\.\\.\\.|\\.)(' + SAN + ')(?![\\w=])');
  const FOLLOWS = /^(\s*)((?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8](?:=[QRBN])?)[+#]?)(?![\w=])/;
  // The turn passed, to show a move that is only threatened.
  const pass = s => ({ ...s, turn: s.turn === 'w' ? 'b' : 'w', ep: -1, full: s.full + (s.turn === 'b' ? 1 : 0) });
  // The positions along a line of moves from `base`. A null move is the other side passing.
  const along = (base, moves) => moves.reduce((all, x) => [...all, x ? R.make(all.at(-1), x.m) : pass(all.at(-1))], [base]);
  // Sentences from read() -> the same, each named move a part of its own: {text, line: [{m, san} | null], base, marks}.
  function lines(sentences, base, errors = []) {
    const black = base.turn === 'b' ? 1 : 0;
    let cur = [], after = false, spaced = false; // the line being told, and whether a move without a number may follow
    const take = (san, ply) => {
      if (ply < 0) return null; // a move already played
      if (ply > cur.length + 1) return void errors.push(`${san}: a move is missing before it`);
      const seq = cur.slice(0, ply);
      if (seq.length < ply) seq.push(null); // only threatened: the other side's move is passed over
      // The check or mate sign may be left out: "4.Qxf7, checkmate".
      const after = from => {
        const s = along(base, from).at(-1), m = R.find(s, san), full = m && R.san(s, m);
        return full && (full === san || full.replace(/[+#]$/, '') === san) ? [...from, { m, san: full }] : null;
      };
      // Else as if the move named just before had not been made: "no need for 5.cxd4 yet, as 5...dxc3 loses a knight".
      const got = after(seq) || (ply && seq.at(-1) ? after([...seq.slice(0, -1), null]) : null);
      if (!got) return void errors.push(`${san}: not a move here`);
      return (cur = got);
    };
    return sentences.map(parts => parts.flatMap(p => {
      const out = [];
      let t = p.text;
      const plain = x => {
        if (!x) return;
        out.push({ ...p, text: x });
        if (/\S/.test(x)) after = false; else spaced = true;
      };
      while (t) {
        const f = after && FOLLOWS.exec(t), follows = f && (f[1] || spaced), n = follows ? null : NUMBERED.exec(t);
        if (!follows && !n) { plain(t); break; }
        const at = follows ? f[1].length : n.index, end = follows ? f[0].length : n.index + n[0].length;
        const ply = follows ? cur.length : (n[1] - base.full) * 2 + (n[2] === '...' ? 1 : 0) - black;
        plain(t.slice(0, at));
        const seq = take(follows ? f[2] : n[3], ply), text = t.slice(at, end);
        if (seq) {
          // n and by: the move's number in the game and its colour, shown on its arrow.
          const half = seq.length - 1 + black, m = seq.at(-1).m;
          out.push({ text, line: seq, base, marks: [{ kind: 'move', path: [m.from, m.to], n: base.full + (half >> 1), by: half % 2 ? 'b' : 'w' }] });
          after = true;
          spaced = false;
        } else plain(text);
        t = t.slice(end);
      }
      return out;
    }));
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

  // Splits '{problem | why the move was played | the position after it}', with '| what else is played here' if wanted.
  // '++ Title [sides moves]: text' at the end of a part is a bonus: a deeper line, offered by its title and shown when
  // asked for. The brackets say who can practice it, w, b or wb, and with which moves from where it leaves the game.
  const split = note => {
    const more = [];
    const [a, b, c, d] = note.split(/\s*\|\s*/).map((part, i) => {
      const [main, ...deeper] = part.split('++');
      for (const x of deeper) {
        const [head, ...text] = x.split(':'), drill = /^(.*?)\s*\[(w|b|wb) ([^\]]+)\]$/.exec(head.trim());
        more.push({ title: drill ? drill[1] : head.trim(), text: text.join(':').trim(), theirs: i === 3, ...(drill && { sides: drill[2], moves: drill[3].trim() }) });
      }
      return main.trim();
    });
    return { ...(b === undefined ? { why: a } : { ask: a, why: b, ...(c && { after: c }), ...(d && { also: d }) }), ...(more.length && { more }) };
  };
  // In a bonus line, coloured words that follow a named move are about the position that move leads to.
  function later(sentences, base) {
    let line = [];
    return sentences.map(parts => parts.map(p => {
      if (p.line) line = p.line;
      return p.marks && !p.line ? { ...p, then: line, base } : p;
    }));
  }

  // Names for moves and text that a voice can say.
  const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  function words(m, san) {
    const end = san.endsWith('#') ? ', checkmate' : san.endsWith('+') ? ', check' : '';
    if (m.castle) return (m.castle === 'K' ? 'Castle short' : 'Castle long') + end;
    const who = NAMES[m.piece], twin = m.piece !== 'p' && san.replace(/[+#x=]/g, '').length > 3;
    return `${who[0].toUpperCase()}${who.slice(1)}${twin ? ' from ' + R.name(m.from) : ''} ${m.take ? 'takes' : 'to'} ${R.name(m.to)}${m.promo ? ' and becomes a ' + NAMES[m.promo] : ''}${end}`;
  }
  // Moves that follow one another ("4.Bxc6 dxc6 5.Nxe5") are read with a pause between them.
  const RUN = /((?:\d+\.(?:\.\.)?[a-h][1-8]|O-O-O|O-O|[KQRBN][a-h]?x?[a-h][1-8]|[a-h]x[a-h][1-8])[+#]?) (?=(?:\d+\.(?:\.\.)?)?(?:O-O|[KQRBN][a-h]?x?[a-h][1-8]|[a-h]x[a-h][1-8]))/g;
  const spoken = t => t.replace(RUN, '$1, ').replace(/([a-h][1-8]|O-O(-O)?)[+#]/g, '$1').replace(/\b\d+\.(\.\.)?(?=[a-hNBRQKO])/g, '').replace(/\bO-O-O\b/g, 'castles long').replace(/\bO-O\b/g, 'castles short')
    .replace(/\b([a-h])x([a-h])([1-8])\b/g, (_, p, f, r) => `${p.toUpperCase()} takes ${f.toUpperCase()}${r}`)
    .replace(/\b([NBRQK])[a-h]?(x?)([a-h])([1-8])\b/g, (_, p, x, f, r) => `${NAMES[p.toLowerCase()]} ${x ? 'takes ' : ''}${f.toUpperCase()}${r}`)
    .replace(/\b([a-h])([1-8])\b/g, (_, f, r) => f.toUpperCase() + r).replace(/\b([a-h])-(pawn|file)/g, (_, f, w) => `${f.toUpperCase()} ${w}`).replace(/’/g, "'");
  const plain = sentence => sentence.map(p => p.text).join('');

  return { read, lines, later, along, wrong, split, words, spoken, plain, NAMES };
})();
