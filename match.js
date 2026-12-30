// The rules of a match between two people, without the screen: how a game ends, who is White next, the score
// and the clocks. board.js shows it, and check.js tests it.
globalThis.Match = (() => {
  const R = Rules, DRAW = '½-½';
  // Minutes for each player, and seconds added after each move.
  const TIMES = [[1, 0], [3, 2], [5, 0], [5, 3], [10, 0], [10, 5], [15, 10], [30, 0]];
  const draw = how => ({ result: DRAW, how });
  const win = (colour, how) => ({ result: colour === 'w' ? '1-0' : '0-1', how });

  // A game played over from its moves, written in SAN with spaces between them.
  function replay(moves) {
    const states = [R.load()], played = [];
    for (const san of (moves || '').split(' ').filter(Boolean)) {
      const m = R.find(states.at(-1), san);
      if (!m) break;
      played.push({ ...m, san });
      states.push(R.make(states.at(-1), m));
    }
    return { states, played };
  }

  // A position comes back when the same side is to move, with the same pieces and the same moves open. An en
  // passant square that no pawn can use does not count.
  const position = s => [s.board.map(p => p || '.').join(''), s.turn, s.castle, s.ep >= 0 && R.legal(s).some(m => m.ep) ? s.ep : ''].join(' ');

  // Neither side can ever mate: bare kings, one minor piece, or only bishops that all stand on one colour.
  function dead(s) {
    const left = s.board.map((p, i) => ({ p: p?.toLowerCase(), i })).filter(x => x.p && x.p !== 'k');
    if (left.length < 2) return left.every(x => x.p === 'b' || x.p === 'n');
    return left.every(x => x.p === 'b') && new Set(left.map(x => ((x.i >> 3) + x.i) % 2)).size === 1;
  }

  // How the game stands after the last of these positions: null while it goes on.
  function outcome(states) {
    const s = states.at(-1);
    if (!R.legal(s).length) return R.inCheck(s) ? win(s.turn === 'w' ? 'b' : 'w', 'mate') : draw('stalemate');
    if (dead(s)) return draw('material');
    const here = position(s); // it can only have been seen since the last capture or pawn move
    if (states.slice(-(s.half + 1)).filter(x => position(x) === here).length >= 3) return draw('repetition');
    return s.half >= 100 ? draw('fifty') : null;
  }

  // The time of `colour` ran out. The other side wins, unless it has too little to mate with: a lone king, or one
  // minor piece against a lone king.
  function flag(s, colour) {
    const of = c => s.board.filter(p => p && R.colour(p) === c && p.toLowerCase() !== 'k').map(p => p.toLowerCase());
    const other = colour === 'w' ? 'b' : 'w', has = of(other);
    if (!has.length || (has.length === 1 && 'bn'.includes(has[0]) && !of(colour).length)) return draw('time');
    return win(other, 'time');
  }

  // Players are 0, at the bottom of the screen, and 1, at the top. Who is White in the first game is drawn
  // (`first`). After that White goes to whoever had Black in the latest game played, so the colours still
  // change when an older game has been deleted.
  const nextWhite = (first, played) => (played.length ? 1 - played[played.length - 1].white : first);
  // Points of player 0 and player 1: 1 for a win, a half for a draw.
  function score(games) {
    const points = [0, 0];
    for (const g of games) {
      if (g.result === DRAW) { points[0] += 0.5; points[1] += 0.5; }
      else if (g.result) points[g.result === '1-0' ? g.white : 1 - g.white] += 1;
    }
    return points;
  }
  const points = n => (n % 1 ? `${Math.floor(n) || ''}½` : String(n));

  // h:mm:ss or m:ss, and tenths below 20 seconds. Rounded up, so 0.0 shows only when the time is gone.
  function clock(ms) {
    if (ms < 20000) return (Math.ceil(Math.max(0, ms) / 100) / 10).toFixed(1);
    const all = Math.ceil(ms / 1000), h = Math.floor(all / 3600), m = Math.floor(all / 60) % 60, two = n => String(n).padStart(2, '0');
    return `${h ? `${h}:${two(m)}` : m}:${two(all % 60)}`;
  }
  const timeName = t => (t ? `${t[0]}+${t[1]}` : 'No clock');
  const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const timeText = t => (t ? `${t[0]} min each${t[1] ? `, +${t[1]} s a move` : ''}` : 'No clock');

  // Lichess's analysis board with the whole game, seen from `colour`, at move `ply`.
  function lichess(moves, colour, ply) {
    const all = (moves || '').replace(/[+#]/g, '').split(' ').filter(Boolean);
    return `https://lichess.org/analysis${all.length ? `/pgn/${all.join('_')}` : ''}?color=${colour === 'w' ? 'white' : 'black'}${all.length ? `#${ply ?? all.length}` : ''}`;
  }

  return { TIMES, DRAW, replay, outcome, flag, nextWhite, score, points, clock, count, timeName, timeText, lichess };
})();
