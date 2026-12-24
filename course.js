// The order to learn in, and the names of the roads an opening splits into.
// LEVELS: a path of lessons in order as [progress key, short label, why this one]. Level 1 starts with the Italian
// and each later level adds to both colours. White and Black take turns where they can. "bonus" holds the practice of
// both sides ("~both"), in the level where both of its colours have been learned. It counts for nothing.
const LEVELS = [
  { name: 'The Italian', steps: [
    ['it-quiet', 'Italian, main line', 'The calm main line. Develop, castle, then prepare d4.'],
    ['e5-ital', 'Italian, main line', 'The same opening as White’s first lesson, seen from the other side.'],
    ['it-knights', 'Two Knights', 'The Italian again, but Black brings the other knight out first. Now f7 can be attacked.'],
    ['qd-main', 'Queen’s Gambit', 'One solid answer to 1.d4. Hold d5, castle, then free the bishop.'],
    ['it-liver', 'Fried Liver', 'Punish one natural-looking mistake in the Two Knights.'],
    ['e5-scholar', 'Stop Scholar’s Mate', 'Some players go for a quick mate on f7. Stop it and gain time.'],
    ['it-h6', 'Italian, 3...h6', 'Many players stop Ng5 with a small pawn move. Use the time to open the centre.'],
    ['e5-bishop', 'Bishop’s Opening', 'White brings the bishop out before the knight. Attack e4 and hit back in the centre.'],
    ['it-d6', 'Italian, 3...d6', 'Black holds e5 with a pawn. Take space with d4 and aim at f7.'],
    ['qd-london', 'London', 'White’s bishop comes to f4. Hit the centre with c5 and meet that bishop with yours.'],
    ['it-philidor', 'Philidor', 'Black protects e5 with a pawn on move two. See how that gives White more space.'],
    ['it-petrov', 'Petrov', 'Black attacks e4 instead of protecting e5. Learn how to answer the copy.'],
  ], bonus: [
    ['it-quiet~both', 'Italian, main line', 'Find the moves of both sides. White prepares d4, and Black gets ready for it.'],
  ] },
  { name: 'The Sicilian', steps: [
    ['sic-nc6', 'Sicilian 2...Nc6', 'Against 1...c5, prepare d4 with c3. This knight move is the reply you will meet most.'],
    ['e5-ruy', 'Ruy Lopez', 'White presses the knight that protects e5. Learn when the threat is real.'],
    ['sic-d6', 'Sicilian 2...d6', 'Black builds up slowly, and you get the big centre you wanted.'],
    ['e5-scotch', 'Scotch', 'White opens the centre early. Put pressure on the knight that lands on d4.'],
    ['sic-e6', 'Sicilian 2...e6', 'Black gets ready for d5. Push past with e5 and hold the pawn on d4.'],
    ['e5-four', 'Four Knights', 'White brings out the second knight. Take on e4 and win the piece back with a pawn fork.'],
    ['sic-d5', 'Sicilian 2...d5', 'Black hits the centre at once with the d-pawn. Keep a pawn on d4 and develop.'],
    ['qd-exch', 'Queen’s Gambit Exchange', 'White trades on d5 early. That opens the way for your light-squared bishop.'],
    ['sic-nf6', 'Sicilian 2...Nf6', 'The same c3 plan, but Black attacks e4 with the knight, so the pawn moves on.'],
  ] },
  { name: 'The rest of 1.e4', steps: [
    ['scandi', 'Scandinavian', 'Black’s queen comes out early. Gain time by attacking it.'],
    ['e5-centre', 'Centre Game', 'White opens the centre on move two. Chase the queen that takes back.'],
    ['french', 'French', 'Black blocks with e6 and d5. Take space with e5 and learn to hold d4.'],
    ['e5-vienna', 'Vienna Gambit', 'White prepares f4 first. Answer in the centre with d5.'],
    ['caro-w', 'Caro-Kann Advance', 'The same space idea as in the French, but Black’s bishop gets out first.'],
    ['e5-kg', 'King’s Gambit', 'White offers a pawn on move two. Take it, then give it back to develop.'],
    ['pirc', 'Pirc', 'Black lets you have the whole centre. Castle on the other side and attack.'],
  ] },
  { name: 'Sharp lines', steps: [
    ['it-knights~b', 'Two Knights', 'Attack e4 with the knight, and learn what to do when White goes for f7.'],
    ['it-traxler', 'Traxler', 'Black ignores the threat to f7 and counter-attacks. Learn the safe way to take.'],
    ['qd-catalan', 'Catalan', 'White’s bishop goes to g2. Take on c4 and gain time with a6 and b5.'],
  ], bonus: [
    ['it-knights~both', 'Two Knights', 'White goes for f7, and Black gives a pawn to gain time.'],
  ] },
  { name: 'The London and the Caro-Kann', steps: [
    ['lon-main', 'London', 'One set-up that fits almost every reply to 1.d4.'],
    ['ck-exch', 'Caro-Kann Exchange', 'The simplest line of the Caro-Kann. Equal pawns, and your bishop gets out to g4.'],
    ['lon-bf5', 'London, copycat', 'Black copies your bishop move. See why the copy goes wrong.'],
    ['ck-adv', 'Caro-Kann Advance', 'White takes space with e5. Bring the bishop out, then attack d4 with c5.'],
    ['lon-qb6', 'London, b2 attack', 'Black goes for b2, the pawn your bishop left behind.'],
    ['ck-class', 'Caro-Kann Classical', 'Take on e4 and attack the knight with your bishop at once.'],
    ['lon-kid', 'London v King’s Indian', 'Black castles behind g6 and Bg7. Keep a retreat ready for your bishop.'],
  ], bonus: [
    ['caro-w~both', 'Caro-Kann Advance', 'White takes space with e5, and Black attacks d4.'],
  ] },
  { name: 'The Queen’s Gambit', steps: [
    ['qd-main~w', 'Queen’s Gambit', 'You offer the c-pawn to pull Black away from the centre. Black declines.'],
    ['ck-two', 'Caro-Kann Two Knights', 'White holds back the d-pawn. Pin the knight and trade for it.'],
    ['qg-exch', 'Queen’s Gambit Exchange', 'You trade on d5 early, which fixes the pawns and makes your plan clear.'],
    ['ck-panov', 'Caro-Kann Panov', 'White attacks d5 again. You get a target: the lone pawn on d4.'],
    ['qg-slav', 'Slav', 'Black supports d5 with the c-pawn, so the bishop on c8 stays free.'],
    ['qg-slav~b', 'Slav', 'The c6 idea against 1.d4. Support d5 and keep the bishop free.'],
    ['qg-acc', 'Queen’s Gambit Accepted', 'Black takes the pawn. See why White gets it back.'],
    ['qg-acc~b', 'Queen’s Gambit Accepted', 'Take the c-pawn, and develop while White wins it back.'],
    ['qg-trap', 'Greedy ...b5', 'Black tries to keep the extra pawn. Learn how that loses material.'],
    ['qd-catalan~w', 'Catalan', 'Put the bishop on g2, where it looks through the whole centre.'],
  ], bonus: [
    ['qd-main~both', 'Queen’s Gambit', 'White presses d5, and Black holds it.'],
    ['qg-slav~both', 'Slav', 'White presses d5, and Black supports it with c6.'],
    ['qg-acc~both', 'Queen’s Gambit Accepted', 'Black takes the pawn on c4, and White wins it back.'],
    ['qd-catalan~both', 'Catalan', 'White’s bishop looks through the centre from g2, and Black takes on c4.'],
  ] },
  { name: 'Open games', steps: [
    ['it-petrov~b', 'Petrov', 'Attack e4 instead of protecting e5. Learn when to stop copying.'],
    ['e5-ruy~w', 'Ruy Lopez', 'Put pressure on the knight that protects e5. There is more to know than in the Italian.'],
    ['it-philidor~b', 'Philidor', 'Protect e5 with a pawn. Solid, but with less space.'],
    ['e5-scotch~w', 'Scotch', 'Open the centre on move three instead of preparing d4.'],
    ['french~b', 'French', 'Block with e6 and d5, then attack the base of White’s pawn chain on d4.'],
    ['e5-vienna~w', 'Vienna Gambit', 'Bring out the b1 knight, then push f4.'],
    ['scandi~b', 'Scandinavian', 'Challenge e4 on move one. The queen comes out early, so learn where it is safe.'],
    ['e5-kg~w', 'King’s Gambit', 'Give a pawn on move two to open the f-file and win the centre.'],
    ['pirc~b', 'Pirc', 'Give White the centre, then attack it.'],
  ], bonus: [
    ['e5-ruy~both', 'Ruy Lopez', 'White presses the knight on c6, and Black answers each threat in time.'],
    ['e5-scotch~both', 'Scotch', 'White opens the centre, and Black puts pressure on the knight on d4.'],
    ['e5-vienna~both', 'Vienna Gambit', 'White prepares f4, and Black hits the centre with d5.'],
    ['e5-kg~both', 'King’s Gambit', 'White offers the f-pawn. Black takes it, then gives it back to develop.'],
    ['it-petrov~both', 'Petrov', 'Both sides attack the other’s centre pawn. Order is everything here.'],
    ['it-philidor~both', 'Philidor', 'White has more space, and Black stays solid.'],
    ['french~both', 'French', 'White holds d4, and Black attacks it.'],
    ['scandi~both', 'Scandinavian', 'White gains time by attacking the queen, and Black finds it a safe square.'],
    ['pirc~both', 'Pirc', 'The kings castle on different sides, so both sides attack.'],
  ] },
  { name: 'Round-up', steps: [
    ['sic-d5~b', 'Sicilian 2...d5', 'White answers the Sicilian with c3. Hit the centre before it is ready.'],
    ['ck-exch~w', 'Caro-Kann Exchange', 'The simplest answer to the Caro-Kann. Trade on d5 and develop.'],
    ['sic-nf6~b', 'Sicilian 2...Nf6', 'The same start, but you attack e4 and invite the pawn forward.'],
    ['ck-class~w', 'Caro-Kann Classical', 'Develop the knight instead of pushing e5, and chase Black’s bishop.'],
    ['lon-qb6~b', 'London, b2 attack', 'A sharper answer to the London. Attack b2, the pawn its bishop left behind.'],
    ['ck-panov~w', 'Caro-Kann Panov', 'Trade on d5, then attack it again with c4.'],
    ['lon-kid~b', 'King’s Indian v London', 'Castle behind g6 and Bg7 first, then strike with c5.'],
    ['ck-two~w', 'Caro-Kann Two Knights', 'Bring both knights out before the d-pawn. Here Black gives up a bishop for one.'],
  ], bonus: [
    ['sic-d5~both', 'Sicilian 2...d5', 'White prepares d4, and Black hits the centre first.'],
    ['sic-nf6~both', 'Sicilian 2...Nf6', 'Black attacks e4, and White’s pawn moves on to attack the knight.'],
    ['ck-exch~both', 'Caro-Kann Exchange', 'The pawns are equal. See where each side puts its pieces.'],
    ['ck-class~both', 'Caro-Kann Classical', 'White chases the bishop, and Black keeps it safe.'],
    ['ck-panov~both', 'Caro-Kann Panov', 'White attacks d5, and Black aims at the lone pawn on d4.'],
    ['ck-two~both', 'Caro-Kann Two Knights', 'Black pins the knight, then gives up a bishop for it.'],
    ['lon-qb6~both', 'London, b2 attack', 'Black goes for b2, and White has an answer ready.'],
    ['lon-kid~both', 'London v King’s Indian', 'White’s London set-up against Black’s castle behind g6.'],
  ] },
];

