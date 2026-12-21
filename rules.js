// Chess rules: legal moves, making moves, and SAN. Squares are 0 (a8) to 63 (h1).
// Pieces are letters, upper case for White, as in FEN. States are never mutated.
globalThis.Rules = (() => {
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]], ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  const name = i => 'abcdefgh'[i % 8] + (8 - (i >> 3));
  const index = s => 'abcdefgh'.indexOf(s[0]) + (8 - +s[1]) * 8;
  const colour = p => (p ? (p < 'a' ? 'w' : 'b') : null);
  const other = c => (c === 'w' ? 'b' : 'w');
  const step = (i, [dr, df]) => {
    const r = (i >> 3) + dr, f = (i % 8) + df;
    return r < 0 || r > 7 || f < 0 || f > 7 ? -1 : r * 8 + f;
  };

  function load(fen = START) {
    const [rows, turn, castle, ep, half, full] = fen.split(' ');
    const board = [];
    for (const ch of rows.replace(/\//g, '')) {
      if (+ch) for (let k = 0; k < +ch; k++) board.push(null);
      else board.push(ch);
    }
    return { board, turn, castle: castle === '-' ? '' : castle, ep: ep === '-' ? -1 : index(ep), half: +half || 0, full: +full || 1 };
  }

  function fen(s) {
    const rows = [];
    for (let r = 0; r < 8; r++) {
      let row = '', gap = 0;
      for (let f = 0; f < 8; f++) {
        const p = s.board[r * 8 + f];
        if (!p) { gap++; continue; }
        if (gap) row += gap;
        gap = 0;
        row += p;
      }
      rows.push(row + (gap || ''));
    }
    return [rows.join('/'), s.turn, s.castle || '-', s.ep < 0 ? '-' : name(s.ep), s.half, s.full].join(' ');
  }

  function attacked(board, sq, by) {
    const is = (i, letters) => i >= 0 && board[i] && colour(board[i]) === by && letters.includes(board[i].toLowerCase());
    const pawnRow = by === 'w' ? 1 : -1; // where an attacking pawn would stand
    if (is(step(sq, [pawnRow, -1]), 'p') || is(step(sq, [pawnRow, 1]), 'p')) return true;
    if (KNIGHT.some(d => is(step(sq, d), 'n'))) return true;
    for (const [dirs, sliders] of [[DIAG, 'bq'], [ORTH, 'rq']]) {
      for (const d of dirs) {
        let i = step(sq, d);
        if (is(i, 'k')) return true;
        while (i >= 0 && !board[i]) i = step(i, d);
        if (is(i, sliders)) return true;
      }
    }
    return false;
  }

  const inCheck = (s, c = s.turn) => attacked(s.board, s.board.indexOf(c === 'w' ? 'K' : 'k'), other(c));

  function make(s, m) {
    const board = s.board.slice(), white = s.turn === 'w', p = board[m.from];
    const pawn = p.toLowerCase() === 'p', took = !!board[m.to] || m.ep;
    board[m.to] = m.promo ? (white ? m.promo.toUpperCase() : m.promo) : p;
    board[m.from] = null;
    if (m.ep) board[m.to + (white ? 8 : -8)] = null;
    if (m.castle) {
      const row = m.from - 4, [a, b] = m.castle === 'K' ? [7, 5] : [0, 3];
      board[row + b] = board[row + a];
      board[row + a] = null;
    }
    const lost = { 60: 'KQ', 4: 'kq', 63: 'K', 56: 'Q', 7: 'k', 0: 'q' };
    const gone = (lost[m.from] || '') + (lost[m.to] || '');
    return {
      board, turn: other(s.turn),
      castle: [...s.castle].filter(c => !gone.includes(c)).join(''),
      ep: pawn && Math.abs(m.to - m.from) === 16 ? (m.to + m.from) / 2 : -1,
      half: pawn || took ? 0 : s.half + 1,
      full: s.full + (white ? 0 : 1),
    };
  }

  function legal(s) {
    const { board, turn } = s, out = [], white = turn === 'w';
    const add = (from, to, extra) => out.push({ from, to, piece: board[from].toLowerCase(), take: !!board[to], ...extra });
    board.forEach((p, i) => {
      if (colour(p) !== turn) return;
      const kind = p.toLowerCase();
      if (kind === 'p') {
        const dir = white ? -1 : 1, last = white ? 0 : 7;
        const push = (to, extra) => (to >> 3 === last ? [...'qrbn'].forEach(promo => add(i, to, { promo })) : add(i, to, extra));
        const one = step(i, [dir, 0]);
        if (!board[one]) {
          push(one);
          const two = step(one, [dir, 0]);
          if (i >> 3 === (white ? 6 : 1) && !board[two]) add(i, two);
        }
        for (const df of [-1, 1]) {
          const to = step(i, [dir, df]);
          if (to < 0) continue;
          if (colour(board[to]) === other(turn)) push(to);
          else if (to === s.ep) add(i, to, { ep: true, take: true });
        }
      } else if (kind === 'n' || kind === 'k') {
        for (const d of kind === 'n' ? KNIGHT : [...DIAG, ...ORTH]) {
          const to = step(i, d);
          if (to >= 0 && colour(board[to]) !== turn) add(i, to);
        }
        if (kind === 'k' && !attacked(board, i, other(turn))) {
          const free = (...sq) => sq.every(q => !board[i + q]), safe = q => !attacked(board, i + q, other(turn));
          if (s.castle.includes(white ? 'K' : 'k') && free(1, 2) && safe(1)) add(i, i + 2, { castle: 'K' });
          if (s.castle.includes(white ? 'Q' : 'q') && free(-1, -2, -3) && safe(-1)) add(i, i - 2, { castle: 'Q' });
        }
      } else {
        for (const d of [...(kind !== 'r' ? DIAG : []), ...(kind !== 'b' ? ORTH : [])]) {
          let to = step(i, d);
          while (to >= 0 && !board[to]) { add(i, to); to = step(to, d); }
          if (to >= 0 && colour(board[to]) !== turn) add(i, to);
        }
      }
    });
    return out.filter(m => !inCheck(make(s, m), turn));
  }

  function san(s, m, moves = legal(s)) {
    let t;
    if (m.castle) t = m.castle === 'K' ? 'O-O' : 'O-O-O';
    else if (m.piece === 'p') t = (m.take ? name(m.from)[0] + 'x' : '') + name(m.to) + (m.promo ? '=' + m.promo.toUpperCase() : '');
    else {
      const twins = moves.filter(x => x.piece === m.piece && x.to === m.to && x.from !== m.from);
      const [f, r] = name(m.from);
      let who = '';
      if (twins.length) {
        if (twins.every(x => name(x.from)[0] !== f)) who = f;
        else if (twins.every(x => name(x.from)[1] !== r)) who = r;
        else who = f + r;
      }
      t = m.piece.toUpperCase() + who + (m.take ? 'x' : '') + name(m.to);
    }
    const next = make(s, m);
    return t + (inCheck(next) ? (legal(next).length ? '+' : '#') : '');
  }

  // Finds the legal move a piece of notation means, or null. Forgives 0-0, missing x, + and extra file or rank.
  function find(s, text) {
    const t = text.replace(/[+#!?x=]/g, '').replace(/0/g, 'O'), moves = legal(s);
    if (/^O-O(-O)?$/.test(t)) return moves.find(m => m.castle === (t === 'O-O' ? 'K' : 'Q')) || null;
    const g = /^([KQRBN]?)([a-h]?)([1-8]?)-?([a-h][1-8])([QRBN]?)$/.exec(t);
    if (!g) return null;
    const hits = moves.filter(m => m.piece === (g[1] || 'P').toLowerCase() && name(m.to) === g[4] && (m.promo || '') === g[5].toLowerCase()
      && (!g[2] || name(m.from)[0] === g[2]) && (!g[3] || name(m.from)[1] === g[3]));
    return hits.length === 1 ? hits[0] : null;
  }

  return { load, fen, legal, make, san, find, inCheck, name, index, colour };
})();
