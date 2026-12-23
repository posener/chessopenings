// The order to learn in, and the names of the roads an opening splits into.
// LEVELS: one path each, lessons in order as [progress key, short label, why this one]. White and Black lessons
// take turns where they can, and practice of both sides ("~both") comes after both of its colours.
// NAMES: moves -> name. "*" marks a move that stays on the main line of its opening.
const LEVELS = [
  { name: 'First games', steps: [
    ['it-quiet', 'Italian, main line', 'The calm main line. Develop, castle, then prepare d4.'],
    ['e5-ital', 'Italian, main line', 'The same opening as White’s first lesson, seen from the other side.'],
    ['it-quiet~both', 'Italian, main line', 'Now find the moves of both sides. White prepares d4, and Black gets ready for it.'],
    ['e5-scholar', 'Stop Scholar’s Mate', 'The quick mate on f7 is the first trick to know. Stop it and gain time.'],
    ['it-knights', 'Two Knights', 'The Italian again, but Black brings the other knight out first. Now f7 can be attacked.'],
    ['qd-main', 'Queen’s Gambit', 'One solid answer to 1.d4. Hold d5, castle, then free the bishop.'],
    ['it-philidor', 'Philidor', 'Black protects e5 with a pawn. See how that gives White more space.'],
  ] },
  { name: 'An answer to everything', steps: [
    ['it-knights~b', 'Two Knights', 'Attack e4 with the knight, and learn what to do when White goes for f7.'],
    ['it-knights~both', 'Two Knights', 'White goes for f7, and Black gives a pawn to gain time.'],
    ['sic-d5', 'Sicilian 2...d5', 'Against 1...c5 you prepare d4 with c3. Here Black hits the centre at once.'],
    ['e5-scotch', 'Scotch', 'White opens the centre early. Put pressure on the knight that lands on d4.'],
    ['sic-nf6', 'Sicilian 2...Nf6', 'The same c3 plan, but Black attacks e4 with the knight, so the pawn moves on.'],
    ['qd-london', 'London', 'White’s bishop comes to f4. Hit the centre with c5 and meet that bishop with yours.'],
    ['french', 'French', 'Black blocks with e6 and d5. Take space with e5 and learn to hold d4.'],
    ['e5-ruy', 'Ruy Lopez', 'White presses the knight that protects e5. Learn when the threat is real.'],
    ['caro-w', 'Caro-Kann Advance', 'The same space idea as in the French, but Black’s bishop gets out first.'],
    ['qd-exch', 'Queen’s Gambit Exchange', 'White trades on d5 early. That opens the way for your light-squared bishop.'],
    ['scandi', 'Scandinavian', 'Black’s queen comes out early. Gain time by attacking it.'],
  ] },
  { name: 'Sharp lines', steps: [
    ['it-liver', 'Fried Liver', 'Punish one natural-looking mistake in the Two Knights.'],
    ['e5-kg', 'King’s Gambit', 'White offers a pawn on move two. Take it, then give it back to develop.'],
    ['it-traxler', 'Traxler', 'Black ignores the threat to f7 and counter-attacks. Learn the safe way to take.'],
    ['e5-vienna', 'Vienna Gambit', 'White prepares f4 first. Answer in the centre with d5.'],
    ['it-petrov', 'Petrov', 'Black attacks e4 instead of protecting e5. Learn how to answer the copy.'],
    ['lon-qb6~b', 'London, b2 attack', 'A sharper answer to the London. Attack b2, the pawn its bishop left behind.'],
    ['pirc', 'Pirc', 'Black lets you have the whole centre. Castle on the other side and attack.'],
    ['qd-catalan', 'Catalan', 'White’s bishop goes to g2. Take on c4 and gain time with a6 and b5.'],
  ] },
  { name: 'The London and the Caro-Kann', steps: [
    ['lon-main', 'London', 'One set-up that fits almost every reply to 1.d4.'],
    ['ck-exch', 'Caro-Kann Exchange', 'The simplest line first. Equal pawns, and your bishop gets out to g4.'],
    ['lon-bf5', 'London, copycat', 'Black copies your bishop move. See why the copy goes wrong.'],
    ['ck-adv', 'Caro-Kann Advance', 'White takes space with e5. Bring the bishop out, then attack d4 with c5.'],
    ['caro-w~both', 'Caro-Kann Advance', 'White takes space with e5, and Black attacks d4.'],
    ['lon-qb6', 'London, b2 attack', 'Black goes for b2, the pawn your bishop left behind.'],
    ['lon-qb6~both', 'London, b2 attack', 'Black goes for b2, and White has an answer ready.'],
    ['ck-class', 'Caro-Kann Classical', 'Take on e4 and attack the knight with your bishop at once.'],
    ['lon-kid', 'London v King’s Indian', 'Black castles behind g6 and Bg7. Keep a retreat ready for your bishop.'],
    ['ck-two', 'Caro-Kann Two Knights', 'White holds back the d-pawn. Pin the knight and trade for it.'],
    ['ck-panov', 'Caro-Kann Panov', 'White attacks d5 again. You get a target: the lone pawn on d4.'],
  ] },
  { name: 'The Queen’s Gambit family', steps: [
    ['qd-main~w', 'Queen’s Gambit', 'You offer the c-pawn to pull Black away from the centre. Black declines.'],
    ['qd-main~both', 'Queen’s Gambit', 'White presses d5, and Black holds it.'],
    ['qg-exch', 'Queen’s Gambit Exchange', 'You trade on d5 early, which fixes the pawns and makes your plan clear.'],
    ['qg-slav', 'Slav', 'Black supports d5 with the c-pawn, so the bishop on c8 stays free.'],
    ['qg-slav~b', 'Slav', 'The c6 idea against 1.d4. Support d5 and keep the bishop free.'],
    ['qg-slav~both', 'Slav', 'White presses d5, and Black supports it with c6.'],
    ['qg-acc', 'Queen’s Gambit Accepted', 'Black takes the pawn. See why White gets it back.'],
    ['qg-trap', 'Greedy ...b5', 'Black tries to keep the extra pawn. Learn how that loses material.'],
    ['qg-acc~b', 'Queen’s Gambit Accepted', 'Take the c-pawn, and develop while White wins it back.'],
    ['qg-acc~both', 'Queen’s Gambit Accepted', 'Black takes the pawn on c4, and White wins it back.'],
    ['qd-catalan~w', 'Catalan', 'Put the bishop on g2, where it looks through the whole centre.'],
    ['qd-catalan~both', 'Catalan', 'White’s bishop looks through the centre from g2, and Black takes on c4.'],
    ['lon-kid~b', 'King’s Indian v London', 'Castle behind g6 and Bg7 first, then strike with c5.'],
    ['lon-kid~both', 'London v King’s Indian', 'White’s London set-up against Black’s castle behind g6.'],
  ] },
  { name: 'More with 1...e5', steps: [
    ['e5-scotch~w', 'Scotch', 'Open the centre on move three instead of preparing d4.'],
    ['e5-scotch~both', 'Scotch', 'White opens the centre, and Black puts pressure on the knight on d4.'],
    ['it-petrov~b', 'Petrov', 'Attack e4 instead of protecting e5. Learn when to stop copying.'],
    ['it-petrov~both', 'Petrov', 'Both sides attack the other’s centre pawn. Order is everything here.'],
    ['e5-vienna~w', 'Vienna Gambit', 'Bring out the b1 knight, then push f4.'],
    ['e5-vienna~both', 'Vienna Gambit', 'White prepares f4, and Black hits the centre with d5.'],
    ['it-philidor~b', 'Philidor', 'Protect e5 with a pawn. Solid, but with less space.'],
    ['it-philidor~both', 'Philidor', 'White has more space, and Black stays solid.'],
    ['e5-kg~w', 'King’s Gambit', 'Give a pawn on move two to open the f-file and win the centre.'],
    ['e5-kg~both', 'King’s Gambit', 'White offers the f-pawn. Black takes it, then gives it back to develop.'],
    ['e5-ruy~w', 'Ruy Lopez', 'Put pressure on the knight that protects e5. There is more to know than in the Italian.'],
    ['e5-ruy~both', 'Ruy Lopez', 'White presses the knight on c6, and Black answers each threat in time.'],
  ] },
  { name: 'More against 1.e4', steps: [
    ['scandi~b', 'Scandinavian', 'Challenge e4 on move one. The queen comes out early, so learn where it is safe.'],
    ['scandi~both', 'Scandinavian', 'White gains time by attacking the queen, and Black finds it a safe square.'],
    ['ck-exch~w', 'Caro-Kann Exchange', 'The simplest answer to the Caro-Kann. Trade on d5 and develop.'],
    ['ck-exch~both', 'Caro-Kann Exchange', 'The pawns are equal. See where each side puts its pieces.'],
    ['french~b', 'French', 'Block with e6 and d5, then attack the base of White’s pawn chain on d4.'],
    ['french~both', 'French', 'White holds d4, and Black attacks it.'],
    ['ck-class~w', 'Caro-Kann Classical', 'Develop the knight instead of pushing e5, and chase Black’s bishop.'],
    ['ck-class~both', 'Caro-Kann Classical', 'White chases the bishop, and Black keeps it safe.'],
    ['sic-d5~b', 'Sicilian 2...d5', 'White answers the Sicilian with c3. Hit the centre before it is ready.'],
    ['sic-d5~both', 'Sicilian 2...d5', 'White prepares d4, and Black hits the centre first.'],
    ['ck-panov~w', 'Caro-Kann Panov', 'Trade on d5, then attack it again with c4.'],
    ['ck-panov~both', 'Caro-Kann Panov', 'White attacks d5, and Black aims at the lone pawn on d4.'],
    ['sic-nf6~b', 'Sicilian 2...Nf6', 'The same start, but you attack e4 and invite the pawn forward.'],
    ['sic-nf6~both', 'Sicilian 2...Nf6', 'Black attacks e4, and White’s pawn moves on to attack the knight.'],
    ['ck-two~w', 'Caro-Kann Two Knights', 'Bring both knights out before the d-pawn. Here Black gives up a bishop for one.'],
    ['ck-two~both', 'Caro-Kann Two Knights', 'Black pins the knight, then gives up a bishop for it.'],
    ['pirc~b', 'Pirc', 'Give White the centre, then attack it.'],
    ['pirc~both', 'Pirc', 'The kings castle on different sides, so both sides attack.'],
  ] },
];

const NAMES = Object.fromEntries(`
e4 e5 Nf3 Nc6 Bc4 = Italian Game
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

// The key for practising both sides of a line that has a lesson for each colour.
const bothKey = key => (key.w && key.b ? key.w.split('~')[0] + '~both' : '');

const Course = { bothKey, LEVELS, NAMES, TURNS, AIMS, turn };
globalThis.Course = Course;