const NAMES = Object.fromEntries(`
e4 e5 Nf3 Nc6 Bc4 = Italian Game
e4 e5 Nf3 Nc6 Bc4 h6 = Anti-Fried Liver Defence
e4 e5 Nf3 Nc6 Bc4 d6 = Paris Defence
e4 e5 Nf3 Nc6 Nc3 = Three Knights Opening
e4 e5 Nf3 Nc6 Nc3 Nf6 = *Four Knights Game
e4 e5 Bc4 = Bishop’s Opening
e4 e5 d4 = Centre Game
e4 e5 Nf3 Nc6 Bc4 Bc5 = *Giuoco Piano
e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 = *Giuoco Pianissimo
e4 e5 Nf3 Nc6 Bc4 Nf6 = Two Knights Defence
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 = Knight Attack
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 = 5...Na5 line
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 = Fried Liver Attack
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 = Traxler Counterattack
e4 e5 Nf3 Nc6 Bb5 = Ruy Lopez
e4 e5 Nf3 Nc6 Bb5 a6 = *Morphy Defence
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 = *Closed Ruy Lopez
e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 = *Chigorin Variation
e4 e5 Nf3 Nc6 d4 = Scotch Game
e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 = *Classical Variation
e4 e5 f4 = King’s Gambit
e4 e5 f4 exf4 = *King’s Gambit Accepted
e4 e5 f4 exf4 Nf3 d5 = Modern Defence
e4 e5 Nc3 = Vienna Game
e4 e5 Nc3 Nf6 f4 = Vienna Gambit
e4 e5 Qh5 = early queen attack
e4 e5 Nf3 Nf6 = Petrov Defence
e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 = Nimzowitsch Attack
e4 e5 Nf3 d6 = Philidor Defence
e4 e5 Nf3 d6 d4 exd4 = Exchange Variation
e4 c5 = Sicilian Defence
e4 c5 c3 = Alapin Variation
e4 c5 c3 d5 = 2...d5 line
e4 c5 c3 Nf6 = 2...Nf6 line
e4 c5 c3 Nc6 = 2...Nc6 line
e4 c5 c3 d6 = 2...d6 line
e4 c5 c3 e6 = 2...e6 line
e4 e6 = French Defence
e4 e6 d4 d5 e5 = Advance Variation
e4 d5 = Scandinavian Defence
e4 d6 = Pirc Defence
e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 = 150 Attack
e4 c6 = Caro-Kann Defence
e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 = *Classical Variation
e4 c6 d4 d5 e5 = Advance Variation
e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 = Short Variation
e4 c6 d4 d5 exd5 = Exchange Variation
e4 c6 d4 d5 exd5 cxd5 c4 = Panov Attack
e4 c6 Nc3 d5 Nf3 = Two Knights Variation
d4 d5 Bf4 = London System
d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6 = 5...Qb6 line
d4 d5 Bf4 Nf6 e3 Bf5 = 3...Bf5 line
d4 Nf6 Bf4 = London System
d4 Nf6 Bf4 g6 e3 Bg7 = King’s Indian set-up
d4 d5 c4 = Queen’s Gambit
d4 d5 c4 e6 = *Queen’s Gambit Declined
d4 d5 c4 e6 Nc3 Nf6 cxd5 = Exchange Variation
d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 = Tartakower Variation
d4 d5 c4 e6 Nf3 Nf6 g3 = Catalan Opening
d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4 = Open Catalan
d4 d5 c4 dxc4 = Queen’s Gambit Accepted
d4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 = *Classical Defence
d4 d5 c4 dxc4 e3 b5 = greedy 3...b5 line
d4 d5 c4 c6 = Slav Defence
d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 = *Czech Variation
`.trim().split('\n').map(l => l.split(' = ')));

