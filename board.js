// Mobile Chess Board: two people play a series of games on one phone. It lies between them, one player at each
// narrow side, so each side's controls, pieces, letters and numbers face its own player. How a game ends is in
// match.js. A series and its games are saved with the lesson records, as match.<series> and match.<series>.<game>.
globalThis.Board = (() => {
  const R = Rules, M = Match, $ = id => document.getElementById(id);
  let api = null;  // what app.js lends: records, put, home, leave, placed, keepOn, esc, badge
  let view = null; // the screen on show: {view: list|new|series|review|game, series, game, ply, depth}
  let game = null; // the game on the table
  let ticker = 0;
  const esc = t => api.esc(t);

  // ---------- what is saved ----------
  // A series: {made, names, time, first}. A game: {made, white, moves, result, how, offer, clock}. Player 0 sits
  // at the bottom of the screen; `white` and `offer` are players, and `clock` is White's and Black's time left.
  // A deleted record stays as {deleted: true}, so that syncing deletes it on the player's other devices too.
  const read = key => { const v = api.records.get(key); return v?.deleted ? undefined : v; };
  const series = id => read(`match.${id}`);
  const games = id => [...api.records].filter(([k, g]) => k.startsWith(`match.${id}.`) && !g.deleted).map(([k, g]) => ({ ...g, id: k.slice(`match.${id}.`.length) })).sort((a, b) => a.made - b.made);
  const allSeries = () => [...api.records].filter(([k, v]) => /^match\.[a-z0-9]+$/.test(k) && !v.deleted).map(([k]) => k.slice(6));
  const newId = () => Math.random().toString(36).slice(2, 8);
  const playedIn = id => games(id).filter(g => g.moves || g.result);

  // ---------- moving between screens ----------
  // Each screen is an entry in the browser's history, so Back goes up one level. `depth` counts the entries
  // above My journey.
  const address = v => `?board=${v.view === 'list' ? '' : v.view === 'new' ? 'new' : v.series}${v.game ? `&game=${v.game}` : ''}`;
  function visit(v, instead) {
    const now = history.state, depth = instead && now?.board ? now.board.depth : (now?.board?.depth ?? (now?.lesson ? now.up || 1 : 0)) + 1;
    const next = { ...v, depth };
    history[instead ? 'replaceState' : 'pushState']({ board: next }, '', address(next));
    show(next);
  }
  function show(v) {
    // A series that is not there, deleted or not yet synced to this device, leads to the list, and a deleted
    // game to its series.
    const gone = v.series && !series(v.series) ? { view: 'list' } : v.game && api.records.get(`match.${v.series}.${v.game}`)?.deleted ? { view: 'series', series: v.series } : null;
    if (gone) {
      v = { ...gone, depth: v.depth };
      history.replaceState({ board: v }, '', address(v));
    }
    if (view && address(view) !== address(v)) $('sure').close();
    if (game && (v.view !== 'game' || v.game !== game.id)) putAway();
    const arrived = view?.view !== v.view;
    view = v;
    api.leave();
    $('match').hidden = v.view === 'game';
    $('game').hidden = v.view !== 'game';
    api.placed();
    if (v.view !== 'game') { unlockScreen(); draw(); }
    else {
      turnBack();
      if (!game) take(v.series, v.game);
      drawGame();
    }
    api.keepOn();
    if (arrived) scrollTo(0, 0);
  }
  function close() {
    if (!view) return;
    $('sure').close();
    putAway();
    unlockScreen();
    view = null;
    $('match').hidden = $('game').hidden = true;
  }
  const open = () => { if (!view) visit({ view: 'list' }); };
  // After a reload, or from a link: the history entries are built again, so Back still goes up one level.
  function restore(state, place) {
    if (state?.board) { show(state.board); return true; }
    if (!place.has('board')) return false;
    const id = place.get('board'), gid = place.get('game');
    history.replaceState(null, '', location.pathname);
    visit({ view: 'list' });
    if (id === 'new') visit({ view: 'new' });
    else if (series(id)) {
      visit({ view: 'series', series: id });
      if (gid && !api.records.get(`match.${id}.${gid}`)?.deleted) visit({ view: read(`match.${id}.${gid}`)?.result ? 'review' : 'game', series: id, game: gid });
    }
    return true;
  }
  // New records arrived from another device.
  function changed() { if (view && view.view !== 'game' && view.view !== 'new') show(view); }

  // ---------- the screens around a game ----------
  const DRAWS = { agreed: 'Draw by agreement', stalemate: 'Draw by stalemate', repetition: 'Draw by repetition', fifty: 'Draw by the fifty-move rule', material: 'Draw: too few pieces to mate', time: 'Draw: time ran out, but no mate was possible' };
  const WINS = { mate: 'by checkmate', resign: 'by resignation', time: 'on time' };
  const winner = g => (g.result === '1-0' ? g.white : 1 - g.white);
  const verdict = (s, g) => (g.result === M.DRAW ? DRAWS[g.how] : `${s.names[winner(g)]} won ${WINS[g.how]}`);
  const day = t => (new Date(t).toDateString() === new Date().toDateString() ? 'today' : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }));
  const movesIn = g => Math.ceil(g.moves.split(' ').filter(Boolean).length / 2);
  const tally = list => M.score(list).map(M.points).join(' – ');
  const colourIn = (g, p) => (p === g.white ? 'w' : 'b'); // the colour player p had in game g
  const knight = () => document.querySelector('#lichess svg').outerHTML; // Lichess's icon, as on a lesson's bar
  const bin = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';

  function draw() {
    const v = view, s = v.series && series(v.series);
    const [title, sub, html] = v.view === 'list' ? ['Mobile Chess Board', 'Play a friend on this phone', listScreen()]
      : v.view === 'new' ? ['New series', 'Against a friend', newScreen()]
      : v.view === 'series' ? [`${s.names[0]} vs ${s.names[1]}`, M.timeText(s.time), seriesScreen(s)]
      : [`Game ${games(v.series).findIndex(g => g.id === v.game) + 1}`, `${s.names[0]} vs ${s.names[1]}`, reviewScreen(s)];
    $('mtitle').textContent = title;
    $('msub').textContent = sub;
    $('mback').hidden = v.view === 'list';
    $('mbody').innerHTML = html;
  }

  function listScreen() {
    const list = allSeries().map(id => ({ id, s: series(id), g: games(id) }));
    const latest = x => Math.max(x.s.made, ...x.g.map(g => g.last || g.made));
    list.sort((a, b) => latest(b) - latest(a));
    const card = x => `<button class="card" data-series="${x.id}"><span><b>${esc(x.s.names[0])} vs ${esc(x.s.names[1])}</b><small>${M.timeName(x.s.time)}, ${M.count(x.g.length, 'game')}, ${day(latest(x))}</small></span><strong>${tally(x.g)}</strong></button>`;
    return `<button class="btn" data-act="new">New series</button>${list.length ? `<h2>Continue a series</h2>${list.map(card).join('')}` : '<p class="note">Put the phone between you, one player at each end. Every series keeps its score and its games.</p>'}`;
  }

  function newScreen() {
    const choice = (value, label, on) => `<label><input type="radio" name="time" value="${value}"${on ? ' checked' : ''}><span>${label}</span></label>`;
    const name = (key, label, n) => `<label class="field">${label}<input type="text" name="${key}" maxlength="16" placeholder="Player ${n}" autocomplete="off"></label>`;
    const number = (key, label, min, max, value) => `<label class="field">${label}<input type="number" name="${key}" min="${min}" max="${max}" value="${value}" inputmode="numeric"></label>`;
    return `<form id="setupgame" novalidate>
      <fieldset><legend>Time for each player</legend>
        <div class="chips">${M.TIMES.map(t => choice(t.join('+'), M.timeName(t), t[0] === 10 && !t[1])).join('')}${choice('none', 'No clock')}${choice('custom', 'Custom')}</div>
        <div class="custom" hidden>${number('min', 'Minutes', 1, 180, 20)}${number('inc', 'Seconds added', 0, 60, 0)}</div>
        <p class="note">10+0 is 10 minutes each. 3+2 is 3 minutes, and 2 seconds more after each move.</p>
      </fieldset>
      <fieldset><legend>Names (optional)</legend>${name('near', 'Player at this end of the phone', 1)}${name('far', 'Player at the other end', 2)}</fieldset>
      <p class="note">Who plays White in the first game is drawn by lot. After that the colours change with every game.</p>
      <button class="btn" type="submit">Start series</button>
    </form>`;
  }
  function create(form) {
    const f = new FormData(form), pick = f.get('time'), within = (key, min, max) => Math.min(max, Math.max(min, Math.round(+f.get(key)) || min));
    const time = pick === 'none' ? null : pick === 'custom' ? [within('min', 1, 180), within('inc', 0, 60)] : pick.split('+').map(Number);
    const names = ['near', 'far'].map((key, i) => String(f.get(key) || '').trim() || `Player ${i + 1}`);
    const id = newId();
    api.put(`match.${id}`, { made: Date.now(), names, time, first: Math.random() < 0.5 ? 0 : 1 });
    visit({ view: 'series', series: id }, true);
  }

  function seriesScreen(s) {
    const list = games(view.series), going = [...list].reverse().find(g => !g.result), done = playedIn(view.series), white = M.nextWhite(s.first, done);
    const row = (g, i) => `<li><b class="num">${i + 1}</b><span><b>${g.result ? esc(verdict(s, g)) : g.moves ? 'Not finished' : 'Not started'}</b><small>White: ${esc(s.names[g.moves || g.result ? g.white : white])}, ${M.count(movesIn(g), 'move')}, ${day(g.made)}</small></span><div class="acts">${g.result
      ? `<button class="btn quiet" data-review="${g.id}">Review</button><a class="sq2" href="${M.lichess(g.moves, colourIn(g, 0))}" target="_blank" rel="noopener" aria-label="Review game ${i + 1} on Lichess" title="Review on Lichess">${knight()}</a>`
      : `<button class="btn quiet" data-game="${g.id}">Continue</button>`}<button class="sq2" data-del="${g.id}" aria-label="Delete game ${i + 1}" title="Delete game">${bin}</button></div></li>`;
    return `<div class="score"><span>${esc(s.names[0])}</span><b>${tally(list)}</b><span>${esc(s.names[1])}</span></div>
      <div class="row2">${going ? `<button class="btn" data-game="${going.id}">Continue game ${list.indexOf(going) + 1}</button>` : ''}<button class="btn${going ? ' quiet' : ''}" data-act="play">New game</button></div>
      <p class="note">${done.length ? 'Next game' : 'First game'}: ${esc(s.names[white])} plays White.</p>
      ${list.length ? `<h2>Games</h2><ol class="games">${list.map(row).reverse().join('')}</ol>` : ''}
      <button class="btn quiet danger" data-act="delete">${bin} Delete series</button>`;
  }

  // A finished game, move by move, for one reader: the player at this end stays at the bottom.
  function reviewScreen(s) {
    const g = read(`match.${view.series}.${view.game}`);
    if (!g) return '<p>This game is not here.</p>';
    const { states, played } = M.replay(g.moves), ply = Math.max(0, Math.min(view.ply ?? played.length, played.length)), low = colourIn(g, 0);
    const who = p => `<p class="player">${api.badge(colourIn(g, p))}<b>${esc(s.names[p])}</b></p>`;
    const step = (to, label, path, off) => `<button class="sq2" data-ply="${to}" aria-label="${label}" title="${label}"${off ? ' disabled' : ''}><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`;
    return `${who(1)}<div class="table solo">${tableHtml(states[ply], low, { last: played[ply - 1], check: checked(states[ply]) })}</div>${who(0)}
      <p><b>${esc(g.result === M.DRAW ? DRAWS[g.how] : `${g.result}. ${verdict(s, g)}`)}</b></p>
      <div class="steps">${step(0, 'First position', 'M18 5l-7 7 7 7M7 5v14', !ply)}${step(ply - 1, 'Back', 'M15 5l-7 7 7 7', !ply)}${step(ply + 1, 'Forward', 'M9 5l7 7-7 7', ply === played.length)}${step(played.length, 'Last position', 'M6 5l7 7-7 7M17 5v14', ply === played.length)}</div>
      <div class="plies">${played.map((m, i) => `${i % 2 ? '' : `<b>${i / 2 + 1}.</b>`}<button data-ply="${i + 1}" aria-current="${ply === i + 1}">${esc(m.san)}</button>`).join('')}</div>
      <a class="btn" href="${M.lichess(g.moves, low, ply)}" target="_blank" rel="noopener">Review on Lichess</a>`;
  }
  function step(ply) {
    view = { ...view, ply };
    history.replaceState({ board: view }, '', address(view));
    const at = scrollY;
    draw();
    scrollTo(0, at);
  }

  // ---------- deleting ----------
  // Nothing is deleted before the player says so.
  function ask(title, text, yes, then) {
    const box = $('sure');
    $('sure-h').textContent = title;
    $('sure-text').textContent = text;
    $('sure-yes').textContent = yes;
    box.returnValue = '';
    box.onclose = () => { if (box.returnValue === 'yes') then(); };
    box.showModal();
  }
  const erase = key => api.put(key, { deleted: true });
  function deleteGame(gid) {
    const sid = view.series, list = games(sid), i = list.findIndex(g => g.id === gid), g = list[i];
    if (!g) return;
    const about = g.result ? `${verdict(series(sid), g)}. The score changes with it.` : g.moves ? 'This game is not finished.' : 'This game has not started.';
    ask(`Delete game ${i + 1}?`, `${about} This cannot be undone.`, 'Delete game', () => { erase(`match.${sid}.${gid}`); draw(); });
  }
  function deleteSeries() {
    const sid = view.series, s = series(sid), n = games(sid).length;
    const what = `${s.names[0]} vs ${s.names[1]}${n > 1 ? ` and its ${n} games` : n ? ' and its game' : ''}`;
    ask('Delete this series?', `${what} will be deleted. This cannot be undone.`, 'Delete series', () => {
      for (const g of games(sid)) erase(`match.${sid}.${g.id}`);
      erase(`match.${sid}`);
      history.back();
    });
  }

  // ---------- the board ----------
  const checked = s => (R.inCheck(s) ? s.board.indexOf(s.turn === 'w' ? 'K' : 'k') : -1);
  // `low` is the colour at the bottom. In a game the other colour's pieces are turned to face their player.
  function tableHtml(s, low, { last, sel = -1, to = [], mine = '', check = -1, faced = false }) {
    const flip = low === 'b';
    let squares = '';
    for (let k = 0; k < 64; k++) {
      const i = flip ? 63 - k : k, p = s.board[i], c = p && R.colour(p);
      const look = ['sq', ((i >> 3) + i) % 2 && 'd', last && (last.from === i || last.to === i) && 'last', sel === i && 'sel', i === check && 'check', to.includes(i) && 'to' + (p ? ' full' : ''), c === mine && p && 'mine'].filter(Boolean).join(' ');
      squares += `<button class="${look}" data-i="${i}"${faced ? '' : ' tabindex="-1"'} aria-label="${R.name(i)}${p ? `, ${c === 'w' ? 'white' : 'black'} ${Lessons.NAMES[p.toLowerCase()]}` : ''}">${p ? `<svg class="pc${faced && c !== low ? ' turned' : ''}"><use href="#${c}${p.toLowerCase()}"/></svg>` : ''}</button>`;
    }
    const files = [...(flip ? 'hgfedcba' : 'abcdefgh')], ranks = [...(flip ? '12345678' : '87654321')];
    const strip = (cls, list) => `<div class="${cls}" aria-hidden="true">${list.map(x => `<span>${x}</span>`).join('')}</div>`;
    // Letters and numbers on all four sides, those on the far side turned to the far player.
    return `${strip('files far', files)}${strip('ranks near', ranks)}<div class="gboard">${squares}</div>${strip('ranks far', ranks)}${strip('files near', files)}`;
  }

  // ---------- a game ----------
  const position = () => game.states.at(-1);
  const colourOf = p => colourIn(game.rec, p);
  const playerOf = colour => (colour === 'w' ? game.rec.white : 1 - game.rec.white);

  function take(sid, gid) {
    const s = series(sid), kept = read(`match.${sid}.${gid}`);
    const rec = kept ? { ...kept, clock: kept.clock?.slice() }
      : { made: Date.now(), white: 0, moves: '', result: '', how: '', offer: null, clock: s.time ? [s.time[0] * 60000, s.time[0] * 60000] : null };
    // A game without a move has not had its turn yet, so it gets the colours that are due now.
    if (!rec.moves && !rec.result) rec.white = M.nextWhite(s.first, playedIn(sid));
    // A game taken up again waits for a player: the clocks must not run while no one looks.
    game = { id: gid, sid, s, key: `match.${sid}.${gid}`, rec, ...M.replay(rec.moves), sel: -1, ask: [false, false], refused: [false, false], promo: null, since: null, paused: !!rec.moves && !rec.result };
    ticker = setInterval(tick, 100);
    lockScreen();
  }
  // Saved after every move, but sent to the server only when the game stops.
  const save = quiet => api.put(game.key, { ...game.rec, clock: game.rec.clock?.slice() ?? null }, quiet);
  function putAway() {
    if (!game) return;
    halt();
    if (!game.rec.result && (game.paused || game.rec.moves)) save();
    clearInterval(ticker);
    drop();
    game = null;
  }

  // ---------- the clocks ----------
  // `since` is when the clock of the side to move last started, else null.
  const side = () => (position().turn === 'w' ? 0 : 1);
  const left = c => Math.max(0, game.rec.clock[c] - (game.since !== null && side() === c ? performance.now() - game.since : 0));
  function halt() {
    if (game.since === null) return;
    game.rec.clock[side()] = left(side());
    game.since = null;
  }
  // The clocks run from White's first move, except while the game is paused.
  function run() { game.since = game.rec.clock && !game.rec.result && !game.paused && game.rec.moves ? performance.now() : null; }
  function tick() {
    if (!game || game.since === null) return;
    if (left(side()) <= 0) return end(M.flag(position(), position().turn));
    drawClocks();
  }

  function end(result) {
    halt();
    Object.assign(game.rec, result, { offer: null });
    Object.assign(game, { paused: false, ask: [false, false], sel: -1, promo: null });
    drop();
    save();
    drawGame();
  }
  function play(m, dragged) {
    if (game.since !== null && left(side()) <= 0) return tick();
    const s = position(), mover = playerOf(s.turn), san = R.san(s, m), at = side();
    halt();
    game.states.push(R.make(s, m));
    game.played.push({ ...m, san });
    game.rec.moves = game.played.map(x => x.san).join(' ');
    if (game.rec.clock) game.rec.clock[at] += game.s.time[1] * 1000;
    // Moving instead of answering turns a draw offer down. After a move of one's own, a draw may be offered again.
    if (game.rec.offer === 1 - mover) game.rec.offer = null;
    game.refused[mover] = false;
    Object.assign(game, { sel: -1, promo: null });
    game.ask[mover] = false;
    const over = M.outcome(game.states);
    if (over) Object.assign(game.rec, over, { offer: null });
    run();
    save(!over);
    drawGame(dragged ? null : m);
  }
  // Moves the selected piece there, if it may go. A pawn reaching the end waits for its new piece to be picked.
  function tryMove(from, to, dragged) {
    const moves = R.legal(position()).filter(m => m.from === from && m.to === to);
    if (!moves.length) return false;
    if (moves.length > 1) { game.promo = moves; drawPromo(); }
    else play(moves[0], dragged);
    return true;
  }

  function act(what, p) {
    const r = game.rec;
    if (what === 'resign') {
      game.ask[p] = true;
      const asked = game;
      setTimeout(() => { if (game === asked && game.ask[p]) { game.ask[p] = false; drawSeats(); } }, 5000);
    } else if (what === 'keep') game.ask[p] = false;
    else if (what === 'yes') return end({ result: colourOf(p) === 'w' ? '0-1' : '1-0', how: 'resign' });
    else if (what === 'offer') { r.offer = p; if (r.moves) save(true); }
    else if (what === 'accept') { if (r.offer === 1 - p) return end({ result: M.DRAW, how: 'agreed' }); }
    else if (what === 'decline') { game.refused[1 - p] = true; r.offer = null; if (r.moves) save(true); }
    else if (what === 'pause') { halt(); game.paused = true; game.sel = -1; game.promo = null; drop(); save(); return drawGame(); }
    else if (what === 'resume') { lockScreen(); game.paused = false; run(); return drawGame(); }
    else if (what === 'leave' || what === 'series') return history.back();
    else if (what === 'next') return visit({ view: 'game', series: game.sid, game: newId() }, true);
    drawSeats();
  }

  // ---------- drawing the game ----------
  function drawGame(moved) {
    const s = position(), low = colourOf(0), over = !!game.rec.result;
    const to = game.sel >= 0 ? R.legal(s).filter(m => m.from === game.sel).map(m => m.to) : [];
    $('table').innerHTML = tableHtml(s, low, { last: game.played.at(-1), sel: game.sel, to, mine: over || game.paused ? '' : s.turn, check: checked(s), faced: true });
    $('table').classList.toggle('dim', game.paused);
    if (moved) slide(moved, low);
    drawPromo();
    drawSeats();
  }
  // Marks the picked-up piece's squares without rebuilding the board, which would cut a drag short.
  function mark() {
    const to = game.sel >= 0 ? R.legal(position()).filter(m => m.from === game.sel).map(m => m.to) : [];
    for (const b of $('table').querySelectorAll('.sq')) {
      const i = +b.dataset.i;
      b.classList.toggle('sel', i === game.sel);
      b.classList.toggle('to', to.includes(i));
      b.classList.toggle('full', to.includes(i) && !!position().board[i]);
    }
  }
  // The piece that moved slides to its square.
  function slide(m, low) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const at = i => { const [c, r] = [i % 8, i >> 3]; return low === 'b' ? [7 - c, 7 - r] : [c, r]; };
    const sq = $('table').querySelector(`[data-i="${m.to}"]`), el = sq?.querySelector('.pc');
    if (!el) return;
    const [fx, fy] = at(m.from), [tx, ty] = at(m.to), w = sq.offsetWidth, turned = el.classList.contains('turned') ? ' rotate(180deg)' : '';
    sq.style.zIndex = 4;
    const run = el.animate([{ transform: `translate(${(fx - tx) * w}px,${(fy - ty) * w}px)${turned}` }, { transform: turned || 'none' }], { duration: 220, easing: 'ease-out' });
    run.onfinish = run.oncancel = () => { sq.style.zIndex = ''; };
  }
  function drawPromo() {
    const box = $('promo'), turn = game.promo && position().turn;
    box.hidden = !game.promo;
    if (!game.promo) return;
    box.className = playerOf(turn) ? 'far' : '';
    box.innerHTML = [...'qrbn'].map(k => `<button data-promo="${k}" aria-label="${Lessons.NAMES[k]}"><svg viewBox="0 0 45 45"><use href="#${turn}${k}"/></svg></button>`).join('')
      + '<button data-promo="" aria-label="Cancel"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  }

  // Each player's side: the name, what is going on, the clocks (one's own large, the other small) and the buttons.
  function seatHtml(p) {
    const r = game.rec, s = position(), me = game.s.names[p], them = game.s.names[1 - p], colour = colourOf(p);
    const key = (what, label, look = '', off = false) => `<button class="${look}" data-a="${what}"${off ? ' disabled' : ''}>${label}</button>`;
    let text, keys, times = r.clock ? '<span class="their"></span><span class="own"></span>' : '';
    if (r.result) {
      const points = M.score(games(game.sid));
      text = r.result === M.DRAW ? DRAWS[r.how] : `${winner(r) === p ? 'You won' : 'You lost'} ${WINS[r.how]}`;
      times = `<span class="their">Score</span><span class="own">${M.points(points[p])} – ${M.points(points[1 - p])}</span>`;
      keys = key('next', 'Next game', 'first') + `<a href="${M.lichess(r.moves, colour)}" target="_blank" rel="noopener">Review on Lichess</a>` + key('series', 'Series');
    } else if (game.paused) {
      text = 'Paused';
      keys = key('resume', 'Resume', 'first') + key('leave', 'Save and exit');
    } else if (game.ask[p]) {
      text = 'Resign this game?';
      keys = key('yes', 'Yes, resign', 'first') + key('keep', 'No');
    } else {
      const turn = s.turn === colour ? `Your move${R.inCheck(s) ? '. Check!' : ''}` : `${them} to move`;
      if (r.offer === 1 - p) {
        text = `${them} offers a draw`;
        keys = key('accept', 'Accept draw', 'first') + key('decline', 'Decline');
      } else {
        text = r.offer === p ? `Draw offered. ${turn}` : game.refused[p] ? `Draw declined. ${turn}` : turn;
        keys = key('offer', 'Offer draw', '', r.offer !== null || game.refused[p]) + key('resign', 'Resign') + key('pause', 'Pause');
      }
    }
    return `<div class="line"><div class="who">${api.badge(colour)}<span><b>${esc(me)}</b><small>${esc(text)}</small></span></div>${times ? `<div class="times">${times}</div>` : ''}</div><div class="keys">${keys}</div>`;
  }
  function drawSeats() {
    for (const p of [0, 1]) {
      const seat = $(p ? 'far' : 'near');
      seat.innerHTML = seatHtml(p);
      seat.classList.toggle('turn', !game.rec.result && !game.paused && position().turn === colourOf(p));
    }
    drawClocks();
  }
  function drawClocks() {
    if (!game.rec.clock || game.rec.result) return;
    for (const p of [0, 1]) {
      const seat = $(p ? 'far' : 'near'), c = colourOf(p) === 'w' ? 0 : 1;
      for (const [look, ms] of [['.own', left(c)], ['.their', left(1 - c)]]) {
        const el = seat.querySelector(look), text = M.clock(ms);
        if (el.textContent !== text) el.textContent = text;
        el.classList.toggle('low', ms < 20000);
      }
    }
  }

  // ---------- holding the phone ----------
  // The game stays upright on the phone however the phone is held. Where the browser can lock the screen it does;
  // where it cannot, as on an iPhone, the game is turned back itself.
  const sideways = matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)');
  function turnBack() {
    const angle = screen.orientation?.angle ?? window.orientation ?? 90;
    if (sideways.matches) $('game').dataset.turn = angle === 270 || angle === -90 ? 'cw' : 'ccw';
    else delete $('game').dataset.turn;
  }
  async function lockScreen() {
    if (!matchMedia('(pointer: coarse)').matches) return;
    try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }); } catch { /* not without a tap */ }
    try { await screen.orientation?.lock?.('portrait'); } catch { /* the game is turned back instead */ }
  }
  function unlockScreen() {
    try { screen.orientation?.unlock?.(); } catch { /* nothing was locked */ }
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  }

  // ---------- input ----------
  let drag = null;
  function drop() {
    drag?.ghost?.remove();
    if (drag?.el) drag.el.style.visibility = '';
    drag = null;
  }
  const playable = () => game && !game.rec.result && !game.paused && !game.promo;
  // A tap on a square: moves the selected piece there, or selects or lets go of a piece of the side to move.
  function tap(i) {
    if (game.sel >= 0 && tryMove(game.sel, i)) return false;
    const p = position().board[i], own = p && R.colour(p) === position().turn;
    const was = game.sel === i;
    game.sel = own && !was ? i : -1;
    mark();
    return own ? { was } : false;
  }
  function pointerDown(e) {
    const sq = e.target.closest('.sq');
    if (!sq || e.button || drag || !playable()) return;
    const i = +sq.dataset.i, held = tap(i);
    if (!held) return;
    game.sel = i; // held until the finger lifts, which tells a drag from a second tap
    mark();
    drag = { i, was: held.was, id: e.pointerId, x: e.clientX, y: e.clientY, el: sq.querySelector('.pc'), ghost: null };
    e.preventDefault();
  }
  function pointerMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
      // A copy of the piece follows the finger, turned the way the piece is on the screen.
      const size = drag.el.getBoundingClientRect().width, turn = { cw: 90, ccw: -90 }[$('game').dataset.turn] || 0;
      drag.ghost = drag.el.cloneNode(true);
      drag.ghost.setAttribute('class', 'ghost');
      drag.ghost.style.cssText = `width:${size}px;height:${size}px;transform:translate(-50%,-50%) rotate(${turn + (drag.el.classList.contains('turned') ? 180 : 0)}deg)`;
      document.body.append(drag.ghost);
      drag.el.style.visibility = 'hidden';
    }
    drag.ghost.style.left = `${e.clientX}px`;
    drag.ghost.style.top = `${e.clientY}px`;
  }
  function pointerUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag, far = !!d.ghost, to = far && document.elementFromPoint(e.clientX, e.clientY)?.closest('#table .sq');
    drop();
    if (!playable()) return;
    if (!far) { if (d.was) { game.sel = -1; mark(); } return; }
    if (to && +to.dataset.i !== d.i && tryMove(d.i, +to.dataset.i, true)) return;
    game.sel = -1;
    mark();
  }

  function init(given) {
    api = given;
    $('match').addEventListener('click', e => {
      const el = e.target.closest('[data-act],[data-series],[data-game],[data-review],[data-ply],[data-del]');
      if (!el) return;
      const d = el.dataset;
      if (d.act === 'new') visit({ view: 'new' });
      else if (d.act === 'back') history.back();
      else if (d.act === 'home') api.home();
      else if (d.act === 'play') visit({ view: 'game', series: view.series, game: newId() });
      else if (d.act === 'delete') deleteSeries();
      else if (d.del) deleteGame(d.del);
      else if (d.series) visit({ view: 'series', series: d.series });
      else if (d.game) visit({ view: 'game', series: view.series, game: d.game });
      else if (d.review) visit({ view: 'review', series: view.series, game: d.review });
      else if (d.ply !== undefined) step(+d.ply);
    });
    $('match').addEventListener('submit', e => { e.preventDefault(); create(e.target); });
    // A tap beside the question is a "no".
    $('sure').addEventListener('click', e => {
      const b = $('sure').getBoundingClientRect();
      if (e.target === $('sure') && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) $('sure').close();
    });
    $('match').addEventListener('change', e => { if (e.target.name === 'time') $('match').querySelector('.custom').hidden = e.target.value !== 'custom'; });
    $('game').addEventListener('click', e => {
      if (!game) return;
      const key = e.target.closest('[data-a]'), pick = e.target.closest('[data-promo]'), sq = e.target.closest('.sq');
      if (key) return act(key.dataset.a, key.closest('#far') ? 1 : 0);
      if (pick) {
        const m = game.promo?.find(x => x.promo === pick.dataset.promo);
        game.promo = null;
        game.sel = -1;
        return m ? play(m) : drawGame();
      }
      if (sq && !e.detail && playable()) tap(+sq.dataset.i); // keyboard only
    });
    $('table').addEventListener('pointerdown', pointerDown);
    addEventListener('pointermove', pointerMove);
    addEventListener('pointerup', pointerUp);
    addEventListener('pointercancel', e => { if (drag && e.pointerId === drag.id) { drop(); game.sel = -1; mark(); } });
    addEventListener('keydown', e => {
      if (view?.view !== 'review' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || document.querySelector('dialog[open]')) return;
      const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!by) return;
      e.preventDefault();
      $('mbody').querySelector(`.steps [aria-label="${by < 0 ? 'Back' : 'Forward'}"]`)?.click();
    });
    // Leaving the app pauses the game.
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden || !game || game.rec.result || !game.rec.moves) return;
      halt();
      game.paused = true;
      drop();
      save();
      drawGame();
    });
    sideways.addEventListener('change', turnBack);
    screen.orientation?.addEventListener?.('change', turnBack);
    addEventListener('orientationchange', turnBack);
  }

  return { init, open, show, close, restore, changed, playing: () => !!game, reviewing: () => view?.view === 'review' };
})();