// What to call a move that leaves the line being trained, where NAMES has nothing for that exact move.
const TURNS = Object.fromEntries(`
e4 = King’s Pawn Opening
d4 = Queen’s Pawn Opening
e4 e5 = Open Game
e4 e5 Nf3 = King’s Knight Opening
e4 e5 Nf3 Nc6 = King’s Knight Opening with 2...Nc6
e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 = line that allows the Fried Liver Attack
e4 c6 Nc3 = Two Knights Variation
e4 c6 d4 = main line of the Caro-Kann
e4 c6 d4 d5 Nc3 = Classical Variation
e4 c6 d4 d5 exd5 cxd5 Bd3 = Exchange Variation
d4 d5 = Closed Game
d4 Nf6 = Indian Defence
d4 d5 Bf4 c5 = London System with 2...c5
d4 d5 Bf4 Nf6 = London System with 2...Nf6
d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 = main line of the London System
d4 d5 c4 e6 Nf3 = Catalan Opening
d4 d5 c4 e6 Nc3 = main line of the Queen’s Gambit Declined
d4 d5 c4 e6 Nc3 Nf6 Bg5 = main line of the Queen’s Gambit Declined
`.trim().split('\n').map(l => l.split(' = ')));
// What to call the line being trained, from a given half-move on, where the next name on its road would
// mislead or give the move away.
const AIMS = Object.fromEntries(`
it-knights~b 6 = main line of the Knight Attack
e5-scholar 1 = defence to Scholar’s Mate
ck-panov~w 2 = Panov Attack
qd-london 1 = main answer to the London System
lon-qb6~b 1 = London line that attacks b2
lon-kid~b 1 = King’s Indian set-up
qd-main~w 4 = main line of the Queen’s Gambit Declined
`.trim().split('\n').map(l => l.split(' = ')).map(([k, name]) => [k.split(' ')[0], { from: +k.split(' ')[1], name }]));
// Which variation a wrong move goes into, and which one the line needs. sans: the line's moves; i: the move to find.
function turn(id, sans, i, san) {
  const at = n => sans.slice(0, n).join(' '), named = n => NAMES[at(n)]?.replace('*', '');
  const path = [...sans.slice(0, i), san].join(' '), played = TURNS[path] || NAMES[path]?.replace('*', '');
  let needed = AIMS[id]?.from <= i ? AIMS[id].name : '';
  for (let n = i + 1; !needed && n <= sans.length; n++) needed = named(n);
  for (let n = i; !needed && n > 0; n--) needed = named(n);
  return played && needed && played !== needed ? { played, needed } : null;
}

// Openings the player knows once their lesson is behind them. A lesson further along the journey that starts with one
// plays those moves by itself, on a page of their own, and links to that lesson. The longest one counts.
// Each is [moves, name, a lesson of the line that teaches them].
const KNOWN = [
  ['e4', 'King’s Pawn Opening', 'it-quiet'],
  ['e4 e5', 'Open Game', 'it-quiet'],
  ['e4 e5 Nf3', 'King’s Knight Opening', 'it-quiet'],
  ['e4 e5 Nf3 Nc6', 'King’s Knight Opening', 'it-quiet'],
  ['e4 e5 Nf3 Nc6 Bc4', 'Italian Game', 'it-quiet'],
  ['e4 e5 Nf3 Nc6 Bc4 Nf6', 'Two Knights Defence', 'it-knights'],
  ['e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', 'Two Knights Defence', 'it-knights'],
  ['e4 c5', 'Sicilian Defence', 'sic-nc6'],
  ['e4 c5 c3', 'Alapin Sicilian', 'sic-nc6'],
  ['e4 c6', 'Caro-Kann Defence', 'caro-w'],
  ['e4 c6 d4 d5', 'Caro-Kann Defence', 'caro-w'],
  ['e4 c6 d4 d5 exd5 cxd5', 'Caro-Kann Exchange', 'ck-exch'],
  ['d4', 'Queen’s Pawn Opening', 'qd-main'],
  ['d4 d5', 'Closed Game', 'qd-main'],
  ['d4 d5 c4', 'Queen’s Gambit', 'qd-main'],
  ['d4 d5 c4 e6', 'Queen’s Gambit Declined', 'qd-main'],
  ['d4 d5 c4 e6 Nc3 Nf6', 'Queen’s Gambit Declined', 'qd-main'],
  ['d4 d5 c4 dxc4 e3', 'Queen’s Gambit Accepted', 'qg-acc'],
  ['d4 d5 Bf4', 'London System', 'lon-main'],
  ['d4 d5 Bf4 Nf6 e3', 'London System', 'lon-main'],
  ['d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2', 'London System', 'lon-main'],
];

// The key for practising both sides of a line that has a lesson for each colour.
const bothKey = key => (key.w && key.b ? key.w.split('~')[0] + '~both' : '');

const Course = { bothKey, LEVELS, NAMES, TURNS, AIMS, KNOWN, turn };
globalThis.Course = Course;
