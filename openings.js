// The repertoire. After each move: {the problem before the move | why it was played | the position after it},
// with '| what else is often played here' after that where it helps. A lesson tells the move, why it was played and
// what the position is like now; the problem is only a hint in practice.
// Why and the position after are written about White and Black, never "you", as either side may be learning.
// The problem and what else is played reach only one side, so they may say "you". SPEC.md has all the rules.
// A note is needed once for each position; other lines that reach the same position by any order share it.
//
// <words:marks> ties words to a drawing. Marks, separated by commas:
//   f3!e5  the piece on f3 attacks e5        c6+e5  the piece on c6 protects or controls e5
//   b5^e8  b5 looks at e8 through one piece  f1-c4  a piece could go there (f1-c4-b3 for a route)
//   c8~f5  the same, with something in the way for now
//   @d4    an important square               !f7    a weak or loose square
// The problem and what else is played are checked against the position before the move, the other two parts against
// the position after it, and the plan against the final position. Run node check.js after any change.
//
// key: where progress is stored for each colour. Keep these stable. A colour without a key is not offered.
globalThis.OPENINGS = [
  {
    name: 'Italian Game', first: '1.e4 e5 2.Nf3 Nc6 3.Bc4',
    white: 'White brings the pieces out fast and points them at f7, the one square only Black’s king protects. Then c3 and d4 build a big centre.',
    black: 'Black matches White move for move, puts pressure on e4, and makes White spend time defending instead of attacking.',
    lines: [
      { name: 'Quiet main line', key: { w: 'it-quiet', b: 'e5-ital' },
        idea: { at: '3...Bc5',
          w: 'White’s bishop <looks at f7:c4!f7>, a square that <only the king protects:e8+f7>. White wants two pawns side by side in the centre: <c3 first:c2-c3>, then <d4:d2-d4>.',
          b: 'Black copies White: <the bishop on c5 looks at f2:c5!f2>, which <only White’s king protects:e1+f2>. Next, <the knight comes to f6 and hits e4:g8-f6-e4>, so White has to stop and protect it.' },
        moves: `e4 {The whole fight is about <the four centre squares:@d4,@e4,@d5,@e5>. Which pawn move gains space and opens the most lines? | White takes a share of <the centre:@d4,@e4,@d5,@e5> and opens lines for <the bishop:f1-c4> and <the queen:d1-h5>. | The pawn <controls d5 and f5:e4+d5,e4+f5>, and Black has to decide how to fight for the centre.}
        e5 {White has a pawn in <the centre:@d4,@e4,@d5,@e5>. Black needs a share of it too. | Black takes an equal share of <the centre:@d4,@e4,@d5,@e5> and opens lines for <the bishop:f8-c5> and <the queen:d8-h4>. | Each side has a pawn in the centre. Black's pawn <covers d4 and f4:e5+d4,e5+f4>, but <nothing protects it:!e5> yet.}
        Nf3 {<The e5 pawn:!e5> has no protector. Bring out a piece that attacks it. | The e5 pawn had no protector, so White brings out a knight that <attacks it:f3!e5>. | Black has to protect e5 or strike back. The knight also <watches d4:f3+d4>, and White is a step closer to <castling:e1~g1>.}
        Nc6 {<e5 is under attack:f3!e5>. Protect it with a piece that you want to develop anyway. | Black protects e5 with a piece that had to come out anyway. | Taking e5 would now cost White the knight. Black's knight also <covers d4:c6+d4>.}
        Bc4 {Which square is weakest in Black's camp? <Only the king protects f7:e8+f7>. | White points the bishop at <f7:c4!f7>, the weakest square in Black's camp: only the king protects it. | The bishop also <controls d5:c4+d5>, so it is hard for Black to push there. White is ready to <castle short:e1-g1>.}
        Bc5 {White has the same weak point: <only the king protects f2:e1+f2>. | Black develops the same way and takes aim at White's weak square, <f2:c5!f2>. | The bishop also <watches d4:c5+d4>, which makes it harder for White to build a big centre. | Black may also play 3...Be7 here. Then White can take the centre with 4.d4.}
        c3 {White wants a pawn on d4, but <Black covers that square three times:c5+d4,c6+d4,e5+d4>. Prepare it first. | White wants a second pawn in the centre, so the c-pawn gets ready to <support it:c3+d4>. | If White later <plays d4:d2-d4> and <Black takes:e5~d4>, <cxd4:c3~d4> keeps two pawns in the centre. The bishop also gets <a retreat on c2:c4-b3-c2>. | ++ Evans Gambit, 4.b4 [b 4.b4 Bxb4 5.c3 Ba5]: White may also try 4.b4, the Evans Gambit. Take the pawn with 4...Bxb4, and after 5.c3 step back with 5...Ba5.}
        Nf6 {White just spent a move on <a pawn:@c3>. Develop, and make it a threat. | White spent a move on a pawn, so Black develops with a threat: the knight <attacks e4:f6!e4>. | Nothing protects <e4:!e4> yet. ++ If White pushes 5.d4 [b 5.d4 exd4 6.cxd4 Bb4+]: If 5.d4 exd4 6.cxd4, Black gives check with 6...Bb4+ and keeps up the pressure.}
        d3 {<e4 is attacked and has no protector:f6!e4>. Protect it without blocking any piece. | White <protects e4:d3+e4> and opens a way out for <the other bishop:c1-g5>. | The push to d4 can wait. This slow build-up gave the line its name: the very quiet game.}
        d6 {Black wants a firm <centre:@d4,@e4,@d5,@e5>, and <one bishop is still shut in:@c8>. | Black protects <e5:d6+e5> and <the c5 bishop:d6+c5> with one move. | <The c8 bishop can come out:c8-g4>, and both sides have a solid centre.}
        O-O {<The centre:@d4,@e4,@d5,@e5> may open soon, and <the white king:@e1> is still in the middle. | The centre may open soon, so White moves <the king:@g1> to safety. | The king hides behind <three pawns:@f2,@g2,@h2>, and <the rook can move to e1:f1-e1> to support e4.}
        O-O {Black has the same worry: <the king:@e8> is still in the middle. | Black puts <the king:@g8> in the corner before the centre opens. | <f7 has two protectors:f8+f7,g8+f7>, so White's bishop cannot do much against it.}
        Re1 {White still wants <d4:@d4>. But the moment <the d3 pawn:@d3> moves, <e4:@e4> loses its protector. | White <protects e4 from behind:e1+e4>, so that the d-pawn is free to move. | Now White threatens 8.d4, which opens the centre and attacks <the c5 bishop:@c5>.}
        a6 {When White plays <d4:d3-d4>, <the c5 bishop:@c5> will be attacked. Give it a safe square to go back to. | Black makes <a retreat on a7:c5-a7> for the bishop before a pawn can attack it. | The bishop can step back and stay on the same diagonal. The pawn also <covers b5:a6+b5>, so <Bb5:c4-b5> would lose the bishop to <axb5:a6+b5>.}
        Bb3 {Black can chase <the c4 bishop:@c4> with <the knight:c6-a5> or <the b-pawn:b7-b5>. | White steps back before the bishop can be chased by <the knight:c6-a5> or <the b-pawn:b7-b5>. | The bishop still <aims at f7:b3!f7>, and if 8...Na5 comes, it can slide back with 9.Bc2.}
        Ba7 {<d4:d3-d4> would attack <the bishop:@c5>. Move it before that happens. | Black moves the bishop before d4 can attack it. | No white pawn can reach it, and it still <aims at f2:a7!f2>.}
        h3 {Before opening <the centre:@d4,@e4,@d5,@e5>, stop <Black's bishop from pinning the f3 knight to the queen:c8-g4>. | White stops <a black bishop coming to g4:c8-g4> and pinning <the f3 knight:@f3> to <the queen:@d1>. | Now <Bg4:c8-g4> would lose the bishop to <hxg4:h3+g4>. <The king also has an escape square on h2:@h2>, and d4 is coming.}`,
        plan: { w: 'Bring <the last knight to g3 by way of d2 and f1:b1-d2-f1-g3>, then open the centre <with d4:d3-d4>.', b: 'Trade off White\'s strong bishop <with Be6:c8-e6>, put <a rook on e8:f8-e8>, and play <d5:d6-d5> when it is safe.' } },
      { name: 'Two Knights: the f7 attack', key: { w: 'it-knights', b: 'it-knights~b' },
        idea: { at: '4.Ng5',
          w: 'White attacks f7 with <the bishop:c4!f7> and <the knight:g5!f7>, and <only the king protects it:e8+f7>. Black has to block the bishop with 4...d5, and then gives up a pawn to gain time: 5.exd5 Na5.',
          b: 'White’s <bishop:c4!f7> and <knight:g5!f7> both attack f7. Black blocks the bishop with 4...d5. After 5.exd5, Black does not take back yet but plays 5...Na5, which chases the bishop.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 {Black does not have to copy White. <The e4 pawn:!e4> has no protector. | Black does not copy White but counter-attacks: the knight <attacks e4:f6!e4>, which has no protector. | The price is that the knight blocks <the queen's line to g5:d8~g5>, so Black no longer covers that square.}
        Ng5 {<f7 is attacked once:c4!f7> and <only the king protects it:e8+f7>. What if a second piece joins in? | White adds a second attacker to <f7:c4!f7,g5!f7>, which only <the king protects:e8+f7>. | Now White threatens 5.Nxf7, attacking the queen and a rook. Moving a piece twice this early is usually poor, but here it is a real threat. | If White plays 4.d3 instead, develop with 4...Bc5. Against 4.d4, take with 4...exd4.}
        d5 {<f7 is attacked twice:c4!f7,g5!f7>. Protecting it with 4...Qe7 is not enough: 5.Bxf7+ wins the pawn with check. Cut one of the lines instead. | Black <shuts the bishop's line to f7:c4^f7> with a pawn that also <attacks the bishop:d5!c4>. | <The c8 bishop is free:c8-g4>, and <e4 is attacked too:d5!e4>.}
        exd5 {<The d5 pawn:@d5> blocks the bishop and <attacks it:d5!c4>. Remove it. | White takes the pawn that attacked the bishop, and is now a pawn up. | The d5 pawn <blocks White's own bishop:@d5>, but it <attacks the c6 knight:d5!c6>. Black gets time to attack.}
        Na5 {Taking back with 5...Nxd5 looks natural, but 6.Nxf7 <Kxf7:e8~f7> drags the king into the open. Black has a stronger move. | Taking back on d5 allows a sacrifice on <f7:@f7>, so Black <attacks the bishop:a5!c4> instead. | The bishop has to move, so the knight gains time on the edge. | Black can also try 5...Nd4, which you meet with 6.c3, or 5...b5, which you meet with 6.Bf1.}
        Bb5+ {<The bishop is attacked:a5!c4>. Move it so that Black loses time too. | White saves the bishop with <check:b5!e8>, so Black cannot use the move to attack. | Black has to deal with the check first, and White loses no time.}
        c6 {Black is in <check:b5!e8>. Block it with something useful. | Black blocks the check with a pawn that also <attacks the bishop:c6!b5>. | Both <the bishop:@b5> and <the d5 pawn:@d5> are attacked. Open lines suit Black, whose pieces come out faster.}
        dxc6 {<White's d5 pawn:@d5> is under attack, and so is <the bishop:c6!b5>. Use <the pawn:@d5> before it is lost. | White uses the d5 pawn before it is lost. | The pawn <attacks b7:c6!b7>, and after Black takes back, White stays one pawn ahead.}
        bxc6 {Take back in the way that also attacks <the bishop:@b5> again. | Black takes back in a way that <attacks the bishop again:c6!b5>. | <The b-file is open for the rook:a8-b8>, and each attack on the bishop gains Black a move.}
        Be2 {<The bishop is attacked again:c6!b5>. Find a quiet square that also helps <the king:@e1>. | White moves the attacked bishop to a quiet square that helps <the king:@e1>. | The bishop supports <f3 and g4:e2+f3,e2+g4>, and White can <castle short:e1-g1>.}
        h6 {<White's knight on g5:@g5> has no support. How can Black gain a move? | Black gains time by <attacking the g5 knight:h6!g5>, which nothing protects. | The knight has to move again, and every such move puts Black further ahead in development.}
        Nf3 {<The knight is attacked:h6!g5>. Where is it useful? | White pulls the attacked knight back to a square where it <attacks the e5 pawn:f3!e5>. | Black has to decide what to do about e5, and White still has to castle.}
        e4 {<The e5 pawn is attacked:f3!e5>. <A pawn:@e5> can step forward instead of being protected. | Instead of protecting e5, Black pushes the pawn and <attacks the knight:e4!f3>. | White has to answer that threat first. The pawn also takes space near <White's king:@e1>.}
        Ne5 {<The knight is attacked:e4!f3>. Going back would let Black take over the game. | White answers by jumping into the centre, so that the attacked knight makes threats of its own. | It <attacks c6 and f7:e5!c6,e5!f7>. <Black's knight on f6:@f6> blocks the f-pawn, so that pawn cannot chase it.}`,
        plan: { w: 'White is a pawn up. Hold the centre <with d4:d2-d4>, <castle:e1-g1>, and trade pieces: the fewer pieces on the board, the more the extra pawn counts.', b: 'Black\'s pieces are out faster, and that is worth the pawn. Attack <the e5 knight:@e5> <with Bd6:f8-d6>, <castle:e8~g8>, and point your pieces at White\'s king.' } },
      { name: 'Fried Liver: punishing 5...Nxd5', key: { w: 'it-liver' },
        idea: { at: '5...Nxd5',
          w: 'Black took back on d5 with the knight, and that leaves <f7:!f7> weak. <White’s knight:g5!f7> can take there: 6.Nxf7 Kxf7 7.Qf3+ pulls Black’s king out, and then the queen and <the bishop:c4!d5> both attack <d5:@d5>.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 {Black wants <the pawn on d5:!d5> back. | Black takes the d5 pawn back. It looks natural, but it is a mistake. | The knight stands <where the bishop attacks it:c4!d5>, and <f7 is weak:g5!f7> enough for a sacrifice.}
        Nxf7 {<f7 is attacked:g5!f7> and <only the king protects it:e8+f7>. What if <the king:@e8> is forced to take there? | White gives up a knight to drag <Black's king:@e8> into the open. | It <attacks the queen and a rook at once:f7!d8,f7!h8>, so it has to be taken, and that drags Black's king out.}
        Kxf7 {<Queen and rook are both attacked:f7!d8,f7!h8>, so the knight must go. | Black takes the knight, since the queen and a rook were both attacked. | Black is a knight up, but the king has left its shelter, and only <the d5 knight blocks the bishop:c4^f7>.}
        Qf3+ {<The knight on d5:@d5> is all that stands <between bishop and king:c4^f7>. Attack it with check. | White gives check with the queen and goes after the knight that shields the king. | <The king is in check:f3!f7>, and <the d5 knight is attacked twice:f3!d5,c4!d5>.}
        Ke6 {The king is in <check:f3!f7>, and <the knight is attacked twice:f3!d5,c4!d5>. If the king steps back with 7...Ke8, 8.Bxd5 wins the knight. | Black walks the king forward, because only from there can it <protect the knight:e6+d5>. | The knight is held, but the king stands in the centre, where White's pieces can reach it.}
        Nc3 {<The d5 knight:@d5> <cannot move:c4^e6>, because the bishop would then hit the king. A pinned piece is easy to attack. | White brings one more attacker against <the pinned knight:c4^e6>. | <Three pieces attack d5:c3!d5,c4!d5,f3!d5> against <two protectors:e6+d5,d8+d5>, and White threatens 9.Bxd5+.}`,
        plan: { w: 'There is no need to rush. Open the centre <with d4:d2-d4>, <castle:e1-g1>, and bring a rook to the e-file, <where Black\'s king stands:@e6>.' } },
      { name: 'Traxler: meeting 4...Bc5', key: { w: 'it-traxler' },
        idea: { at: '4...Bc5',
          w: 'Black leaves f7 unprotected and <looks at f2:c5!f2> instead. White takes on f7 with the bishop first, 5.Bxf7+, so that the king has to move and can no longer castle.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 {<f7 is attacked twice:c4!f7,g5!f7>. Black can block, or ignore it and hit back. | Black ignores the attack on f7 and counter-attacks <f2:c5!f2>. | <f7 is attacked twice:c4!f7,g5!f7>. If 5.Nxf7, Black answers 5...Bxf2+, a sharp line with risks for both sides.}
        Bxf7+ {White can take on <f7:@f7> with the knight or the bishop. Which one is safe, with <f2 under attack:c5!f2>? | White takes on <f7:@f7> with the bishop, and with check, so Black gets no time to attack <f2:@f2>. | Black's king will have to move and loses the right to castle.}
        Ke7 {The king is in <check:f7!e8>, and it cannot take, because <the knight protects the bishop:g5+f7>. | Black steps the king forward to <attack the bishop:e7!f7>. | The bishop has to move, but Black can no longer castle.}
        Bb3 {White has won a pawn. Now keep it, and bring <the bishop:@f7> to safety. | White moves the bishop to safety and keeps the pawn it won. | The bishop still <watches f7:b3+f7>, and White has an extra pawn and the <safer king:@e1>.}
        Rf8 {Black is a pawn down and needs active pieces. <The f-pawn is gone:@f7>, so the f-file is open. | Black is a pawn down and wants active play on the open f-file. | The rook <looks at f2:f8^f2> through <Black's own knight:@f6>. When that knight moves, f2 comes under fire.}
        O-O {<Black is lining up against f2:c5!f2,f8^f2>. Get <the king:@e1> out of <the centre:@d4,@e4,@d5,@e5>. | White moves the king out of the centre, away from the attack on f2. | <The rook and the king both protect f2:f1+f2,g1+f2>, so Black's attack has little to hit.}`,
        plan: { w: 'Develop calmly <with d3:d2-d3> and <Nc3:b1-c3>. You keep the extra pawn, and Black\'s king stays exposed.' } },
      { name: 'Anti-Fried Liver: meeting 3...h6', key: { w: 'it-h6' },
        idea: { at: '3...h6',
          w: '3...h6 stops White’s knight from coming to g5: <Ng5:f3-g5> would now lose it to <hxg5:h6+g5>. Black spent a move on that, so White opens the centre at once with 4.d4, while <the bishop still looks at f7:c4!f7>.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 h6 {White's bishop aims at <f7:c4!f7>, and <Ng5:f3-g5> could add a second attacker. How can Black stop that early? | Black takes <the g5 square:h6+g5> away from <White's knight:f3-g5> before it can go there. | Now <Ng5:f3-g5> would lose the knight to <hxg5:h6+g5>. | ++ Trap for 3...Nd4 [w 3...Nd4 4.Nxd4]: Black may also play 3...Nd4. Then 4.Nxe5 is a trap, as 4...Qg5 <attacks the knight and g2:g5!e5,g5!g2>. Play 4.Nxd4 instead.}
        d4 {Black spent a move on a pawn at the edge. How can White use the time? | Black spent a move at the edge of the board, so White opens <the centre:@d4,@e4,@d5,@e5> at once. | <e5 is attacked twice:d4!e5,f3!e5> and <protected once:c6+e5>, and <the c1 bishop:c1-f4> is free.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:c6+e5>. How does Black avoid losing a pawn? | Black takes <on d4:@d4> first, so that no pawn is lost. | White takes back next, and <the centre:@d4,@e4,@d5,@e5> is open for the pieces. | If Black plays 4...d6 instead, simply develop with 5.Nc3.}
        Nxd4 {<Black has a pawn on d4:!d4>. Which piece takes it back best? | White takes the pawn back with the knight, which stands well in <the centre:@d4,@e4,@d5,@e5>. | <The knight:@d4> covers <b5 and f5:d4+b5,d4+f5>, and White has <the only pawn in the middle:@e4>.}
        Nxd4 {<White's knight on d4:@d4> stands in the middle. Can Black trade it off? | Black trades knights, so that White has one attacking piece less. | Only <White's queen:d1-d4> can take back. | ++ Against 5...Bc5 [w 5...Bc5 6.Bxf7+ Kxf7 7.Qh5+ Kf8 8.Qxc5+]: If 5...Bc5 instead, 6.Bxf7+ Kxf7 7.Qh5+ Kf8 8.Qxc5+ wins the bishop back and keeps an extra pawn.}
        Qxd4 {<Black has a knight on d4:!d4>. Win it back. | White takes back with the queen, which lands in <the middle:@d4,@e4,@d5,@e5> of the board. | <The queen:@d4> eyes <g7:d4!g7>, so <the f8 bishop:f8+g7> has to stay and guard it.}
        d6 {<White's queen:@d4> looks at <g7:d4!g7> and rules the middle. How can Black start to get pieces out? | Black makes a solid pawn move that opens a way for <the c8 bishop:c8-e6>. | <The pawn:@d6> takes <c5 and e5:d6+c5,d6+e5> away from White's pieces. | If 6...Nf6 instead, 7.e5 attacks the knight. If 6...c5, 7.Qd5 threatens mate on <f7:!f7> and attacks <c5:@c5>.}
        Nc3 {<The b1 knight:@b1> is still at home. Which square supports the centre from there? | White develops and <protects e4:c3+e4>. | <Knight and queen both protect e4:c3+e4,d4+e4>, and <the c1 bishop:@c1> comes next.}
        Nf6 {Black is behind in development. Which piece can come out with a threat? | Black develops and <attacks e4:f6!e4>. | <White's knight and queen protect e4:c3+e4,d4+e4>, so White can keep developing.}
        Bf4 {<The c1 bishop:@c1> is still at home. Where does it put the most pressure? | White brings the bishop out to press on <d6:f4!d6>, the pawn that holds Black's game together. | With the bishop out, White can <castle long:e1-c1> next.}
        Be7 {<Black's king:@e8> wants to leave the middle. Which piece stands in the way? | Black is free to move this bishop, as <the f6 knight:@f6> now blocks <the queen's line to g7:d4^g7>. | Black can <castle:e8-g8> on the next move.}
        O-O-O {<The king:@e1> and <the a1 rook:@a1> can both be put to better use with one move. Which side? | White castles long, which also brings a rook to the d-file. | <Queen, bishop and rook all press on d6:d4!d6,f4!d6,d1^d6>, and White is ahead in development.}`,
        plan: { w: 'Once Black <castles:e8-g8>, push <the h-pawn:h2-h4> toward the king, and look for <e5:e4-e5> to open the centre.' } },
      { name: 'Paris Defence: meeting 3...d6', key: { w: 'it-d6' },
        idea: { at: '3...d6',
          w: 'Black protects e5 with <the d6 pawn:d6+e5>, but that pawn shuts in <the f8 bishop:f8~c5>. White has more room, and strikes in the centre at once with 4.d4.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 d6 {How can Black hold <e5:@e5> with a pawn and let a bishop out at the same time? | Black <protects e5 with a pawn:d6+e5> and opens a way for <the c8 bishop:c8-g4>. | <The pawn:@d6> shuts in <the f8 bishop:@f8>, so Black has less room but a solid position.}
        d4 {Black played quietly. What is the best way to take more room? | White takes <the centre:@d4,@e4,@d5,@e5> while Black is not ready to fight for it. | <e5 is attacked twice:d4!e5,f3!e5>, and <the c1 bishop:c1-g5> is free.}
        Bg4 {<e5 is attacked twice:d4!e5,f3!e5>. How can Black hold back one of the attackers? | Black pins <the f3 knight:@f3>, one of the attackers of e5, to <the queen:@d1>. | If <the knight moves:g4^d1>, the bishop can take the queen. | If 4...exd4 instead, take back with 5.Nxd4, much as against 3...h6.}
        h3 {<The knight is pinned:g4^d1>. How can White make the bishop decide? | White asks the bishop at once whether to trade or to step back. | <The pawn attacks the bishop:h3!g4>, which has to take <on f3:g4-f3> or move away.}
        Bxf3 {<The bishop is attacked:h3!g4>. Trade it or keep it? | Black gives up the bishop for the knight, which was fighting for <e5:@e5>. | <White's queen:d1-f3> takes back next. | ++ Against 5...Bh5 [w 5...Bh5 6.g4 Bg6 7.d5]: If 5...Bh5 instead, play 6.g4 Bg6 7.d5, and <the c6 knight has to leave:d5!c6>.}
        Qxf3 {<The bishop on f3:!f3> took a knight. Which piece takes back best? | White takes back with the queen, which lines up with <the bishop:@c4> against f7. | <Queen and bishop both attack f7:f3!f7,c4!f7>, so White threatens 7.Qxf7, checkmate.}
        Nf6 {White threatens <mate on f7:f3!f7,c4!f7>. How can Black stop it and develop? | Black brings out a knight that blocks <the queen's line to f7:f3~f7>. | The mate threat is gone, and <the knight also attacks e4:f6!e4>. | Taking the pawn with 6...Nxd4 is a mistake: White mates with 7.Qxf7.}
        d5 {<The c6 knight:@c6> presses on the centre. How can White push it back and gain space? | White pushes the pawn to chase the knight and take more room. | <The pawn attacks the knight:d5!c6>, which has to move.}
        Ne7 {<The knight is attacked:d5!c6>. Which square keeps it useful? | Black moves the knight to e7, from where it can go <on to g6:e7-g6>. | <Both black knights look at d5:e7!d5,f6!d5>.}
        Nc3 {<Two black knights look at d5:e7!d5,f6!d5>. Which developing move helps that pawn? | White develops the last knight and protects <d5 and e4:c3+d5,c3+e4>. | <d5 has three protectors:c3+d5,c4+d5,e4+d5>, and <the c1 bishop:c1-e3> comes next.}`,
        plan: { w: 'Black has little room. Finish with <Be3:c1-e3> and <castle:e1-g1>, then push <a4:a2-a4> to take space on the queenside.' } },
    ],
  },
  {
    name: 'Other 1.e4 e5 openings', first: 'Ruy Lopez, Scotch, King’s Gambit, Vienna, Petrov, Philidor, Four Knights, Bishop’s Opening, Centre Game',
    white: 'White goes after the e5 pawn, directly or by removing what protects it, and tries to get d4 in.',
    black: 'Black protects e5 or hits back at e4, develops quickly, and gives a pawn back when that frees the pieces.',
    lines: [
      { name: 'Ruy Lopez', key: { w: 'e5-ruy~w', b: 'e5-ruy' },
        idea: { at: '3.Bb5',
          w: 'White’s bishop <attacks the knight on c6:b5!c6>, and that knight <protects e5:c6+e5>. White cannot win the e5 pawn yet, but the threat stays. Later, <c3:c2-c3> and <d4:d2-d4> take the centre.',
          b: 'White’s bishop <attacks the knight:b5!c6> that <protects e5:c6+e5>. With 3...a6, Black makes the bishop choose between taking the knight and stepping back. Then Black keeps e5 protected and develops.' },
        moves: `e4 e5 Nf3 Nc6 Bb5 {<e5:!e5> is held by <one knight:c6+e5>. Put pressure on the protector. | Only one knight holds e5, so White <attacks that knight:b5!c6>. | Now, if the knight ever leaves, <nothing else protects e5:f3!e5>. The Ruy Lopez is over 400 years old and still popular.}
        a6 {White's bishop <attacks the knight:b5!c6>. Make the bishop decide right away. | Black <attacks the bishop:a6!b5> to make White decide at once. | Taking <the knight:b5!c6> would not win a pawn yet, as Black would get it back. ++ Why 4.Bxc6 wins no pawn [b 4.Bxc6 dxc6 5.Nxe5 Qd4 6.Nf3 Qxe4+]: If 4.Bxc6 dxc6 5.Nxe5, then 5...Qd4 <forks the knight and e4:d4!e5,d4!e4>. After 6.Nf3 Qxe4+, Black has the pawn back. | If Black plays 3...Nf6 instead, the answer is 4.O-O. Against 3...Bc5, play 4.c3 and then d4.}
        Ba4 {<The bishop is attacked:a6!b5>. Move it, but keep the pressure. | White keeps the bishop and steps back along the same diagonal. | It still <attacks the c6 knight:a4!c6>, so the pressure on e5 remains.}
        Nf6 {<The e4 pawn:!e4> has no protector. | Black develops with a threat: the knight <attacks e4:f6!e4>. | <e4 has no protector:!e4>, and only the f8 bishop stands between Black and <castling:e8~g8>.}
        O-O {<e4 is attacked:f6!e4>. But if Black takes it, the e-file opens right in front of <Black's king:@e8>. | White leaves <e4:@e4> open on purpose and gets the king safe first. | Black can take <the e4 pawn:f6!e4>, but White wins a pawn back. ++ 5...Nxe4, with 6.Re1 [wb 5...Nxe4 6.Re1 Nc5 7.Bxc6 dxc6 8.Nxe5]: If 5...Nxe4, 6.Re1 <attacks the knight:e1!e4>, and after 6...Nc5 7.Bxc6 dxc6 8.Nxe5, White has the pawn back.}
        Be7 {The e-file can open at any moment, and <the king:@e8> is still standing on it. | Black gets ready to castle and <shields the king:@e7,@e8> on the e-file. | Black can <castle:e8-g8> next. e7 is a modest square for the bishop, but a safe one. | ++ 5...Nxe4, with 6.d4 [w 5...Nxe4 6.d4 b5 7.Bb3 d5 8.dxe5]: If Black takes the pawn with 5...Nxe4 instead, play 6.d4. After 6...b5 7.Bb3 and 7...d5, 8.dxe5 gives you the pawn back.}
        Re1 {<e4 is still attacked:f6!e4>. Now it needs a real protector. | White <protects e4:e1+e4> with the rook. | Now White threatens to take <the knight that guards e5:a4!c6> and win <the pawn:f3!e5>. ++ The threat of 7.Bxc6 [w 6...h6 7.Bxc6 dxc6 8.Nxe5]: White threatens 7.Bxc6 dxc6 8.Nxe5, winning a pawn, and 8...Qd4 would not win it back, because <e4 is held:e1+e4>.}
        b5 {White threatens 7.Bxc6 <dxc6:d7~c6>, and then 8.Nxe5 wins a pawn. Stop it. | Black stops the threat to e5 by <attacking the bishop:b5!a4>. | <The bishop's line to the knight is broken:a4^c6>, and Black has space on the queenside.}
        Bb3 {<The bishop is attacked:b5!a4>. Is there another good diagonal for it? | White saves the bishop on a diagonal that <aims at f7:b3!f7>. | This is White's best piece in the Ruy Lopez, and <the rook still holds e4:e1+e4>.}
        d6 {<e5 is attacked:f3!e5> and only a knight holds it. <The c8 bishop:@c8> is shut in too. | Black <protects e5:d6+e5> with a pawn, which is steadier than a knight. | <The c8 bishop can come out:c8-g4>, and the c6 knight is free to move.}
        c3 {White wants to play <d4:@d4>. Also, <Na5:c6-a5> would attack <the bishop:@b3>, which needs a square to go to. | White gets ready for d4 and makes <a retreat on c2:b3-c2> for the bishop. | The pawn also <keeps Black's knight out of b4 and d4:c3+b4,c3+d4>: after <Nb4:c6-b4> or <Nd4:c6-d4>, it would take it.}
        O-O {White is about to open the centre <with d4:d2-d4>. <The king:@e8> should leave first. | Black moves <the king:@g8> to safety before White opens the centre. | <f7 has two protectors:f8+f7,g8+f7>, so White can hardly attack it.}
        h3 {White wants <d4:@d4>, but <a bishop on g4:c8-g4> would pin <the f3 knight:@f3>, which supports it, to <the queen:@d1>. | White stops <a black bishop coming to g4:c8-g4> and pinning <the f3 knight:@f3> to <the queen:@d1>. | Now <Bg4:c8-g4> would lose the bishop to <hxg4:h3+g4>, so d4 can come with full support.}
        Na5 {<White's best piece is the b3 bishop:b3!f7>. | Black goes after White's best piece and <attacks the b3 bishop:a5!b3>. | <The c-pawn is free to advance:c7-c5>. The knight will not stay on the edge for long.}
        Bc2 {<The bishop is attacked:a5!b3>. White wants to keep it. | White keeps the bishop, and on c2 it <protects e4:c2+e4>. | It <lines up with h7:c2^h7> behind that pawn. Once the e4 pawn moves or is traded, the bishop attacks h7.}
        c5 {Black needs space and more control of <d4:@d4>. | Black takes space on the queenside and gets more control of <d4:@d4>. | <Two pawns cover d4:c5+d4,e5+d4>, and <the queen has a good square on c7:d8-c7>. Strong players have used this set-up for over 100 years.}`,
        plan: { w: 'Open the centre <with d4:d2-d4>, then bring <the b1 knight to the kingside by way of d2 and f1:b1~d2~f1~g3>.', b: 'Support e5 with <the queen on c7:d8-c7>, keep <your grip on d4:c5+d4,e5+d4>, and use your queenside space.' } },
      { name: 'Scotch', key: { w: 'e5-scotch~w', b: 'e5-scotch' },
        idea: { at: '3.d4',
          w: 'White attacks e5 twice at once, with <the d4 pawn:d4!e5> and <the knight:f3!e5>, and Black has <only one defender:c6+e5>. The centre opens early, so White’s pieces get open lines.',
          b: 'White attacks e5 with <the pawn:d4!e5> and <the knight:f3!e5>. Black takes with 3...exd4, and after 4.Nxd4 attacks that knight with 4...Bc5.' },
        moves: `e4 e5 Nf3 Nc6 d4 {White can open <the centre:@d4,@e4,@d5,@e5> right away. | White opens <the centre:@d4,@e4,@d5,@e5> at once. | <e5 is attacked twice:d4!e5,f3!e5>, and <the c1 bishop:c1-g5> is free.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:c6+e5>. White threatens to win it with 4.dxe5. | Black takes the d4 pawn before losing the one on e5. | White will take back, so neither side stays a pawn up, and the centre is open for the pieces.}
        Nxd4 {White gave up <a pawn:@d4> for a moment. Take back with a piece that likes <the centre:@d4,@e4,@d5,@e5>. | White takes the pawn back with a knight that likes <the centre:@d4,@e4,@d5,@e5>. | It <watches b5 and f5:d4+b5,d4+f5>, and White has <the only centre pawn:@e4>, the point of this opening. | If White plays 4.Bc4 instead, develop with 4...Nf6.}
        Bc5 {<The d4 knight:@d4> is <protected only by the queen:d1+d4>. Put pressure on it while you develop. | Black develops with a threat to <the d4 knight:@d4>, which only the queen protects. | <Two pieces attack it:c5!d4,c6!d4>, so White has to respond. | ++ Against 4...Nf6 [w 4...Nf6 5.Nxc6 bxc6 6.e5]: If Black plays 4...Nf6 instead, take the knight with 5.Nxc6 bxc6 and then push 6.e5, <attacking the knight on f6:e5!f6>.}
        Be3 {<The knight is attacked twice:c5!d4,c6!d4> and <protected once:d1+d4>. | White adds <a second protector to d4:e3+d4>. | White also threatens to <take on c6:d4!c6> and then win <the c5 bishop:e3^c5>. ++ The threat of 6.Nxc6 [w 5...h6 6.Nxc6 bxc6 7.Bxc5]: White threatens 6.Nxc6 bxc6 7.Bxc5, winning a bishop.}
        Qf6 {<d4:@d4> is balanced, two against two. Can Black add one more? | Black brings a <third attacker to d4:f6!d4,c5!d4,c6!d4>, and the queen also <protects the c6 knight:f6+c6>. | Now Black threatens to win a piece on <d4:!d4>. An early queen is risky, but this one has a real threat. ++ The threat of 6...Bxd4 [b 6.h3 Bxd4 7.Bxd4 Nxd4]: Black threatens 6...Bxd4 7.Bxd4 Nxd4, winning a piece.}
        c3 {<Three pieces attack d4:f6!d4,c5!d4,c6!d4>, and only two protect it. | White adds <a third protector to d4:c3+d4,e3+d4,d1+d4>. | It is three against three. The pawn also <covers b4:c3+b4>, so <Nb4:c6-b4> would lose the knight to <cxb4:c3+b4>.}
        Nge7 {The queen took <the knight's usual square, f6:g8~f6>. It still has to come out somewhere. | The queen took <the knight's usual square, f6:@f6>, so the knight comes out to e7. | It <protects the c6 knight:e7+c6>, and Black can <castle:e8-g8>.}
        Bc4 {White's <d4:@d4> is holding. Now <the f1 bishop:@f1> and <the king:@e1> need attention. | The d4 knight is safe for now, so White brings the bishop out to <aim at f7:c4!f7>. | White can <castle short:e1-g1> and get the king out of the centre.}
        Ne5 {<The bishop on c4:!c4> has no protector. | Black <attacks the bishop on c4:e5!c4>, which has no protector. | The knight stands on a strong central square, and <the queen protects it:f6+e5>.}
        Be2 {<The bishop is attacked:e5!c4>. Where does it help <the king:@e1>? | White moves the attacked bishop to a square that helps <the king:@e1>. | It <covers f3 and g4:e2+f3,e2+g4>, so <Nf3+:e5-f3> or <Ng4:e5-g4> would lose <the knight:@e5>. White can castle next.}
        Qg6 {White is about to <castle:e1-g1>. Find a target first. | Black moves the queen to <attack e4 and g2 at once:g6!e4,g6!g2>. | White has to deal with both threats.}`,
        plan: { w: '<Castle:e1-g1>, even if Black then plays 9...Qxe4. White chases the queen with 10.Nd2, and the time gained is worth more than the pawn.', b: '<Castle:e8-g8> first and support the knight <with d6:d7-d6>. Taking the pawn <with Qxe4:g6-e4> too early loses time, because <Nd2:b1-d2> chases the queen.' } },
      { name: 'King’s Gambit', key: { w: 'e5-kg~w', b: 'e5-kg' },
        idea: { at: '2.f4',
          w: 'White offers <the f4 pawn:f4!e5> to pull <Black’s e5 pawn:e5!f4> out of the centre. If Black takes it with 2...exf4, White can put <a second pawn on d4:d2-d4>, next to <e4:@e4>.',
          b: 'White offers a pawn. Black accepts it with 2...exf4, and is ready to give it back with <d5:d7-d5> later, to get the pieces out fast.' },
        moves: `e4 e5 f4 {<Black's e5 pawn:@e5> holds the centre. Can White pull it away? | White offers the f-pawn to pull <Black's e5 pawn:@e5> out of the centre. | The pawn <attacks e5:f4!e5>. If Black takes, White can build <a big centre:@d4,@e4>, but <the king loses some cover:!f2>.}
        exf4 {<e5 is attacked:f4!e5>, and the attacker is a free pawn. | Black takes the pawn, as e5 was attacked. | Black is a pawn up and threatens <check on h4:d8-h4>. | Against 2...d5, take with 3.exd5. ++ Trap for 2...Bc5 [w 2...Bc5 3.Nf3]: Black can also decline with 2...Bc5. Then do not take on e5: 3.fxe5 loses to 3...Qh4+, as the queen <hits the king and the e4 pawn:h4!e1,h4!e4>. Play 3.Nf3 instead, which <covers h4:f3+h4>.}
        Nf3 {Black threatens 3...Qh4+, and White's king would have to walk out <to e2:e1-e2>. | White develops and stops the check by <covering h4:f3+h4>. | The knight also <watches d4:f3+d4>, and White has a pawn to win back. | If White plays 3.Bc4 instead, strike back with 3...d5 as well.}
        d5 {Black is a pawn up but has no piece out yet. Give something back to free your pieces. | Black gives the pawn back to get the pieces out quickly. | The pawn <attacks e4:d5!e4>, and <the c8 bishop is free:c8-g4>. Fast development is a good answer to a gambit.}
        exd5 {<e4 is attacked:d5!e4>. | White takes the pawn that attacked e4. | <The e-file is open:@e3,@e4,@e5,@e6>, so both kings need care.}
        Nf6 {<The pawn on d5:!d5> is loose. But after 4...Qxd5, 5.Nc3 would chase the queen around the board. | Black develops and <attacks d5:f6!d5> with the knight, not the queen. | Nothing protects <the d5 pawn:!d5>. A queen taking it would have been chased by Nc3.}
        Bc4 {<d5 is attacked twice:f6!d5,d8!d5> and nothing protects it. | White <protects d5:c4+d5> and develops. | White is ready to <castle short:e1-g1>, and the d5 pawn is held.}
        Nxd5 {d5 has <two attackers:f6!d5,d8!d5> against <one protector:c4+d5>. | Black takes the d-pawn back and is a pawn up again. | The knight also <protects the f4 pawn:d5+f4> that White wants back.}
        O-O {The e-file is open and <the king:@e1> is standing on it. | White gets <the king:@g1> off the open e-file. | <The rook lines up with the f4 pawn:f1^f4> behind <the knight:@f3>.}
        Be7 {Now <Black's king:@e8> is the one on the open file. | Black <shields the king:@e7,@e8> on the open e-file. | Black is ready to <castle:e8-g8>.}
        Bxd5 {One knight does a lot for Black: it <holds f4:d5+f4>. | White trades the bishop for <the knight:@d5> that holds f4. | <f4 has lost a protector:!f4>. Giving a bishop to remove a key defender is a fair trade.}
        Qxd5 {Take back, or Black is a piece down. | Black takes back, or White would be a piece ahead. | <The queen:@d5> stands early in the centre, where she can be attacked, but Black keeps <both bishops:@c8,@e7>.}
        Nc3 {<Black's queen:@d5> is out early. Develop by attacking her. | White develops by <attacking the queen:c3!d5>. | White gains a move while bringing out a piece.}
        Qd8 {<The queen is attacked:c3!d5>. Is there anything for her to do out there? | Black takes the queen home, away from the attack. | That cost a move, but Black has no weak squares, and the position is solid.}
        d4 {White needs <the c1 bishop:@c1> in the game. | White takes <the centre:@d4,@e4,@d5,@e5> and opens the way for the c1 bishop. | The bishop <attacks f4:c1!f4>, and White threatens to win the pawn back with 10.Bxf4.}
        O-O {<f4 is going to fall:c1!f4>. Use the time for <the king:@e8>. | Black gets <the king:@g8> safe, as the f4 pawn cannot be held. | White can play 10.Bxf4 with equal material, and the position is balanced.}`,
        plan: { w: 'Take back <the f4 pawn:c1-f4>, then use the open e-file <with the rook:f1-e1>.', b: 'Let <f4:@f4> go. Develop <the bishop to g4:c8-g4> and <the knight to c6:b8-c6>, and put pressure on <d4:@d4>.' } },
      { name: 'Vienna Gambit', key: { w: 'e5-vienna~w', b: 'e5-vienna' },
        idea: { at: '3.f4',
          w: '<The knight on c3:c3+e4> protects e4 first, and then <the f4 pawn:f4!e5> attacks e5. White wants to push Black back and hold the centre.',
          b: 'White attacks e5 with <the f4 pawn:f4!e5>. Black does not take it, but strikes back in the centre with 3...d5. After 4.fxe5, <the knight takes on e4:f6!e4>.' },
        moves: `e4 e5 Nc3 {White wants to play <f4:@f4>, but first <the e4 pawn:!e4> should be safe. | White <protects e4:c3+e4> before pushing the f-pawn. | The knight also <watches d5:c3+d5>, and f4 would be a King's Gambit with e4 already safe.}
        Nf6 {Black wants to push <d5:@d5>, and needs support for it. | Black develops and gets <support ready for d5:f6+d5>. | The knight <attacks e4:f6!e4>, which the c3 knight protects. | If Black plays 2...Nc6 instead, simply develop with 3.Bc4.}
        f4 {<e4 is protected:c3+e4>, so White can afford to attack. | With e4 protected, White strikes at <e5:f4!e5> with the f-pawn. | Black has to decide how to answer, and White hopes to open the f-file. | If White plays 3.Bc4 instead, a safe reply is 3...Nc6.}
        d5 {If 3...exf4, 4.e5 attacks <the knight:@f6>. Strike in <the centre:@d4,@e4,@d5,@e5> instead. | Instead of taking on f4, Black hits back in <the centre:@d4,@e4,@d5,@e5>. | <e4 is attacked twice:d5!e4,f6!e4>, and <the c8 bishop is free:c8-g4>.}
        fxe5 {<e5 can be taken:f4!e5>, and that hits something. | White takes on e5 and with the same move <attacks the knight:e5!f6>. | The knight has to move, and White has gained space.}
        Nxe4 {<The knight is attacked:e5!f6>. Forward is better than back. | Black moves the attacked knight forward and takes a pawn. | It is <protected by the d5 pawn:d5+e4> and <attacks c3:e4!c3>. It is Black's best piece.}
        Nf3 {<White's f-pawn is gone:@f2>, so Black threatens 5...Qh4+. After 6.g3, 6...Nxg3 takes a pawn and attacks <the rook:@h1>. | White develops, <protects e5:f3+e5> and <covers h4:f3+h4>. | The check on h4 is stopped: <Qh4+:d8-h4> would lose the queen to <Nxh4:f3+h4>.}
        Be7 {<Black's king:@e8> should leave <the centre:@d4,@e4,@d5,@e5>. | Black brings out the last kingside piece so that the king can leave the centre. | Black can <castle:e8-g8> on the next move.}
        d4 {<The e5 pawn:@e5> is White's most important pawn. Support it. | White supports <the e5 pawn:@e5>, White's most important pawn. | <d4 protects e5:d4+e5>, and <the c1 bishop:c1-f4> is free.}
        O-O {One move makes <the king:@e8> safe. | Black gets <the king:@g8> to safety. | <The knight on e4:@e4> is strong, and Black has a good game.}`,
        plan: { w: 'Challenge the knight <with Bd3:f1-d3>, then <castle:e1~g1>.', b: 'Keep or trade <the e4 knight:@e4>, then attack White\'s centre <with c5:c7-c5> or <f6:f7-f6>.' } },
      { name: 'Stopping Scholar’s Mate', key: { b: 'e5-scholar' },
        idea: { at: '3.Bc4',
          b: 'White’s <queen:h5!f7> and <bishop:c4!f7> both aim at f7, which <only the king protects:e8+f7>. White threatens 4.Qxf7, checkmate. Black stops it with 3...g6, and then gains time by chasing the two pieces.' },
        moves: `e4 e5 Qh5 {White hopes for a fast checkmate on <f7:@f7>. | White hopes for a quick mate: the queen <attacks e5:h5!e5> and <aims at f7:h5!f7>. | A queen out this early can be chased. | White may also start with 2.Bc4. Then 2...Nf6 stops the queen from coming to h5.}
        Nc6 {<Two pawns are attacked:h5!e5,h5!f7>. <The king protects f7:e8+f7>, but <nothing protects e5:!e5>. | Black develops and <protects e5:c6+e5>. | White's idea against f7 is a simple trap, not a strong attack.}
        Bc4 {White needs a second attacker on <f7:h5!f7>. | White adds a second attacker on <f7:h5!f7,c4!f7>. | Now White threatens 4.Qxf7, checkmate.}
        g6 {White threatens <mate on f7:h5!f7,c4!f7>. Block it, and gain time doing it. Careful: 3...Nf6 attacks the queen too, but it allows 4.Qxf7, checkmate. | Black closes the queen's line to f7 with a pawn that also <attacks her:g6!h5>. | White's queen has to move again, and Black has gained time.}
        Qf3 {<The queen is attacked:g6!h5>. White looks for another way to <f7:@f7>. | White pulls the queen back to a square that <aims at f7:f3!f7> once more. | <Queen and bishop both attack f7:f3!f7,c4!f7>, so White threatens 5.Qxf7, checkmate.}
        Nf6 {<The mate threat is back:f3!f7,c4!f7>: White wants 5.Qxf7, checkmate. Block the line again, with a useful piece. | Black develops and <blocks the queen's line to f7:f3~f7>. | The mate threat is gone, and White has moved the queen twice for nothing.}
        Ne2 {Black would like to play <Nd4:c6-d4> and attack <the queen:@f3>. | White develops the knight behind the queen, which sits on <f3:@f3>, the knight's usual square. | The knight <covers d4:e2+d4>, so a black knight cannot safely jump there to hit the queen.}
        Bg7 {<The g-pawn moved:@g6>, so <the dark squares near the king:!f6,!h6> need a guard. | After moving the g-pawn, Black needs a guard for <f6 and h6:g7+f6,g7+h6>. | The bishop guards them from the long diagonal, and Black can <castle:e8-g8>.}
        d3 {White's <c1 bishop:@c1> has no way out. | White <protects e4:d3+e4> and frees <the c1 bishop:c1-g5>. | White's centre is solid, and the last pieces can come out.}
        d6 {<Black's c8 bishop:@c8> is the last piece shut in. | Black opens a way out for the c8 bishop. | Soon <the bishop can go to g4 and attack the queen:c8-g4>.}`,
        plan: { b: 'Chase the queen <with Bg4:c8-g4> and the bishop <with Na5:c6-a5>. White moves the same two pieces again and again while Black develops.' } },
      { name: 'Petrov', key: { w: 'it-petrov', b: 'it-petrov~b' },
        idea: { at: '2...Nf6',
          w: 'Black leaves <e5:!e5> unprotected and <attacks e4:f6!e4> instead. White takes first, with 3.Nxe5. Black gets the pawn back later, and White uses that time to develop faster.',
          b: 'Instead of protecting e5, Black <attacks e4:f6!e4>. After 3.Nxe5, do not take on e4 at once. First chase the knight with 3...d6, and then take: 4.Nf3 Nxe4.' },
        moves: `e4 e5 Nf3 Nf6 {<e5 is attacked:f3!e5>. Instead of protecting it, can Black attack too? | Instead of protecting e5, Black counter-attacks: the knight <attacks e4:f6!e4>. | Both e-pawns are attacked and neither is protected. This defence is known for being very hard to beat.}
        Nxe5 {<Neither e-pawn is protected:!e4,!e5>, and it is White's turn. | White takes first, since neither e-pawn was protected. | The knight on e5 also <attacks f7:e5!f7>, so Black has to respond with care. | If White plays 3.d4 instead, take with 3...Nxe4. Against 3.Nc3, 3...Nc6 is solid.}
        d6 {Taking <e4:@e4> at once with 3...Nxe4 walks into a trap: 4.Qe2 attacks the knight, and if 4...Nf6, then 5.Nc6+ is check from the queen on e2 and wins <Black's queen:@d8>. | Black <chases the knight:d6!e5> first, because taking e4 at once runs into a trap with <Qe2:d1-e2>. | The knight has to move, and then <e4:@e4> can be taken safely.}
        Nf3 {<The knight is attacked:d6!e5>. The sacrifice 4.Nxf7 is a gamble. Find a safe square. | White brings the attacked knight back to safety. | It <covers d4 and e5:f3+d4,f3+e5>, but <nothing protects e4:!e4>.}
        Nxe4 {<The e4 pawn:!e4> has no protector. The trap with <Qe2:d1-e2> is gone too, because White's knight has left <e5:@e5>. | Black wins the pawn back, now that the queen trap is gone. | Material is level. The knight is active, but no other black piece supports it yet.}
        Nc3 {<The e4 knight:@e4> is Black's only developed piece. Challenge it. | White challenges <Black's only developed piece:@e4> with <the knight:c3!e4>. | A trade would suit White, because it opens lines for White's pieces.}
        Nxc3 {<The knight is attacked:c3!e4>. Going back would lose time. | Black trades the attacked knight instead of losing time by going back. | The trade is fair, and Black's pawns stay healthy.}
        dxc3 {<Two pawns:@b2,@d2> can take back on <c3:@c3>. Which one frees more pieces? | White takes with the d-pawn to open lines for <the bishop:c1-g5> and <the queen:d1-d5>. | White's c-pawns are doubled, but the pieces come out easily.}
        Be7 {The e-file is open, and <Black's king:@e8> is on it. | Black <shields the king:@e7,@e8> on the open e-file. | The bishop also <covers g5:e7+g5>, and Black can <castle:e8-g8>.}
        Be3 {White is ahead in development. Keep it going, and get ready to <castle long:e1~c1>. | White develops and gets ready to <castle long:e1~c1>. | The bishop <controls d4 and c5:e3+d4,e3+c5>, and only the queen is in the way of castling.}
        O-O {Black is ready, so <the king:@e8> leaves <the centre:@d4,@e4,@d5,@e5>. | Black moves <the king:@g8> out of the centre. | The king is safe, but White can castle the other way and push pawns at it.}
        Qd2 {One piece still stands between White's king and <castling long:e1~c1>: <the queen:@d1>. | White clears the back row and <supports the e3 bishop:d2+e3>. | White can <castle long:e1-c1> on the next move.}
        Nd7 {<Black's queenside pieces:@b8,@c8> are still at home. | Black brings out the other knight. | From d7 it can go to <f6 to guard the king:d7-f6>, or to <c5 to attack:d7-c5>.}
        O-O-O {White has no d-pawn, so the d-file leads straight to <the d6 pawn:@d6>. Can one move bring <the king:@e1> to safety and <a rook:@a1> to that file? | White castles long, which also puts a rook behind the queen, <facing the d6 pawn:d1^d6>. | <The kings:@c1,@g8> are on opposite sides, so both players attack with pawns. White is further ahead.}`,
        plan: { w: 'You are ahead in development. Push <the h-pawn:h2-h4> toward Black\'s king.', b: 'Bring <the knight to f6:d7-f6>, trade pieces, and attack <the centre:@d4,@e4,@d5,@e5> <with c5:c7-c5>.' } },
      { name: 'Philidor', key: { w: 'it-philidor', b: 'it-philidor~b' },
        idea: { at: '2...d6',
          w: 'Black protects e5 with <the d6 pawn:d6+e5>, but that pawn shuts in <the f8 bishop:f8~c5>. White takes more space with 3.d4.',
          b: 'Black protects e5 with <a pawn:d6+e5> and builds a small, solid centre. The price is room: <the f8 bishop:f8-e7> can only reach e7.' },
        moves: `e4 e5 Nf3 d6 {<e5 is attacked:f3!e5>. The most solid protector is a pawn. | Black protects <e5:d6+e5> with a pawn, the most solid protector. | <One bishop is free:c8-g4>, but <the other:@f8> is shut in, so Black has little space.}
        d4 {Black defended quietly. Use the time to grab <the centre:@d4,@e4,@d5,@e5>. | Black played quietly, so White takes <the centre:@d4,@e4,@d5,@e5>. | <e5 is attacked twice:d4!e5,f3!e5>, and <the c1 bishop:c1-g5> is free. | If White plays 3.Bc4 instead, reply 3...Be7.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:d6+e5>. White threatens to win it: 4.dxe5 <dxe5:d6~e5>, 5.Nxe5. | Black takes on d4 before losing the pawn on e5. | White gets more room, but Black has no weak spots.}
        Nxd4 {Take back with a piece that likes <the centre:@d4,@e4,@d5,@e5>. | White takes back with a knight that likes <the centre:@d4,@e4,@d5,@e5>. | It <controls b5 and f5:d4+b5,d4+f5>. White has more space, so Black will need patience.}
        Nf6 {<The e4 pawn:!e4> has no protector. | Black develops with an <attack on e4:f6!e4>. | <e4 has no protector:!e4>, so White has to look after it.}
        Nc3 {<e4 is attacked:f6!e4>. Protect it with a developing move. | White <protects e4:c3+e4> with a developing move. | The knight also <covers d5:c3+d5>, and White has more space.}
        Be7 {<Black's king:@e8> wants to <castle:e8~g8>. | Black clears the way to <castle:e8-g8>. | The bishop is modestly placed, because <Black's own d6 pawn:@d6> closes its better diagonal.}
        Bf4 {<The d6 pawn:@d6> holds Black's position together. | White puts pressure on <d6:f4!d6>, the pawn that holds Black's position together. | White is closer to <castling long:e1~c1>.}
        O-O {<The centre:@d4,@e4,@d5,@e5> is half open and <the king:@e8> is still in it. | Black moves <the king:@g8> away from the half-open centre. | <The rook can come to e8:f8-e8>.}
        Qd2 {White wants to <castle long:e1~c1>. <The queen:@d1> is the last piece in the way. | White steps the queen off the first rank and <supports the bishop:d2+f4>. | White can <castle long:e1-c1>.}
        c6 {White's knights could jump to <b5 and d5:d4-b5,c3-d5>. | Black stops White's knights from jumping to <b5 and d5:c6+b5,c6+d5>. | <The queen also has a diagonal out:d8-a5>.}
        O-O-O {Now <the king:@e1> and <a rook:@a1> can both move to useful places. | White castles long, bringing <the rook:@d1> opposite <the d6 pawn:@d6>. | <The kings:@c1,@g8> are on opposite sides, so both sides will push pawns at the other king.}`,
        plan: { w: 'Support <the centre:@d4,@e4,@d5,@e5> <with f3:f2-f3>, then push <the g-pawn:g2-g4> and <the h-pawn:h2-h4> at Black\'s king.', b: 'Push back on the other side <with b5:b7-b5> to chase <the c3 knight:@c3>, and open the centre <with d5:d6-d5>.' } },
      { name: 'Four Knights', key: { b: 'e5-four' },
        idea: { at: '4.Bc4',
          b: 'White’s <bishop looks at f7:c4!f7>, and <the knight on c3 protects e4:c3+e4>. Black can still take on e4: after 4...Nxe4 5.Nxe4, the move 5...d5 attacks both <the bishop:@c4> and <the knight:@e4>, so Black gets the piece back.' },
        moves: `e4 e5 Nf3 Nc6 Nc3 {<The e4 pawn:@e4> could use a protector. Which piece can give it one? | White brings out the other knight and protects e4. | <The knight protects e4:c3+e4> and also <watches d5:c3+d5>.}
        Nf6 {<e4 is held only by the new knight:c3+e4>. Which developing move attacks it? | Black develops the same way and attacks e4. | <The knight attacks e4:f6!e4>. Both sides now have two knights out.}
        Bc4 {<f7:@f7> is protected only by the king. Which piece can aim there? | White brings the bishop out toward f7. | <The bishop aims at f7:c4!f7>, but <a pawn on d5:d7-d5> could soon attack it. | If 4.Bb5 instead, answer 4...Bb4. Against 4.d4, take with 4...exd4.}
        Nxe4 {A pawn fork can win a piece back here. Which capture sets it up? | Black takes the e4 pawn, knowing that <d5:d7-d5> will win the piece back. | If 5.Nxe4, then 5...d5 attacks <the c4 bishop:@c4> and the knight at once.}
        Nxe4 {<The knight on e4:!e4> has taken a pawn. Take it. | White takes the knight back. | For the moment White has a knight for a pawn, but <the d-pawn:d7-d5> is ready to fork two pieces. | ++ Against 5.Bxf7+ [b 5.Bxf7+ Kxf7 6.Nxe4 d5]: If 5.Bxf7+ instead, take with 5...Kxf7 and meet 6.Nxe4 with 6...d5, <hitting the knight:d5!e4>.}
        d5 {<The bishop and the knight:@c4,@e4> stand where one pawn could attack both. Find the fork. | Black forks the two pieces and wins one of them back. | <The pawn attacks both:d5!c4,d5!e4>, and <the queen supports it:d8+d5>.}
        Bxd5 {<The pawn on d5:!d5> attacks two pieces. Which piece can take it? | White takes the pawn with the bishop, the reply seen most often. | <The queen can take the bishop:d8-d5>. | If 6.Bd3 or 6.Bb5 instead, take the knight with 6...dxe4.}
        Qxd5 {<White's bishop on d5:!d5> can be taken. Which piece does it? | Black takes the bishop with the queen, and the material is level again. | <The queen:@d5> stands in the middle and <attacks the e4 knight:d5!e4>.}
        Nc3 {<The e4 knight:!e4> is attacked by the queen. Where can it go with a threat of its own? | White saves the knight and attacks the queen at the same time. | <The queen has to move:c3!d5>.}
        Qd6 {<The queen is attacked:c3!d5>. Where is it safe and still useful? | Black moves the queen to a safe square that is still close to the middle. | <The queen protects e5:d6+e5>, and <the c8 bishop can come out:c8-e6>.}
        O-O {<White's king:@e1> is still in the middle. | White gets the king safe. | <The rook can come to e1:f1-e1>. | If 8.d3 instead, develop the same way with 8...Be6.}
        Be6 {<The c8 bishop:@c8> is still at home. Which square also clears the way to castle long? | Black develops the bishop and makes room on c8. | Black can <castle long:e8-c8> next, and has <two bishops:@e6,@f8> in an open position.}`,
        plan: { b: '<Castle long:e8-c8>, develop <the f8 bishop:f8-e7>, and use the two bishops and the open lines to attack.' } },
      { name: 'Bishop’s Opening', key: { b: 'e5-bishop' },
        idea: { at: '2.Bc4',
          b: 'White’s bishop <looks at f7:c4!f7> very early. Black attacks e4 with 2...Nf6, and then builds a wide centre with <c6:c7-c6> and <d5:d7-d5>.' },
        moves: `e4 e5 Bc4 {<f7:@f7> is only protected by the king. Which piece can aim there first? | White develops the bishop toward f7 at once. | <The bishop aims at f7:c4!f7>, and <the queen could join it from h5:d1-h5>.}
        Nf6 {<e4 has no protector:!e4>. Which developing move attacks it? | Black attacks e4 and keeps the queen out of <h5:f6+h5>. | <The knight attacks e4:f6!e4>, so White has to look after that pawn.}
        d3 {<e4 is attacked:f6!e4>. Which pawn can protect it and let a bishop out? | White protects e4 and opens a way for the c1 bishop. | <e4 is held:d3+e4>, and <the c1 bishop:c1-g5> is free. | If 3.Nf3 instead, 3...Nc6 gives the Two Knights. Against 3.Nc3, 3...Nc6 is good too.}
        c6 {<The bishop on c4:@c4> is White's best piece. Which quiet pawn move prepares to hit it? | Black prepares <d5:d7-d5>, which will attack the bishop and take the centre. | <The c6 pawn supports d5:c6+d5>, so Black can strike there next.}
        Nf3 {<e5:@e5> can be attacked with a developing move. Which one? | White develops and attacks e5. | <The knight attacks e5:f3!e5>, which has no protector. | If 4.Bg5 instead, play 4...d5 all the same.}
        d5 {<e5 is attacked:f3!e5>. Can Black leave that and hit something bigger? | Black strikes in the centre and attacks the bishop and e4. | <The pawn attacks both:d5!c4,d5!e4>. If 5.Nxe5, then 5...dxc4 takes the bishop.}
        Bb3 {<The bishop is attacked:d5!c4>. Which retreat keeps it useful? | White steps back and keeps the bishop on the same diagonal. | <The bishop still looks at f7:b3^f7> through the d5 pawn. | If 5.exd5 instead, take back with 5...cxd5.}
        Bd6 {<e5 is attacked:f3!e5> and <no black piece protects it:!e5>. Which developing move protects it? | Black protects e5 with the bishop and gets ready to <castle:e8-g8>. | <e5 is protected:d6+e5>, and Black has <two pawns in the centre:@d5,@e5>.}
        O-O {<White's king:@e1> should move to safety. | White gets the king safe. | <The rook can come to e1:f1-e1>. | If 6.exd5 instead, take back with 6...cxd5.}
        O-O {<Black's king:@e8> is still in the middle. Where is it safest? | Black castles before the centre opens. | <Both kings are safe:@g1,@g8>, and Black has an equal share of the centre.}`,
        plan: { b: 'Keep <the two centre pawns:@d5,@e5>, then develop <the knight to d7:b8-d7> and <a rook to e8:f8-e8>.' } },
      { name: 'Centre Game', key: { b: 'e5-centre' },
        idea: { at: '3.Qxd4',
          b: 'White’s <queen has come out early:@d4>. Black attacks it with 3...Nc6, which brings out a knight while the queen has to move again.' },
        moves: `e4 e5 d4 {White can open the middle at once. Which pawn does that? | White opens <the centre:@d4,@e4,@d5,@e5> right away. | <e5 is attacked:d4!e5>, and Black has to decide what to do.}
        exd4 {<e5 is attacked:d4!e5>. Trade or protect? | Black takes <on d4:@d4> and draws White's queen out early. | Only <the queen:d1-d4> can take back at once.}
        Qxd4 {<Black has a pawn on d4:!d4>. Which piece takes it back? | White takes back with the queen, which comes out very early. | <The queen:@d4> is strong in the middle, but pieces can chase it. | If 3.c3 instead, answer 3...d5. Against 3.Nf3, 3...Nc6 gives the Scotch.}
        Nc6 {<White's queen:@d4> is out early. Which developing move attacks it? | Black develops and attacks the queen. | <The knight attacks the queen:c6!d4>, so White has to spend a move.}
        Qe3 {<The queen is attacked:c6!d4>. Which square keeps an eye on e4? | White moves the queen to a square from where it protects e4. | <The queen protects e4:e3+e4>, but it blocks <the c1 bishop:c1~f4>.}
        Nf6 {<e4 is protected only by the queen:e3+e4>. Which developing move attacks it? | Black develops and attacks e4. | <The knight attacks e4:f6!e4>. Black is ahead in development, as the queen has moved twice.}
        Nc3 {<e4 is attacked:f6!e4>. Protect it with a developing move. | White develops and protects e4. | <Knight and queen protect e4:c3+e4,e3+e4>, and White would like to <castle long:e1~c1>. | If 5.e5 instead, jump with 5...Ng4, which attacks the queen and the pawn.}
        Bb4 {<The c3 knight:@c3> protects e4. How can Black take that job away? | Black pins the knight to the king. | <The pinned knight:b4^e1> cannot move, so it cannot take back on e4.}
        Bd2 {<The c3 knight is pinned:b4^e1>. Which move breaks the pin and helps White castle long? | White puts a bishop between the knight and the king. | <The knight:@c3> is free again, and White is ready to <castle long:e1-c1>.}
        O-O {<Black's king:@e8> is still in the middle. Get it safe and bring a rook toward the centre. | Black castles, so that <a rook can come to e8:f8-e8>. | On e8 the rook would face <White's queen:@e3> and <the e4 pawn:@e4>.}
        O-O-O {<White's king:@e1> has to leave the middle. Which side is open? | White castles long, which also puts <a rook:@d1> on the d-file. | <The kings:@c1,@g8> are on opposite sides, so both sides will push pawns.}
        Re8 {<The e4 pawn:@e4> and <White's queen:@e3> stand on the same file. Which piece belongs there? | Black brings the rook to the open e-file, facing the queen behind the e4 pawn. | <Rook and knight both attack e4:e8!e4,f6!e4>, and <the queen stands behind it:e8^e3>.}`,
        plan: { b: 'Keep pressing on <e4:e8!e4,f6!e4>, then free the last bishop with <d6:d7-d6>.' } },
    ],
  },
  {
    name: 'Sicilian Defence', first: '1.e4 c5 2.c3, the Alapin',
    white: 'White plays c3 to build a full centre with d4, and will take back with a pawn. It avoids most of the heavy Sicilian theory.',
    black: 'Black attacks the centre from the side, and strikes at e4 while White’s knight cannot use c3.',
    lines: [
      { name: 'Alapin with 2...d5', key: { w: 'sic-d5', b: 'sic-d5~b' },
        idea: { at: '2...d5',
          w: '<White’s c3 pawn:c3+d4> gets d4 ready. Black hits e4 first with <the d5 pawn:d5!e4>, so White takes it, 3.exd5 Qxd5, and then plays 4.d4.',
          b: 'Black <hits e4:d5!e4> at once. After 3.exd5 Qxd5 the queen is safe in the middle, because <White’s c3 pawn:@c3> stands where the knight would go to chase it.' },
        moves: `e4 c5 {White wants pawns on <e4 and d4:d2-d4>. Make the second one difficult, without copying. | Black <covers d4:c5+d4> without copying White. | If 2.d4, 2...cxd4 swaps a side pawn for a centre pawn. This is the most popular answer to 1.e4.}
        c3 {White still wants <d4:@d4>, with a pawn ready to take back. | White prepares d4, with <a pawn to take back:c3+d4>. | But <the b1 knight:b1~c3> cannot use <c3:@c3> any more. | White’s usual move is 2.Nf3. ++ Answering 2.Nf3 [b 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6]: After 2.Nf3, a good reply is 2...Nc6, and after 3.d4 cxd4 4.Nxd4, play 4...g6.}
        d5 {A queen in <the centre:@d4,@e4,@d5,@e5> usually gets chased by a knight from <c3:@c3>. But <a pawn is standing there:@c3>. | Black strikes at once, while White's own pawn stands on the knight's square, <c3:@c3>. | The pawn <attacks e4:d5!e4>, and no knight can chase a black queen on d5.}
        exd5 {<e4 is attacked:d5!e4>. | White takes the pawn that attacked e4. | White is a pawn up until Black wins it back.}
        Qxd5 {Black is a pawn down until <d5:@d5> is taken. | Black takes the pawn back with the queen. | She is strong in the centre, as <no knight can reach c3:b1~c3> to chase her.}
        d4 {White still wants a full <centre:@d4,@e4,@d5,@e5>. | White builds <the centre:@d4,@e4,@d5,@e5> with the c3 pawn behind it. | The d-pawn <attacks c5:d4!c5> and frees <the bishop:c1-f4>.}
        Nf6 {Black needs to develop and <castle:e8~g8>. | Black develops and <supports the queen:f6+d5>. | The knight also <covers e4:f6+e4>, and Black is getting closer to <castling:e8~g8>.}
        Nf3 {<d4 is under pressure:c5!d4,d5!d4>. Develop and support it. | White develops and gives d4 more support. | <d4 is well held:f3+d4,c3+d4,d1+d4>, and White is close to <castling:e1~g1>.}
        e6 {<The f8 bishop:@f8> has no way out. | Black opens a way out for the f8 bishop. | The pawn also <supports the queen:e6+d5>.}
        Bd3 {<The f1 bishop:@f1> has to move before White can <castle:e1~g1>. Which diagonal is best? | White develops the bishop to a diagonal that <aims at h7:d3!h7>. | White is ready to <castle short:e1-g1>, and the bishop points where Black's king will go.}
        Nc6 {d4 is <attacked twice:c5!d4,d5!d4>. Add a third. | Black adds a third attacker on <d4:c6!d4,c5!d4,d5!d4>. | d4 has three attackers but only two protectors, because <the d3 bishop blocks the queen:d1~d4>.}
        O-O {<The centre:@d4,@e4,@d5,@e5> is about to open. First, <the king:@e1>. | White gets the king safe before the centre opens. | <The king is on g1:@g1>, and White is ready for open lines.}
        cxd4 {Black wants a clear target. | Black trades the c-pawn to leave White with a lone pawn on <d4:@d4>. | Such a pawn is called isolated: it gives space and open lines now, but can become a weakness later.}
        cxd4 {<Black has a pawn on d4:!d4>. Take back and keep <the centre:@d4,@e4,@d5,@e5>. | White takes back and keeps <the centre:@d4,@e4,@d5,@e5>. | <c3 is free for the knight:b1-c3>. <Taking on d4 with the knight:c6-d4> would cost Black the queen. ++ Why 8...Nxd4 fails [w 8...Nxd4 9.Nxd4 Qxd4 10.Bb5+]: After 8...Nxd4 9.Nxd4 Qxd4, 10.Bb5+ <wins the queen with check:b5!e8,d1!d4>.}
        Be7 {<d4:!d4> looks free, but 8...Nxd4, 9.Nxd4 <Qxd4:d5-d4> loses the queen: 10.Bb5+ is check, and <White's queen:d1~d4> takes on d4. So finish developing. | Black develops instead of taking on d4, as a check on <b5:d3-b5> would still win the queen. | Black can <castle:e8-g8> next.}
        Nc3 {<The queen on d5:@d5> has stood in the centre for a long time. | White develops the knight and <attacks the queen:c3!d5>. | The queen, which has stood in the centre for a long time, has to move.}`,
        plan: { w: 'The d4 pawn stands alone, so stay active: put <a rook on e1:f1-e1> and <a knight on e5:f3-e5>.', b: 'Move <the queen to d6:d5-d6> and <castle:e8-g8>. Put <a knight on d5:f6~d5> in front of the isolated pawn, then <attack it:c6!d4>.' } },
      { name: 'Alapin with 2...Nf6', key: { w: 'sic-nf6', b: 'sic-nf6~b' },
        idea: { at: '2...Nf6',
          w: 'Black’s knight <attacks e4:f6!e4>. White pushes the pawn past it with 3.e5, which gains space and chases the knight: 3...Nd5 4.d4.',
          b: 'Black <attacks e4:f6!e4>, and White’s knight cannot protect it, as <a White pawn stands on c3:@c3>. If White pushes 3.e5, <the knight goes to d5:f6-d5>, a safe square.' },
        moves: `e4 c5 c3 Nf6 {White's pawn is on <c3:@c3>, so <no knight can protect e4:b1~c3> from that square. | Black <attacks e4:f6!e4> at once, as White cannot protect it with <a knight on c3:b1~c3>. | <e4 has no protector:!e4>, so White has to act right away.}
        e5 {<e4 is attacked:f6!e4>. Protecting it is passive. Push instead. | White pushes the pawn forward instead of protecting it passively. | The pawn <attacks the knight:e5!f6> and takes space.}
        Nd5 {<The knight is attacked:e5!f6>. | Black moves the attacked knight to <the centre:@d4,@e4,@d5,@e5>. | If White chases it with c4, the pawn leaves c3 and no longer <supports the centre:c3+d4>.}
        d4 {Now build the full <centre:@d4,@e4,@d5,@e5>. | White builds the full <centre:@d4,@e4,@d5,@e5>. | The d-pawn <attacks c5:d4!c5> and <supports e5:d4+e5>.}
        cxd4 {White's <centre:@d4,@e4,@d5,@e5> looks big. Challenge it before it is complete. | Black takes on d4 to break up White's centre. | White need not take back at once: if 5...dxc3, White wins a free knight with 6.Qxd5.}
        Nf3 {<The d4 pawn:!d4> can be taken later. Which useful move can White make first? | White develops first, since the d4 pawn can be taken later. | <d4 is attacked three times:c3!d4,f3!d4,d1!d4>, and 5...dxc3 still loses the knight to 6.Qxd5.}
        Nc6 {<e5:@e5> is the front pawn of White's centre. | Black develops and <attacks e5:c6!e5>. | The front pawn of White's centre is under pressure.}
        cxd4 {Time to collect <d4:!d4>. | White takes the d4 pawn back and has a broad centre. | <d4 protects e5:d4+e5>, and <c3 is free again:b1-c3> for the knight.}
        d6 {A big <centre:@d4,@e4,@d5,@e5> needs constant support. Attack <its front pawn:@e5>. | Black attacks <the front pawn:@e5> of White's centre. | <e5 is attacked twice:d6!e5,c6!e5>, and <the c8 bishop is free:c8-g4>.}
        Bc4 {Develop, and look for something to attack. | White develops and <attacks the d5 knight:c4!d5>. | White is ready to <castle short:e1-g1>.}
        Nb6 {<The knight is attacked:c4!d5>. | Black moves the knight away and at the same time <attacks the bishop:b6!c4>. | The bishop has to move, and <e5 is still attacked twice:d6!e5,c6!e5>.}
        Bb5 {<The bishop is attacked:b6!c4>, and <e5 is attacked twice:d6!e5,c6!e5>. Solve both at once. | White saves the bishop and <pins the c6 knight to the king:b5^e8>. | <That knight:@c6> cannot take on e5, so one move has solved two problems.}
        dxe5 {<The knight is pinned:b5^e8>, but the pawn can still take. | Black takes on e5 with the pawn, which is not pinned. | The queen's line is open now, and she <attacks d4:d8!d4>.}
        Nxe5 {Take back with a piece that adds pressure. | White takes back with a piece that adds pressure. | The pinned knight is <attacked twice:e5!c6,b5!c6>. White threatens to take on c6 twice, and the second capture would hit the king and <the a8 rook:@a8>. ++ The threat of 10.Nxc6 [w 9...h6 10.Nxc6 bxc6 11.Bxc6+]: White threatens 10.Nxc6 bxc6 11.Bxc6+, <hitting the king and the a8 rook:c6!e8,c6!a8>.}`,
        plan: { w: '<Castle:e1-g1> and keep pressing on <c6:e5!c6,b5!c6>. White\'s pieces are more active.', b: 'Break the pin <with Bd7:c8-d7>, trade pieces, and then go after <the isolated d4 pawn:d8!d4>.' } },
      { name: 'Alapin with 2...Nc6', key: { w: 'sic-nc6' },
        idea: { at: '2...Nc6',
          w: 'Black’s knight <watches d4:c6+d4>. White plays 3.d4 all the same: after 3...cxd4 4.cxd4, White has <two pawns side by side:@d4,@e4> in the centre.' },
        moves: `e4 c5 c3 Nc6 {White wants a pawn on <that square:@d4> next. Which piece can watch it while developing? | Black develops a knight that also <guards d4:c6+d4>. | <Pawn and knight both guard d4:c5+d4,c6+d4>.}
        d4 {Black has two guards on <the key square:c5+d4,c6+d4>. Should White wait or go ahead? | White takes the centre anyway, with <the c3 pawn:c3+d4> ready to take back. | <The queen:d1+d4> protects the new pawn as well.}
        cxd4 {<White has a pawn on d4:!d4>. Which trade suits Black? | Black trades a side pawn for one of White's centre pawns. | <The c3 pawn:c3!d4> takes back next, and White keeps two pawns in the centre.}
        cxd4 {<Black has a pawn on d4:!d4>. Take it back and keep the centre. | White takes back and has two pawns side by side in <the centre:@d4,@e4,@d5,@e5>. | <c3 is free for the knight:b1-c3>.}
        d5 {White has <two centre pawns:@d4,@e4>. How can Black hit them before White settles? | Black strikes at e4 before White can build on the centre. | <The pawn attacks e4:d5!e4>, and <the c8 bishop is free:c8-g4>. | Against 4...e6, 4...d6 or 4...g6 instead, play 5.Nc3.}
        exd5 {<e4 is attacked:d5!e4>. Trade it or push past? | White trades the attacked pawn. | White is <a pawn up:@d5> until Black takes it back.}
        Qxd5 {<White's pawn on d5:!d5> is extra. Which piece takes it back? | Black wins the pawn back with the queen. | <Queen and knight both attack d4:d5!d4,c6!d4>.}
        Nf3 {Chasing the queen with <a knight on c3:b1-c3> at once would drop <the d4 pawn:!d4>. Which move protects it? | White <protects d4:f3+d4> first, and can chase the queen later. | <Knight and queen both protect d4:f3+d4,d1+d4>, and <c3 is ready for the other knight:b1-c3>.}
        Bg4 {<The f3 knight:@f3> protects d4. How can Black make it less useful? | Black pins the knight that protects d4. | While <the knight is pinned:g4^d1>, moving it would give up the queen. | If 6...Nf6 or 6...e5 instead, chase the queen with 7.Nc3.}
        Be2 {<The knight is pinned:g4^d1>. Which quiet developing move takes care of that? | White puts the bishop between the knight and the queen. | <The knight:@f3> is free again, and White is ready to <castle short:e1-g1>.}
        e6 {<The f8 bishop:@f8> is shut in. Which pawn move lets it out? | Black opens a way for <the f8 bishop:f8-c5>. | <The pawn:@e6> also protects <the queen:e6+d5>. | ++ Why 7...Bxf3 fails [w 7...Bxf3 8.Bxf3 Qxd4 9.Bxc6+ bxc6 10.Qxd4]: If 7...Bxf3 8.Bxf3 Qxd4, then 9.Bxc6+ bxc6 10.Qxd4 wins the queen.}
        O-O {<The king:@e1> is still in the middle. Get it safe first. | White gets the king safe before the centre opens. | <The rook can come to e1:f1-e1>.}
        Nf6 {<The g8 knight:@g8> should come out. Where does it help the queen? | Black develops and gives the queen another protector. | <The knight supports the queen:f6+d5>, and Black is close to <castling:e8~g8>.}
        Nc3 {<d4 is safe now:f3+d4,d1+d4>. Which developing move attacks something? | White brings out the last knight and <attacks the queen:c3!d5>. | The queen has to move, so White gains time, with <only one bishop:@c1> left at home.}`,
        plan: { w: 'The d4 pawn stands alone, so stay active: <a bishop on e3:c1-e3>, <a knight on e5:f3-e5> and <a rook on e1:f1-e1>.' } },
      { name: 'Alapin with 2...d6', key: { w: 'sic-d6' },
        idea: { at: '2...d6',
          w: 'Black plays quietly, so White builds a full centre with 3.d4. If 3...cxd4, then 4.cxd4 keeps <two pawns side by side:@d4,@e4>.' },
        moves: `e4 c5 c3 d6 {White wants <d4:@d4> next. How can Black get ready to fight back in the centre? | Black prepares a solid set-up and opens a way out for the c8 bishop. | <The pawn:@d6> guards <e5:d6+e5>, and <the c8 bishop can come out:c8-g4>.}
        d4 {Black played quietly. What was the c3 pawn preparing? | White takes the centre, with <the c3 pawn:c3+d4> ready to take back. | <The two pawns:@d4,@e4> give White space, and <the c1 bishop:c1-g5> is free.}
        cxd4 {<White's two centre pawns:@d4,@e4> look strong. Which capture takes one away? | Black trades the c-pawn for White's d-pawn. | <The c3 pawn:c3!d4> takes back next, and <the c-file:@c4,@c5,@c6> opens.}
        cxd4 {<Black has a pawn on d4:!d4>. Which piece takes it back? | White takes back with the pawn and keeps two pawns side by side. | White has <the centre:@d4,@e4,@d5,@e5>, and <c3 is free for the knight:b1-c3>.}
        Nf6 {White's centre looks strong. Which developing move attacks part of it? | Black develops and <attacks e4:f6!e4> at once. | <e4 has no protector:!e4>, so White has to act. | If 4...Nc6, 4...e6 or 4...g6 instead, play 5.Nc3 as well.}
        Nc3 {<e4 is attacked:f6!e4> and has no protector. Protect it with a developing move. | White protects e4 and develops at the same time. | <The knight guards e4 and d5:c3+e4,c3+d5>.}
        g6 {<The f8 bishop:@f8> needs a way out. Which diagonal puts pressure on White's centre? | Black makes <room on g7:f8-g7> for the bishop. | From <g7:@g7> the bishop will aim at <d4:@d4>. | If 5...a6, 5...e6 or 5...Nc6 instead, develop the same way with 6.Nf3.}
        Nf3 {<The black bishop:@f8> is heading for g7 to aim at d4. Add a protector with a developing move. | White develops and protects d4 before the bishop arrives. | <d4 is held:f3+d4,d1+d4>.}
        Bg7 {<The g-pawn:@g6> has made room. Which piece goes there? | Black puts the bishop on its long diagonal. | Only <Black's own knight:@f6> stands between the bishop and <d4:g7^d4>.}
        Be2 {<The king:@e1> wants to get out of the middle. Which bishop move clears the way without blocking anything? | White brings the bishop to a quiet square, so that the king can leave the middle. | White can <castle short:e1-g1> next.}
        O-O {<Black's king:@e8> is still in the middle. Where is it safest? | Black castles, putting the king behind <the g7 bishop:@g7>. | <The king:@g8> is safe for now.}
        O-O {<White's king:@e1> should leave the middle too. | White gets the king safe before the centre opens. | White has <a big centre:@d4,@e4>, with <Be3:c1-e3> and <h3:h2-h3> to come.}`,
        plan: { w: 'Support the centre with <Be3:c1-e3>, stop <a bishop coming to g4:c8-g4> with <h3:h2-h3>, then bring <the queen to d2:d1-d2>.' } },
      { name: 'Alapin with 2...e6', key: { w: 'sic-e6' },
        idea: { at: '2...e6',
          w: 'Black gets ready to play <d5:d7-d5>. White builds the centre with 3.d4. After 3...cxd4 4.cxd4, Black plays 4...d5, and White pushes past with 5.e5 to gain space.' },
        moves: `e4 c5 c3 e6 {White wants <d4:@d4> next. How can Black get a pawn ready to fight back? | Black gets ready to strike with d5 and to <take back with a pawn:e6+d5>. | Black is ready for <d5:d7-d5>, the same idea as in the French.}
        d4 {Black is getting ready to strike. What was the c3 pawn preparing? | White takes the centre first, with <the c3 pawn:c3+d4> ready to take back. | <The d-pawn attacks c5:d4!c5> and gives White space.}
        cxd4 {<White's d4 pawn:!d4> can be traded. Why would Black do that? | Black trades the c-pawn for White's d-pawn. | <The c3 pawn:c3!d4> takes back next. | If 3...d5 instead, push 4.e5: this is the French Advance.}
        cxd4 {<Black has a pawn on d4:!d4>. Take it back and keep two pawns in the centre. | White takes back and keeps two pawns side by side. | White has <the centre:@d4,@e4,@d5,@e5>, and <c3 is free for the knight:b1-c3>.}
        d5 {White's centre is big. How can Black attack it, now that a pawn on e6 can help? | Black hits e4 at once, with the e6 pawn behind. | <The pawn attacks e4:d5!e4>, and <e6 supports it:e6+d5>.}
        e5 {<e4 is attacked:d5!e4>. Trade it or push past? | White pushes past instead of trading, and keeps more space. | <The pawn takes f6 from Black's knight:e5+f6>, and <d4 protects it:d4+e5>.}
        Nc6 {<White's d4 pawn:@d4> is the base of the pawn chain. Which piece can attack it? | Black develops and attacks the base of White's chain. | <The knight attacks d4:c6!d4> and also <eyes e5:c6!e5>. | If 5...Bb4+ instead, block with 6.Nc3.}
        Nc3 {<d4 is attacked:c6!d4>, and <the b1 knight:@b1> is still at home. Where should it go? | White develops the knight where it attacks d5. | <The queen protects d4:d1+d4>, and <the knight attacks d5:c3!d5>.}
        Bb4 {<White's knight on c3:@c3> attacks d5. How can Black stop it from moving? | Black pins the knight to the king. | While <the knight is pinned:b4^e1>, it cannot take on d5. | If 6...Nge7 or 6...Qb6 instead, develop with 7.Nf3.}
        Nf3 {<The c3 knight is pinned:b4^e1>, and <d4 is attacked:c6!d4>. Which developing move helps? | White develops and protects the centre. | <d4 and e5 are held:f3+d4,f3+e5>.}
        Nge7 {<The g8 knight:@g8> cannot use <f6:e5+f6>. Which road leads it toward d4? | Black brings the knight out by way of e7, to go <on to f5:e7-f5>. | From f5 the knight would attack <d4:@d4> as well.}
        Bd3 {<The f1 bishop:@f1> is still at home. Which square stops a black knight from landing on f5? | White develops the bishop where it covers f5 and looks toward h7. | <The bishop covers f5:d3+f5> and <aims at h7:d3!h7>.}
        Bd7 {<The c8 bishop:@c8> is still at home. Get it out and clear a square for a rook. | Black develops and makes room on c8 for a rook. | <The rook can come to c8:a8-c8>.}
        O-O {<The king:@e1> should leave the middle, which also takes care of <the pin:b4^e1>. | White moves the king off the pinned line. | <The knight can move again:c3-e2>, and <the rook can come to e1:f1-e1>.}`,
        plan: { w: 'Ask the b4 bishop to decide with <a3:a2-a3>, protect <d4:@d4> with <Be3:c1-e3>, and use the space to attack on the kingside.' } },
    ],
  },
  {
    name: 'French, Scandinavian and Pirc', first: '1.e4 with 1...e6, 1...d5 or 1...d6',
    white: 'White takes the centre that Black offers, and then has to prove it can be held.',
    black: 'Black lets White have the centre for a moment, then attacks it with pawns and pieces.',
    lines: [
      { name: 'French, Advance', key: { w: 'french', b: 'french~b' },
        idea: { at: '3.e5',
          w: '<The pawn on e5:e5+f6> keeps a Black knight off f6 and gives White more room on the kingside. Black will attack <d4:@d4> with 3...c5, so White supports it with <c3:c2-c3>.',
          b: 'White’s pawn on e5 <takes f6 away:e5+f6> from Black’s knight. Black attacks d4, which <protects e5:d4+e5>, with 3...c5, and later adds <the queen:d8~b6> and <the knight:b8-c6>.' },
        moves: `e4 e6 {Black wants to hit <e4:@e4> with <d5:@d5>, and be able to take back with a pawn. | Black gets ready to hit e4 with <d5:e6+d5> and to take back with a pawn. | The price is that <the c8 bishop:@c8> is shut in. It is the usual problem piece of the French.}
        d4 {Black left <the centre:@d4,@e4,@d5,@e5> open. Take it. | Black left the centre open, so White takes it. | The two pawns <control four squares:d4+c5,d4+e5,e4+d5,e4+f5>, and <both bishops are free:@c1,@f1>.}
        d5 {White's <centre:@d4,@e4,@d5,@e5> is big. Attack it at once. | Black hits White's centre at once. | The pawn <attacks e4:d5!e4>, and White has to decide what to do.}
        e5 {<e4 is attacked:d5!e4>. Trade, protect, or push past? | White gains space instead of trading. | Black's knight <loses f6:e5+f6>, and <the c8 bishop:@c8> is behind its own pawns. | Against 3.Nc3, play 3...Nf6. Against 3.exd5, play 3...exd5. Your next move also answers 3.Nd2.}
        c5 {White's pawns form a chain: <d4 holds e5:d4+e5>. Where do you attack a chain? | Black attacks the base of White's pawn chain, <d4:c5!d4>. | If <the d4 pawn:@d4> falls, <e5:@e5> loses its support.}
        c3 {<d4, the base, is attacked:c5!d4>. | White supports the base with a pawn, the cheapest protector. | <d4 is held:c3+d4>, and White's pieces stay free for other jobs.}
        Nc6 {Keep piling up on <d4:@d4>. | Black adds a <second attacker on d4:c6!d4,c5!d4>. | White has to keep an eye on d4, which Black's whole plan attacks.}
        Nf3 {<d4 is attacked twice:c6!d4,c5!d4>. | White develops and gives <d4 a third protector:f3+d4,c3+d4,d1+d4>. | The knight also <guards e5:f3+e5>.}
        Qb6 {Can <the queen:@d8> help against <d4:@d4> and find a second target? | Black's queen adds pressure <on d4 behind the c5 pawn:b6^d4> and <attacks b2:b6!b2>. | <The c1 bishop:c1+b2> is tied to defending b2.}
        a3 {<The queen presses on b2:b6!b2>. White wants to push back <with b4:b2-b4>. | White prepares <b4:a3+b4> to push back the pressure on b2. | Once a pawn stands on <b4:@b4>, White has more space, and the queen can no longer see b2.}
        Nh6 {<The knight:@g8> cannot use <f6:e5+f6>. Find another road to <d4:@d4>. | The knight <cannot use f6:e5+f6>, so it comes out <toward f5:h6-f5>. | If 7.Bxh6, the bishop stops guarding b2, and 7...Qxb2 takes that pawn.}
        b4 {White is ready to close the queenside. | White gains space and <attacks c5:b4!c5>. | <The queen's line to b2 is blocked:b6~b2>.}
        cxd4 {<c5 is attacked:b4!c5>. Trade it before White takes. | Black trades the attacked c-pawn before White takes it. | The c-file is open, and <the queen protects the d4 pawn:b6+d4>.}
        cxd4 {Take back and keep the chain. | White takes back to keep the pawn chain. | <d4 protects e5:d4+e5> again, and White has more space.}
        Nf5 {Bring in the knight from <h6:@h6>. | Black brings the knight from h6 to a strong square that <attacks d4:f5!d4>. | <Three attackers:f5!d4,c6!d4,b6!d4> press on d4. The f5 knight is Black's best piece.}
        Bb2 {<Three attackers:f5!d4,c6!d4,b6!d4> against <two protectors:f3+d4,d1+d4>. | White adds a <third protector to d4:b2+d4,f3+d4,d1+d4>. | It is three against three, so d4 holds.}`,
        plan: { w: '<d4:@d4> holds. Chase <the f5 knight:@f5> <with g4:g2-g4>, then develop <with Nc3:b1-c3>.', b: 'Bring out the locked-in bishop <with Bd7:c8-d7>, bring <a rook to c8:a8~c8>, and keep the pressure on <d4:f5!d4,c6!d4,b6!d4>.' } },
      { name: 'Scandinavian', key: { w: 'scandi', b: 'scandi~b' },
        idea: { at: '2...Qxd5',
          w: 'Black’s <queen has come out early:@d5>. White attacks it with 3.Nc3, bringing out a knight and gaining time.',
          b: 'Black’s queen took the pawn back on d5. When 3.Nc3 attacks it, <it moves to a5:d5-a5>, where it is safe.' },
        moves: `e4 d5 {Black can attack <e4:@e4> on move one. | Black challenges e4 on the first move. | The pawn <attacks e4:d5!e4>, and White has to react at once.}
        exd5 {<e4 is attacked:d5!e4>. | White takes the pawn that attacked e4. | White is a pawn up until Black wins it back, and that will bring a black piece out early. | If White pushes 2.e5 instead, bring the bishop out with 2...Bf5.}
        Qxd5 {Take back <the pawn on d5:@d5>. | Black wins the pawn back with the queen. | She is strong in <the centre:@d4,@e4,@d5,@e5>, but a queen out this early can be chased. | ++ Against 2...Nf6 [w 2...Nf6 3.d4 Nxd5 4.c4]: If Black plays 2...Nf6 instead, take space with 3.d4 and meet 3...Nxd5 with 4.c4, <chasing the knight:c4!d5>.}
        Nc3 {<The black queen:@d5> is exposed. Develop by attacking her. | White develops by <attacking the queen:c3!d5>. | White gains a move while bringing out a piece.}
        Qa5 {<The queen is attacked:c3!d5>. Where is she safe and still useful? | Black moves the queen to a square where she is hard to chase. | She <watches the c3 knight:a5!c3>. | If Black plays 3...Qd6 or 3...Qd8 instead, White follows the same plan.}
        d4 {White is a move ahead. Take <the centre:@d4,@e4,@d5,@e5>. | White is a move ahead and takes <the centre:@d4,@e4,@d5,@e5>. | <The c1 bishop:c1-f4> is free, and <the c3 knight is pinned:a5^e1> to the king.}
        Nf6 {Black has to catch up in development. | Black catches up in development. | The knight <covers d5 and e4:f6+d5,f6+e4>.}
        Nf3 {Develop toward <castling:e1~g1>. | White develops toward <castling:e1~g1>. | The knight <controls e5:f3+e5>, and only the f1 bishop still blocks castling.}
        c6 {<The queen on a5:@a5> needs a way back: after 6.Bd2, a move of the c3 knight such as 7.Nd5 would attack her. White may also push <to d5:d4-d5>. | Black makes <a way back to c7:a5-c7> for the queen. | The pawn also <covers d5:c6+d5> and keeps White's bishop off <b5:c6+b5>.}
        Bc4 {Which diagonal is most useful for <the f1 bishop:@f1>? | White develops the bishop to <aim at f7:c4!f7>. | White can <castle short:e1-g1>.}
        Bf5 {Black wants to play <e6:@e6>, but that would lock in <the c8 bishop:@c8>. | Black brings the bishop out before e6 would shut it in. | It <attacks c2:f5!c2>.}
        Bd2 {<The c3 knight is pinned:a5^e1>. | White steps the bishop in front of the king to break the pin. | If <the knight moves:@c3>, for example 8.Nd5, <the bishop attacks the queen:d2^a5>.}
        e6 {<White's bishop aims at f7:c4!f7>, and <the f8 bishop:@f8> is still at home. | Black blocks White's bishop and lets the f8 bishop out. | <That bishop can come to b4:f8-b4>.}
        Qe2 {White wants to <castle long:e1~c1>, and needs <d1:@d1> cleared. | White gets ready to <castle long:e1-c1> and <lines the queen up with the king:e2^e8>. | Now White threatens <to push d5:d4-d5>, which would mean trouble for Black's queen. ++ The threat of 9.d5 [w 8...h6 9.d5 cxd5 10.Nxd5]: After 9.d5 cxd5 10.Nxd5, <the queen is attacked:d2!a5> and <the e6 pawn is pinned:e2^e8>.}`,
        plan: { w: '<Castle long:e1-c1>, then open the centre <with d5:d4-d5> while Black\'s king is still in it.', b: 'Develop <with Bb4:f8-b4> and <Nbd7:b8-d7>, bring <the queen home to c7:a5-c7>, and <castle:e8~g8>.' } },
      { name: 'Pirc, with opposite castling', key: { w: 'pirc', b: 'pirc~b' },
        idea: { at: '3...g6',
          w: 'Black lets White have <two pawns in the centre:@d4,@e4>. White plans 4.Be3 and 5.Qd2, castles long, and attacks with <the h-pawn:h2-h4-h5>.',
          b: 'Black lets White have <d4 and e4:@d4,@e4>. <The bishop goes to g7:f8-g7-d4>, behind the knight, and presses on d4 from there. Black hits back later with <c6:c7-c6> and <b5:b7-b5>.' },
        moves: `e4 d6 {Black's idea: let White build a big <centre:@d4,@e4,@d5,@e5>, then show it is a big target. | Black lets White build a big centre, to attack it later. | The pawn <covers e5:d6+e5>, and <the c8 bishop:c8-g4> can come out.}
        d4 {Black leaves <the centre:@d4,@e4,@d5,@e5> to White. Take it. | Black left the centre to White, so White takes it. | The two pawns <control four squares:d4+c5,d4+e5,e4+d5,e4+f5>.}
        Nf6 {A big <centre:@d4,@e4,@d5,@e5> is also a big target. <e4:!e4> has no protector. | Black develops with an <attack on e4:f6!e4>. | <e4 has no protector:!e4>. A big centre is also a big target.}
        Nc3 {<e4 is attacked:f6!e4>. | White <protects e4:c3+e4> and develops. | Both centre pawns are safe for the moment.}
        g6 {Where should <the f8 bishop:@f8> go to attack White's <centre:@d4,@e4,@d5,@e5>? | Black makes <room on g7:f8-g7> for the bishop. | From there it will put long-range pressure on <d4:@d4>. | If Black plays 3...e5 instead, develop with 4.Nf3.}
        Be3 {Black's bishop is <coming to g7:f8-g7>, where it will look at <d4:@d4>. | White <supports d4:e3+d4> with the bishop. | <The queen can join it on d2:d1-d2>. This set-up is called the 150 Attack. | White may also choose 4.f4 or 4.Nf3. Your plan stays the same.}
        Bg7 {Put <the bishop:@f8> on its diagonal. | Black puts the bishop on its long diagonal. | Only <Black's own knight:@f6> is in the way: when it moves, the bishop <attacks d4:g7^d4>.}
        Qd2 {<Black's king:@e8> will hide behind <the g7 bishop:@g7>. How can White remove it? | White lines the queen up behind the bishop on <the same diagonal:@d2,@e3>. | White can later play <Bh6:e3-h6> to trade off the g7 bishop, Black's best defender.}
        O-O {Finish <the king's shelter:@e8>. | Black moves <the king:@g8> behind <its best protector, the g7 bishop:@g7>. | The king is safe for the moment, but White will attack it there.}
        O-O-O {<Black's king:@g8> is on the kingside. If White's king goes the other way, <the g-pawn and h-pawn:@g2,@h2> are free to attack it. | White castles long, away from <Black's king:@g8>, so that the kingside pawns can attack. | <The kings stand on opposite sides:@c1,@g8>, and the faster attack wins.}
        c6 {Black needs to push <pawns:@a7,@b7,@c7> toward <White's king:@c1>. | Black gets ready to push pawns at White's king by <supporting b5:c6+b5>. | The pawn also <covers d5:c6+d5>.}
        f3 {Black plans <b5:@b5> and <b4:@b4> to chase <the c3 knight:@c3>, which <protects e4:c3+e4>. | White gives <e4 a second protector:f3+e4>. | The pawn also <covers g4:f3+g4>, so <Ng4:f6-g4> would lose the knight to <fxg4:f3+g4>.}
        b5 {Black starts the attack. | Black starts the attack on White's king. | Now Black threatens 8...b4, which attacks <the c3 knight:@c3>.}
        h4 {Now White starts too. Which file leads to <Black's king:@g8>? | White starts an attack too, toward <Black's king:@g8>. | The pawn will go on <to h5:h4-h5>, with <the rook behind it:h1+h4>.}`,
        plan: { w: 'Trade off the defending bishop <with Bh6:e3-h6>, then open the h-file <with h5:h4-h5>.', b: 'Chase the knight <with b4:b5-b4> and bring <the queen to a5:d8-a5> to attack White\'s king. Usually the faster attack wins.' } },
    ],
  },
  {
    name: 'Caro-Kann', first: '1.e4 c6 2.d4 d5',
    white: 'White has a little more space and gets to choose: keep it closed with e5, or open it up and develop fast.',
    black: 'Black attacks e4 with pawn support, and gets the c8 bishop out before closing it in with e6. The position is very solid.',
    lines: [
      { name: 'Classical', key: { w: 'ck-class~w', b: 'ck-class' },
        idea: { at: '4...Bf5',
          w: 'White has a knight in the centre, and <Black’s bishop attacks it:f5!e4>. White moves it with 5.Ng3, which <attacks the bishop:e4-g3-f5> in turn.',
          b: 'Black has brought the c8 bishop out before <e6:e7-e6> would shut it in. <The bishop attacks the knight on e4:f5!e4>.' },
        moves: `e4 c6 {Black wants to play <d5:@d5> with support, but without locking in <the c8 bishop:@c8>. | Black prepares <d5:c6+d5> with a pawn to back it up. | Once d5 is played, <the c8 bishop can still get out:c8~f5>. Had Black played e6, it would be shut in.}
        d4 {Black is getting ready to challenge the middle. Take <the centre:@d4,@e4,@d5,@e5> while you can. | Black is getting ready to challenge the centre, so White takes it first. | The two pawns <control four squares:d4+c5,d4+e5,e4+d5,e4+f5>. | If White plays 2.c4 or 2.Nf3 instead, the plan against both is the same: strike with d5.}
        d5 {Challenge <the centre:@d4,@e4,@d5,@e5> as planned. | Black challenges <the centre:@d4,@e4,@d5,@e5> with the c6 pawn behind. | The pawn <attacks e4:d5!e4>, and <c6 backs it up:c6+d5> if White trades.}
        Nc3 {<e4 is attacked:d5!e4>. | White <protects e4:c3+e4> without trading yet. | White keeps developing, and the tension in the centre remains.}
        dxe4 {<Black's bishop:@c8> wants <f5:@f5>, but <the e4 pawn covers it:e4+f5>. | Black removes the pawn that covered <f5:@f5>. | <The c8 bishop can reach that square:c8-f5>.}
        Nxe4 {Take back with <the knight:c3!e4>. | White takes the pawn back with the knight. | The knight stands in <the centre:@d4,@e4,@d5,@e5>, where it can be attacked.}
        Bf5 {Now <the bishop:@c8> can come out, and something is waiting to be attacked. | Black gets the bishop out before the pawns close it in. | It <attacks the knight:f5!e4>. This is the main idea of the Caro-Kann. | Black often plays 4...Nd7 or 4...Nf6 instead. Answer 4...Nd7 with 5.Nf3, and 4...Nf6 with 5.Nxf6+.}
        Ng3 {<The knight is attacked:f5!e4>. Move it and gain time. | White moves the attacked knight in a way that gains time. | The knight <attacks the bishop:g3!f5>.}
        Bg6 {<The bishop is attacked:g3!f5>. Keep it on this good diagonal. | Black keeps the bishop on its good diagonal. | It still <aims at c2:g6!c2>.}
        h4 {<The bishop on g6:@g6> has very few squares. | White pushes the h-pawn to chase the bishop. | Now White threatens <h5:h4-h5>, and with a pawn on h7 the bishop would have no safe square.}
        h6 {White threatens <h5:h4-h5>. <The bishop:@g6> needs a retreat square. | Black clears h7, so the bishop can <retreat there:g6-h7>. | The pawn also <covers g5:h6+g5>, so <Bg5:c1-g5> would lose the bishop to <hxg5:h6+g5>.}
        Nf3 {Is there another way to attack <the g6 bishop:@g6>? | White develops and watches <e5:f3+e5>. | <The knight can later jump there:f3-e5> and attack the g6 bishop.}
        Nd7 {White's knight wants <e5:f3-e5>. | Black <covers e5:d7+e5> with the knight. | A white knight landing on e5 can be traded off.}
        h5 {Gain space, ideally with an attack. | White gains space and <attacks the bishop:h5!g6>. | The pawn cramps <Black's kingside:@g7,@h6>.}
        Bh7 {<The bishop is attacked:h5!g6>. | Black uses the retreat square made for the bishop. | On h7 it still <aims at c2:h7!c2>.}
        Bd3 {<The h7 bishop:@h7> is Black's best piece. Offer to trade it. | White <offers to trade:d3!h7> off Black's best piece. | The two light bishops face each other.}
        Bxd3 {<The bishop is attacked:d3!h7>. Black has less space, so trades help. | Black trades the attacked bishop, as trades help the side with less space. | With fewer pieces on the board, the lack of space matters less.}
        Qxd3 {Take back <on d3:@d3>. | White takes back with the queen, which also develops her. | <Only the c1 bishop stands in the way:@c1> of castling long.}
        e6 {<The light bishop is gone:@c8>, so closing its diagonal costs nothing now. <The f8 bishop:@f8> needs a way out. | Black opens a way out for <the f8 bishop:f8-d6>. | The pawn also <covers d5 and f5:e6+d5,e6+f5>. With the light bishop traded, it shuts nothing in.}`,
        plan: { w: 'Play <Bd2:c1-d2>, <castle long:e1~c1>, and use the extra space on the kingside.', b: 'Develop <with Ngf6:g8-f6> and <Be7:f8-e7>, <castle:e8~g8>, and free the game <with c5:c6-c5>.' } },
      { name: 'Advance', key: { w: 'caro-w', b: 'ck-adv' },
        idea: { at: '3...Bf5',
          w: 'White’s pawn on e5 takes <d6:e5+d6> and <f6:e5+f6> away from Black, so White has more room. Black’s bishop is already out in front of its pawns, on <f5:@f5>.',
          b: 'White pushed e5 for space. Black’s bishop gets out to <f5:@f5> before <e6:e7-e6> would shut it in, and later <c5:c6-c5> attacks <d4:@d4>.' },
        moves: `e4 c6 d4 d5 e5 {<e4 is attacked:d5!e4>. Push past and gain space. | White pushes past instead of trading, and gains space. | The pawn <takes f6 from Black's knight:e5+f6> and cramps Black's kingside.}
        Bf5 {Black will need <e6:@e6> soon. Which piece must get out before that? | Black gets the bishop outside the pawns before playing e6. | It <attacks c2:f5!c2>. | If Black strikes at once with 3...c5 instead, take with 4.dxc5.}
        Nf3 {White has space. Now bring the pieces in behind it. | White develops behind the advanced pawns. | The knight <supports both centre pawns:f3+d4,f3+e5>.}
        e6 {<The bishop is out:@f5>, so its diagonal can now be closed. | With the bishop outside, Black can safely close the diagonal. | The pawn <protects d5 and f5:e6+d5,e6+f5> and opens a way for <the f8 bishop:f8-d6>.}
        Be2 {<The king:@e1> needs to <castle:e1~g1>. | White gets ready to <castle short:e1-g1>. | e2 is a quiet square, and White can castle on the next move.}
        c5 {White's chain is <d4 holding e5:d4+e5>. Attack the base. | Black attacks the base of White's chain, <d4:c5!d4>. | That pawn has now moved twice, but the centre is closed, so there is time.}
        Be3 {<d4 is attacked:c5!d4>. | White adds another <protector to d4:e3+d4,f3+d4>. | d4 is held, and White's centre stays.}
        cxd4 {Open lines while White is still finishing development. | Black opens lines while White is still developing. | White has no pawn on d4 any more, so <e5:@e5> loses its support.}
        Nxd4 {Take back on <d4:@d4> in a way that attacks something. | White takes back with the knight, which <hits the f5 bishop:d4!f5> from d4. | Black has to move the bishop or protect it.}
        Ne7 {<The bishop is attacked:d4!f5>, and <f6 is not available:e5+f6> for the knight. | Black <protects the bishop:e7+f5> with the knight. | If 8.Nxf5, 8...Nxf5 brings the knight to a good square.}
        O-O {Black is behind in development. Get <the king:@e1> safe before opening more lines. | White gets <the king:@g1> safe before opening more lines. | White can open the centre with 9.c4.}
        Nbc6 {<e5:@e5> no longer has a pawn behind it. | Black brings out another piece that <attacks d4 and e5:c6!d4,c6!e5>. | e5 has no pawn behind it, and Black's pieces are coming out.}`,
        plan: { w: 'Black\'s king is still in <the centre:@d4,@e4,@d5,@e5>. Open the game <with c4:c2-c4>.', b: 'Play <a6:a7-a6>, so that <a white bishop:e2-b5> cannot pin <the c6 knight:@c6> from b5. Then trade <on d4:c6-d4> and move <the e7 knight:e7-g6> to free the last bishop.' } },
      { name: 'Exchange', key: { w: 'ck-exch~w', b: 'ck-exch' },
        idea: { at: '3...cxd5',
          w: 'The pawns on d4 and d5 face each other. White puts <the bishop on d3, which keeps Black’s bishop off f5:f1-d3-f5>, and supports d4 with <c3:c2-c3>.',
          b: 'The pawns are even. Black develops with <Nc6:b8-c6>, <Nf6:g8-f6> and <Bg4:c8-g4>, and can later put a rook on <the c-file:@c6,@c7,@c8>.' },
        moves: `e4 c6 d4 d5 exd5 {<e4 is attacked:d5!e4>. The simplest answer is to trade. | White trades the attacked e-pawn. | Both sides get open lines.}
        cxd5 {Take back <on d5:@d5> with the pawn that lands in the centre. | Black takes back with a pawn and keeps a share of the centre. | The pawn <covers e4 and c4:d5+e4,d5+c4>.}
        Bd3 {Black's bishop wants <f5:c8-f5>. | White develops and <covers f5:d3+f5>. | Black's light bishop loses its best square.}
        Nc6 {<The d4 pawn:!d4> is a target. | Black develops with an <attack on d4:c6!d4>. | <The d4 pawn:!d4> needs protection.}
        c3 {<d4 is attacked:c6!d4>. | White <protects d4:c3+d4> with a pawn. | White's pieces stay free for other jobs.}
        Nf6 {Develop, and keep an eye on <the centre:@d4,@e4,@d5,@e5>. | Black develops toward the centre. | The knight <covers e4:f6+e4>.}
        Bf4 {<Nd2:b1-d2> would shut in <the c1 bishop:@c1>. What should go first? | White brings the bishop out before a knight on d2 could shut it in. | It <controls e5:f4+e5>.}
        Bg4 {<f5 is covered:d3+f5>. Where else can <the c8 bishop:@c8> be active? | The square f5 is covered, so Black develops the bishop to g4. | It <attacks the queen:g4!d1>.}
        Qb3 {<The queen is attacked:g4!d1>. And since <the bishop:@g4> left <c8:@c8>, <b7 has no protector:!b7>. | White moves the attacked queen to a square with two targets. | She <attacks b7 and d5 at once:b3!b7,b3!d5>.}
        Qd7 {<b7 and d5 are both attacked:b3!b7,b3!d5>. One move must hold both. | Black finds one move that holds both targets. | The queen <protects b7, d5 and g4:d7+b7,d7+d5,d7+g4>.}
        Nd2 {White wants to play <Nf3:g1-f3>, and to take back with a knight if it is captured. | White brings the second knight to d2, where it <supports f3:d2+f3>. | Later a knight can go to f3, and if it is taken, the other one takes back.}
        e6 {<The f8 bishop:@f8> needs a diagonal. <The other bishop is already outside:@g4>. | Black <supports d5:e6+d5> and opens a diagonal for the f8 bishop. | <The f8 bishop can come out:f8-d6>, and the other bishop is already outside.}
        Ngf3 {Finish developing. | White finishes developing. | The knight <covers e5 and d4:f3+e5,f3+d4>.}
        Bxf3 {<The g4 bishop:@g4> could soon be chased <by h3:h2-h3>, and <White's knight:@f3> wants <e5:@e5>. | Black trades the bishop before h3 could chase it. | The knight that was heading for e5 is off the board.}
        Nxf3 {Take back <on f3:@f3>. | White takes back with the other knight. | It takes over the same job and <covers e5:f3+e5>.}
        Bd6 {<White's f4 bishop:@f4> is White's best piece. | Black <offers to trade:d6!f4> off White's best piece. | Trading it would make Black's game much easier.}`,
        plan: { w: '<Castle:e1-g1> and put <a knight on e5:f3-e5>, with rooks on the e-file.', b: '<Castle:e8-g8>, then advance on the queenside: <a rook to b8:a8-b8> and <the pawn to b5:b7-b5>.' } },
      { name: 'Panov Attack', key: { w: 'ck-panov~w', b: 'ck-panov' },
        idea: { at: '4.c4',
          w: 'White <attacks d5:c4!d5> at once and wants open lines for the pieces. The price may be a pawn that stands alone on <d4:@d4>.',
          b: 'White <hits d5 with c4:c4!d5>. Black holds d5 with <a knight on f6:g8-f6> and <a pawn on e6:e7-e6>, and <the queen already protects it:d8+d5>.' },
        moves: `e4 c6 d4 d5 exd5 cxd5 c4 {White wants open lines, not a quiet game. | White wants an open, sharp game and <attacks d5:c4!d5>. | A calm opening turns into a fight for the centre.}
        Nf6 {<d5 is attacked:c4!d5>. Protect it and develop. | Black develops and <protects d5:f6+d5>. | <The knight and the queen hold d5:f6+d5,d8+d5>.}
        Nc3 {Add another attacker to <d5:@d5>. | White adds <a second attacker on d5:c3!d5,c4!d5>. | Black has to keep d5 well supported.}
        e6 {<d5 is attacked twice:c3!d5,c4!d5>. | Black adds <one more protector to d5:e6+d5,f6+d5,d8+d5>. | Three protectors face two attackers, so d5 is safe.}
        Nf3 {Develop toward <castling:e1~g1>. | White develops toward <castling:e1~g1>. | The knight <controls e5 and d4:f3+e5,f3+d4>.}
        Be7 {<The king:@e8> should <castle:e8~g8> before <the centre:@d4,@e4,@d5,@e5> opens. | Black clears the way to <castle:e8-g8>. | The king can leave before the centre opens.}
        cxd5 {White prefers open lines for the pieces. | White trades to open lines for the pieces. | <The d4 pawn:@d4> is isolated, with no pawns beside it, but White's pieces get plenty of room.}
        Nxd5 {Take back <on d5:@d5>. Why <the knight:@f6> and not <the pawn:@e6>? | Black takes back with the knight, which <blocks the d4 pawn:@d4>. | No white pawn can chase it. A knight is the best piece to block an isolated pawn.}
        Bd3 {<The f1 bishop:@f1> needs a square that helps an attack. | White puts the bishop on a diagonal that <aims at h7:d3!h7>. | It points at a square next to where Black's king will go.}
        Nc6 {<The d4 pawn:@d4> is White's one weakness. | Black develops and <attacks the d4 pawn:c6!d4>. | <d4:@d4> is White's one weak spot.}
        O-O {The position is open, so <the king:@e1> comes first. | The position is open, so White gets <the king:@g1> safe first. | <The rook can come to the e-file:f1-e1>.}
        O-O {The same for <Black's king:@e8>. | Black gets <the king:@g8> safe as well. | Black is solid and has a clear target: <the d4 pawn:c6!d4>.}`,
        plan: { w: 'Put <a rook on e1:f1-e1> and keep the bishop <aimed at h7:d3!h7>. Avoid trades: they leave your lone d-pawn weak.', b: 'Trade pieces: the fewer there are, the easier it is to attack <d4:!d4>. <Bf6:e7-f6> adds pressure on it.' } },
      { name: 'Two Knights', key: { w: 'ck-two~w', b: 'ck-two' },
        idea: { at: '3.Nf3',
          w: 'White brings out both knights before deciding where the d-pawn goes. <The c3 knight protects e4:c3+e4>, and Black has to decide how to get the c8 bishop out.',
          b: 'White has <two knights:@c3,@f3> out. Black plays 3...Bg4, which pins <the knight on f3:@f3> to <the queen:@d1>, and can trade it off.' },
        moves: `e4 c6 Nc3 {White can develop first and decide about <the d-pawn:@d2> later. | White develops first and keeps the choice of where the d-pawn goes. | The knight already <protects e4:c3+e4> and keeps an eye on the centre.}
        d5 {The plan has not changed: challenge <e4:@e4>. | Black challenges <e4:d5!e4> at once, as planned. | White has to decide how to handle the tension.}
        Nf3 {<e4 is protected:c3+e4>. Keep developing quickly. | White keeps developing, since e4 is protected. | The knight <controls e5 and d4:f3+e5,f3+d4>.}
        Bg4 {The usual plan is 3...dxe4, 4.Nxe4 <Bf5:c8-f5>. Here it is weaker, because <the f3 knight can jump to e5:f3-e5> and chase the bishop. | With the f3 knight ready to <jump to e5:f3-e5>, Black pins it instead of taking on e4. | If <the pinned knight:g4^d1> moves, Black takes the queen.}
        h3 {<The knight is pinned:g4^d1>. Make <the bishop:@g4> decide. | White makes the pinning bishop decide. | The pawn <attacks the bishop:h3!g4>.}
        Bxf3 {<The bishop is attacked:h3!g4>. If 4...Bh5, 5.g4 chases it again. | Black trades the attacked bishop for the knight. | The knight that could have jumped to e5 is gone.}
        Qxf3 {Take back <on f3:@f3>. | White takes back with the queen. | White has <both bishops:@c1,@f1>, and Black has a solid pawn structure.}
        e6 {<Black's light bishop is gone:@c8>. Which colour should the pawns stand on now? | With the light bishop gone, Black puts pawns on light squares. | The pawn <protects d5:e6+d5>.}
        d4 {White has <two bishops:@c1,@f1> and wants open lines. | White takes space and wants open lines for the two bishops. | <The c1 bishop:c1-f4> is free.}
        Nf6 {Develop and add pressure on <e4:@e4>. | Black develops and adds a second attacker to <e4:f6!e4,d5!e4>. | White's knight and queen <protect e4:c3+e4,f3+e4>, but one more protector would help.}
        Bd3 {<e4 is attacked twice:f6!e4,d5!e4>. | White adds another <protector to e4:d3+e4,c3+e4,f3+e4>. | e4 is well held.}
        dxe4 {Black has less space. Trades make that matter less. | Black starts trading in <the centre:@d4,@e4,@d5,@e5>. | With less space, each trade helps Black.}
        Nxe4 {Take back <on e4:@e4>. | White takes back with the knight. | The knight stands in <the centre:@d4,@e4,@d5,@e5> and offers another trade.}
        Nxe4 {Trade again, for the same reason. | Black trades again, for the same reason. | One pair of knights is gone, and Black has more room.}
        Qxe4 {Take back <on e4:@e4>. | White takes back with the queen. | She is active and <protects d4:e4+d4>, but out in the open she can be chased.}
        Nd7 {<White's queen:@e4> stands in the open. | Black gets ready to <bring the knight to f6:d7-f6> and attack the queen. | The queen stands in the open, so Black will gain a move.}`,
        plan: { w: 'Support <d4:@d4> <with c3:c2-c3>, <castle:e1-g1>, and open lines for the two bishops.', b: 'Chase the queen <with Nf6:d7-f6>, develop <with Bd6:f8-d6>, <castle:e8~g8>, and push <c5:c6-c5>.' } },
    ],
  },
  {
    name: 'London System', first: '1.d4 and 2.Bf4',
    white: 'White gets the c1 bishop out first, builds a solid triangle of pawns, and aims a knight at e5. The same set-up works against almost anything, so there is little to memorise.',
    black: 'Black attacks d4 with c5, targets the b2 pawn the bishop left behind, and challenges the f4 bishop.',
    lines: [
      { name: 'White’s main setup', key: { w: 'lon-main' },
        idea: { at: '2.Bf4',
          w: 'The bishop comes out to f4 before e3 would shut it in, and <looks at c7:f4!c7>. Next come <e3:e2-e3> and <c3:c2-c3>, a solid triangle of pawns with <d4:@d4>.' },
        moves: `d4 {Which centre pawn is already protected before it even moves? | White takes the centre with a pawn that <the queen already protects:d1+d4>. | It <controls c5 and e5:d4+c5,d4+e5>, and <the c1 bishop:c1-f4> is free.}
        d5 {White wants to play <e4:@e4> as well. | Black takes an equal share and <stops White's e-pawn:d5+e4>. | <The c8 bishop:c8-f5> can come out.}
        Bf4 {White wants to play <e3:@e3>, but that would lock in <the c1 bishop:@c1>. So what comes first? | White gets the bishop out before e3 shuts it in. | It <controls e5:f4+e5>. This early bishop move is what makes it the London.}
        Nf6 {Develop and watch <the centre:@d4,@e4,@d5,@e5>. | Black develops and watches the centre. | The knight is a <second guard of e4:f6+e4>.}
        e3 {<The bishop is outside:@f4>. Now its diagonal can be closed behind it. | With the bishop outside, White supports <d4:e3+d4>. | <The f1 bishop:f1-d3> is free too.}
        c5 {<d4:@d4> is the key pawn of White's set-up. | Black strikes at the key pawn, <d4:c5!d4>. | White has to decide how to hold it.}
        c3 {<d4 is attacked:c5!d4>. White wants to keep <a pawn there:@d4> whatever happens. | White wants to keep a pawn on d4 whatever happens. | If 4...cxd4, 5.exd4 keeps <a pawn on d4:c3+d4,e3+d4>. This pawn triangle is very hard to break.}
        Nc6 {Add pressure to <d4:@d4>. | Black adds pressure with a <second attacker on d4:c6!d4,c5!d4>. | White's centre needs care.}
        Nd2 {<Which knight:@b1,@g1> first? <The b2 pawn:@b2> may get attacked, so <the queen should be able to reach b3:d1-b3>. | White develops this knight so that <the queen can still reach b3:d1-b3>. | The knight also <covers e4:d2+e4>.}
        e6 {<The f8 bishop:@f8> is shut in. | Black opens a way out for the f8 bishop. | The bishop <protects c5:f8+c5>, and the pawn <supports d5:e6+d5>.}
        Ngf3 {<e5:@e5> is the key square of White's set-up. | White brings the second knight out toward the key square. | <Knight and bishop both control e5:f3+e5,f4+e5>.}
        Bd6 {<White's f4 bishop:@f4> is White's best piece in this set-up. | Black <offers to trade:d6!f4> off White's best piece. | White has to decide about the f4 bishop.}
        Bg3 {<The f4 bishop is attacked:d6!f4>. Should White trade with 7.Bxd6? | White steps back and lets Black be the one to trade. | If 7...Bxg3, 8.hxg3 gives <the rook a half-open file:h1^h7>.}
        O-O {Black does not need to hurry with 7...Bxg3. <The king:@e8> comes first. | Black gets <the king:@g8> safe before deciding about the bishops. | <The f8 rook:@f8> is ready to join in.}
        Bd3 {<Black's king:@g8> has just castled. Where should <the last bishop:@f1> point? | White points the last bishop at <Black's king:@g8>. | From d3 it <aims at h7:d3!h7>, the pawn next to the king.}
        b6 {<The c8 bishop:@c8> has no future behind <e6:@e6>. | The e6 pawn shuts in the c8 bishop, so Black finds it another home. | It can go to <b7:c8-b7>, and the pawn also <protects c5:b6+c5>.}
        Ne5 {Everything was prepared for one square: <e5:@e5>. | Everything was prepared for the knight to reach <e5:@e5>. | It is <protected by a pawn and a bishop:d4+e5,g3+e5> and <attacks c6:e5!c6>.}`,
        plan: { w: 'Support the knight <with f4:f2-f4>, then bring <the queen to f3:d1-f3> toward Black\'s king.' } },
      { name: 'Black’s main answer', key: { b: 'qd-london' },
        idea: { at: '2.Bf4',
          b: 'White’s bishop has left <b2:!b2> unprotected. Black hits the centre with 2...c5, and can later bring <the queen to b6:d8~b6> to attack b2.' },
        moves: `d4 d5 Bf4 c5 {White spent a move on <the bishop:@f4>. Hit <d4:@d4> before White settles in. | Black disturbs White's set-up early by hitting <d4:c5!d4>. | White has spent a move on the bishop and must attend to the centre.}
        e3 {<d4 is attacked:c5!d4>. | White <protects d4:e3+d4>. | <The f1 bishop:f1-d3> is free.}
        Nc6 {One attacker is not enough. | Black adds <a second attacker on d4:c6!d4,c5!d4>. | White's centre needs more support.}
        c3 {<d4 is attacked twice:c6!d4,c5!d4>. | White completes the pawn triangle. | <Two pawns hold d4:c3+d4,e3+d4>.}
        Nf6 {<d4:@d4> is solid for now. Finish developing. | Black keeps developing, since the centre is calm for now. | The knight <covers e4:f6+e4>, so White cannot easily push there.}
        Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6`,
        plan: { b: 'Put the bishop <on b7:c8-b7>. When White puts <a knight on e5:f3-e5>, challenge it <with Qc7:d8-c7>.' } },
      { name: 'Black attacks b2 with 5...Qb6', key: { w: 'lon-qb6', b: 'lon-qb6~b' },
        idea: { at: '5...Qb6',
          w: 'Black’s queen <attacks b2:b6!b2>, the pawn the bishop left behind. White answers with 6.Qb3 and offers to trade queens.',
          b: 'The queen <attacks b2:b6!b2>, which the bishop no longer protects. If White offers a trade with 6.Qb3, Black can answer 6...c4 and take more space.' },
        moves: `d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6 {<White's bishop:@f4> left <c1:@c1>. What did it stop protecting? | The London bishop left c1, so it no longer guards b2: the queen <attacks that pawn:b6!b2>. | White has to deal with the threat to b2. This is the most common test of the London.}
        Qb3 {<b2 is attacked:b6!b2>. | White blocks the file and <offers a queen trade:b3!b6>. | If 6...Qxb3, 7.axb3 opens the a-file for the a1 rook.}
        c4 {<White's queen:@b3> can be hit by a pawn. | Black hits <White's queen:c4!b3> with a pawn and gains space. | The price is that Black no longer attacks d4.}
        Qc2 {<The queen is attacked:c4!b3>. Where does she help <the centre:@d4,@e4,@d5,@e5>? | White moves the attacked queen to a square where she helps the centre. | She <supports e4:c2+e4> together with <the d2 knight:d2+e4>.}`,
        plan: { w: 'Nothing attacks <d4:@d4> any more, so push <e4:e3-e4>.', b: 'White wants <e4:@e4>. Fight for that square: play <g6:g7-g6> and then <the bishop to f5:c8-f5>.' } },
      { name: 'Against the King’s Indian setup', key: { w: 'lon-kid', b: 'lon-kid~b' },
        idea: { at: '3...Bg7',
          w: 'Black’s bishop on g7 <looks down the long diagonal at d4:g7^d4>. White holds d4 with <the e3 pawn:e3+d4> and <a pawn on c3:c2-c3>.',
          b: 'The bishop on g7 <aims at d4:g7^d4> from behind the knight. Black attacks the same pawn later with <c5:c7-c5>.' },
        moves: `d4 Nf6 {White wants <e4:@e4> next. Stop it without showing the plan yet. | Black stops White from pushing to e4 at once. | The knight <covers e4:f6+e4>, and Black has not yet decided where the pawns go.}
        Bf4 {The same logic as always: <the c1 bishop:@c1> goes out before <e3:@e3>. | White brings the bishop out before e3 shuts it in. | It <controls e5:f4+e5>.}
        g6 {Where should <the f8 bishop:@f8> go? | Black makes <room on g7:f8-g7> for the bishop. | From g7 it will put pressure on <d4:@d4>.}
        e3 {Black's bishop will <look down the long diagonal from g7:f8-g7>. | White makes <d4 solid:e3+d4>. | White's centre is safe, and <the f1 bishop:f1-d3> is free.}
        Bg7 {Put it on the long diagonal. | Black puts the bishop on the long diagonal. | Only <Black's own knight:@f6> is in the way: when it moves, the bishop <attacks d4:g7^d4>.}
        Nf3 {Black wants to push <a pawn to e5:e7-e5> one day. | White develops and gets a third guard on e5. | <e5 is covered three times:f3+e5,f4+e5,d4+e5>, so Black cannot easily push there.}
        O-O {<The king:@e8> still stands in the middle. Where is it safest? | Black moves <the king:@g8> behind <the g7 bishop:@g7>. | The king is safe on the kingside.}
        Be2 {Usually <this bishop:@f1> goes to <d3:@d3>. But what would it attack there? Only <the g6 pawn:@g6>. | From d3 the bishop would only hit a guarded pawn, so it goes to the quiet e2 square. | White can <castle:e1-g1>.}
        d6 {Black needs control of <e5:@e5>. | Black takes control of <e5:d6+e5>. | <The c8 bishop:c8-g4> can come out.}
        h3 {Black can chase <the bishop:@f4> <with Nh5:f6-h5>. | White gives <the f4 bishop a retreat on h2:f4-h2>. | The pawn also <covers g4:h3+g4>, so <Bg4:c8-g4> would lose the bishop to <hxg4:h3+g4>.}
        c5 {Attack <d4:@d4>, where <the g7 bishop:@g7> is already looking. | Black attacks <d4:c5!d4>, where the g7 bishop already looks. | White's centre is under pressure.}
        c3 {<d4 is attacked:c5!d4>. | White rebuilds the pawn triangle. | <Two pawns hold d4:c3+d4,e3+d4>.}
        Nc6 {Develop with pressure. | Black develops with <one more attacker on d4:c6!d4,c5!d4>. | White has to keep d4 well supported.}
        O-O {All pieces are out except <one knight:@b1>. Now <the king:@e1>. | White moves <the king:@g1> to safety. | Almost all the pieces are out, and White has no weak spot.}`,
        plan: { w: '<The centre:@d4,@e4,@d5,@e5> is solid, so take space on the queenside <with a4:a2-a4>.', b: 'Prepare a push to <e5:@e5>. <Nd7:f6-d7> supports it and also <opens the g7 bishop:g7^d4>.' } },
      { name: 'Punishing the copycat ...Bf5', key: { w: 'lon-bf5' },
        idea: { at: '3...Bf5',
          w: 'Black copies White’s bishop, which leaves <b7:!b7> unprotected. White opens a way for the queen with 4.c4, so that <it can go to b3 and look at b7:d1~b3-b7>.' },
        moves: `d4 d5 Bf4 Nf6 e3 Bf5 {Black copies White and brings <the bishop:@c8> out. | Black copies White and brings the bishop out. | It <covers e4:f5+e4>, but it no longer protects <b7:!b7>.}
        c4 {<The c8 bishop left:@c8>, so <b7 has no protector:!b7>. How can <the queen:@d1> get there? | The c8 bishop left b7 unprotected, so White opens <a road to b3:d1-b3> for the queen. | The pawn also <attacks d5:c4!d5>.}
        c6 {<d5 is attacked:c4!d5>. | Black <supports d5:c6+d5> with a pawn. | d5 is safe for the moment.}
        Nc3 {More pressure on <d5:@d5>. | White adds <a second attacker on d5:c3!d5,c4!d5>. | Black has to watch d5.}
        e6 {<d5 is attacked twice:c3!d5,c4!d5>. | Black adds <a second pawn protector to d5:e6+d5,c6+d5>. | d5 is firmly held.}
        Qb3 {Now attack <the unprotected pawn:!b7>. | White goes after the unprotected pawn. | The queen <attacks b7:b3!b7>.}
        Qb6 {<b7 is attacked:b3!b7>. | Black <protects b7:b6+b7> with the queen. | She also offers a queen trade.}
        c5 {<Black's queen on b6:@b6> can be hit by a pawn. | White uses the c-pawn to <hit the queen:c5!b6>. | The pawn also gains space.}
        Qxb3 {<The queen is attacked:c5!b6>. Stepping back costs something: 7...Qc7 loses her to 8.Bxc7, and 7...Qd8 loses a pawn to 8.Qxb7. | Black trades queens, since stepping back would lose the queen or <the b7 pawn:@b7>. | The queens are off, and the b7 pawn is safe.}
        axb3 {Take back <on b3:@b3>. Are doubled pawns bad? | White takes back and accepts doubled pawns. | <The rook has an open file aimed at a7:a1!a7>.}`,
        plan: { w: 'Push <b4:b3-b4> and then <b5:@b5> on the queenside, where <your rook:a1!a7> is already active.' } },
    ],
  },
  {
    name: 'Queen’s Gambit', first: '1.d4 d5 2.c4',
    white: 'White offers a side pawn to lure Black’s d-pawn away from the centre, then plays e4. It is not a true gambit: Black cannot keep the pawn.',
    black: 'Black keeps a pawn on d5, or takes and gives the pawn back in return for easy development.',
    lines: [
      { name: 'Declined, main line', key: { w: 'qd-main~w', b: 'qd-main' },
        idea: { at: '2.c4',
          w: 'White <attacks d5:c4!d5> with the c-pawn. If Black takes on c4, the d5 pawn leaves the centre and White can play <e4:e2-e4>.',
          b: 'White <attacks d5:c4!d5>. Black keeps a strong pawn in the centre by protecting it with 2...e6, and <the queen protects it too:d8+d5>.' },
        moves: `d4 d5 c4 {<Black's d5 pawn stops e4:d5+e4>. Put it under pressure. | White puts pressure on <d5:c4!d5>, the pawn that stops White's e-pawn. | Black can <take on c4:d5!c4>, but White can win the pawn back, so it is not a real sacrifice. | If White plays 2.Nf3 instead, answer 2...Nf6.}
        e6 {<d5 is attacked:c4!d5>. Black wants <a pawn there:@d5> whatever happens. | Black <supports d5:e6+d5> to keep a pawn in the centre. | The price is that <the c8 bishop:@c8> is blocked, and it stays a problem for a long time.}
        Nc3 {Add pressure on <d5:@d5>. | White adds <a second attacker on d5:c3!d5,c4!d5>. | Black has to keep d5 supported.}
        Nf6 {<d5 is attacked twice:c3!d5,c4!d5>. | Black develops with <another protector for d5:f6+d5,e6+d5,d8+d5>. | d5 is safe.}
        Bg5 {<The f6 knight protects d5:f6+d5>. Disturb the protector. | White pins the knight that protects d5 <to the queen:g5^d8>. | If the knight moves, for example 4...Ne4, 5.Bxd8 takes the queen.}
        Be7 {<The knight is pinned:g5^d8>. | Black steps the bishop between the pinned knight and the queen. | <The knight:@f6> is free again, and Black can <castle:e8-g8>.}
        e3 {<The f1 bishop:@f1> is waiting. The other one is already outside. | White opens a way out for the f1 bishop. | The pawn also <supports d4:e3+d4>.}
        O-O {The pieces between <the king:@e8> and <the rook:@h8> have left. Where is <the king:@e8> safest? | Black moves <the king:@g8> behind the kingside pawns. | The king is safe before the centre opens.}
        Nf3 {Develop <the last kingside knight:@g1>. | White brings out the last kingside knight. | It <controls e5:f3+e5> and <supports d4:f3+d4>.}
        h6 {<The g5 bishop:@g5> pins the knight. Make it choose. | Black makes the pinning bishop choose with a pawn <attack:h6!g5>. | Even when the bishop leaves, the pawn still covers <g5:@g5>, and the king has an escape square on <h7:@h7>.}
        Bh4 {<The bishop is attacked:h6!g5>. Keep the pressure. | White keeps the pin and stays on the same diagonal. | The bishop <still aims at f6:h4!f6>.}
        b6 {<The c8 bishop:@c8> is Black's problem piece. Its diagonal is blocked by <e6:@e6>. | The e6 pawn blocks the c8 bishop, so Black prepares another diagonal. | The bishop can <go to b7:c8-b7>, on the long diagonal.}
        cxd5 {The bishop is <heading for b7:c8-b7>. Fix a pawn on <d5:@d5> so that the diagonal is blocked. | White trades to keep Black's new diagonal blocked. | If 8...exd5, the pawn on <d5:@d5> blocks the long diagonal.}
        Nxd5 {Take back <on d5:@d5> without blocking the long diagonal. | Black takes back with the knight so that the long diagonal stays open. | <The two dark bishops face each other:e7!h4>, and trades help the side with less space.}
        Bxe7 {<The h4 bishop is attacked:e7!h4>. | White trades the attacked bishop for Black's. | Once Black takes back, both dark bishops are gone.}
        Qxe7 {Take back <on e7:@e7>. | Black takes back with the queen, which also develops her. | Only <one bishop and one knight are still at home:@c8,@b8>.}
        Nxd5 {White can still <force a pawn to d5:c3!d5>. | White takes the knight to force a change in the pawns. | The knights come off, and the pawn structure is set for the rest of the game.}
        exd5 {Take back <on d5:@d5>. | Black takes back on d5. | <The c8 bishop's diagonal is open again:c8-e6>.}`,
        plan: { w: 'Put <a rook on c1:a1-c1> and use the open c-file.', b: 'Play <Be6:c8-e6>, then challenge <the centre:@d4,@e4,@d5,@e5> <with c5:c7-c5>.' } },
      { name: 'Declined, White trades on d5', key: { w: 'qg-exch' },
        idea: { at: '4...exd5',
          w: 'White has traded on d5, so <Black’s pawn stays on d5:@d5>. White develops with <Bg5:c1-g5> and <Bd3:f1~d3>, and later builds the centre with <f3:f2-f3> and <e4:e2-e4>.' },
        moves: `d4 d5 c4 e6 Nc3 Nf6 cxd5 {White can fix the pawns now and know the plan for the rest of the game. | White fixes the pawns now, to know the plan for the rest of the game. | The way Black takes back decides the shape of the centre.}
        exd5 {Take back <on d5:@d5> and keep a pawn in the centre. | Black takes back with the pawn and keeps it in the centre. | It <covers e4 and c4:d5+e4,d5+c4>, and <the c8 bishop is free:c8-f5>.}
        Bg5 {<The f6 knight:f6+d5> guards d5. Pin it. | White pins the knight that guards d5 <to the queen:g5^d8>. | Black has to take care of the pin.}
        Be7 {<The knight is pinned:g5^d8>. | Black steps the bishop between the pinned knight and the queen. | <The knight:@f6> is free again.}
        e3 {<The f1 bishop:@f1> needs a diagonal. <The c1 bishop:@c1> is already outside. | White opens a way out for <the f1 bishop:f1-d3>. | The pawn also <supports d4:e3+d4>.}
        c6 {<d5:@d5> will be under pressure for the whole game. | Black gives <d5 a solid protector:c6+d5>. | d5 is ready for the pressure it will face all game.}
        Bd3 {<Black's bishop:@c8> wants <f5:c8-f5>. | White takes the f5 square away from Black's bishop. | The bishop <covers f5:d3+f5> and <aims at h7:d3!h7>.}
        O-O {<The king:@e8> is ready to go. | Black moves <the king:@g8> to safety. | <The rook can come to e8:f8-e8>.}
        Qc2 {Make the threat to <h7:d3!h7> stronger. | White <lines the queen up behind the bishop:c2^h7> toward h7. | Two pieces aim at h7, one behind the other. This is called a battery.}
        Nbd7 {<The f6 knight guards h7:f6+h7>. Support it. | Black brings the second knight to <protect the first:d7+f6>. | The f6 knight, which <guards h7:f6+h7>, is well supported.}
        Nge2 {White wants <e4:@e4>. Which square should <the knight:@g1> leave free? | White brings the knight to e2 to leave f3 free for the f-pawn. | <The f-pawn can support e4 from f3:f2-f3>, a favourite plan of world champion Botvinnik.}`,
        plan: { w: 'Build the centre: <f3:f2-f3> first, then <e4:e3-e4>.' } },
      { name: 'Declined, answering the trade', key: { b: 'qd-exch' },
        idea: { at: '4...exd5',
          b: 'After the trade Black has no e-pawn, so <the e-file:@e6,@e7,@e8> is ready for a rook, and the c8 bishop can come out to <g4:c8-g4> or <f5:c8-f5>.' },
        moves: `d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 {<The f6 knight is under pressure:g5!f6>. | Black <supports the f6 knight:d7+f6>, which is under pressure. | Black can still <castle:e8-g8>.}
        Qc2 {<The d3 bishop aims at h7:d3!h7>. Add a second attacker behind it. | White adds a second attacker behind <the d3 bishop:@d3>. | <The queen lines up with h7:c2^h7>.}
        O-O {Is the kingside safe, with <White aiming at h7:c2^h7>? | Black castles, as the kingside is safe enough. | <The knight and the king both protect h7:f6+h7,g8+h7>.}
        Nf3 {Finish developing. | White finishes developing. | The knight <controls e5:f3+e5>, and White can <castle:e1-g1>.}
        Re8 {Black has <no e-pawn:@e7>. Which file belongs to <the rook:@f8>? | Black has no e-pawn, so <the rook takes the e-file:@e4,@e5,@e6,@e7>. | <f8 is free for a knight:d7-f8>.}
        O-O {<White's king:@e1> is still in the middle. | White moves <the king:@g1> to safety. | White can turn to the queenside.}
        Nf8 {<h7 is under pressure:c2^h7>, and <the f6 knight:@f6> is tied to it. | Black brings the knight to f8 to <protect h7:f8+h7> for good. | <The c8 bishop can come out:c8-e6>.}`,
        plan: { b: 'White attacks the queenside. Answer near the king: <a knight on e4:f6-e4> and <the bishop on e6:c8-e6>.' } },
      { name: 'Declined, Catalan', key: { w: 'qd-catalan~w', b: 'qd-catalan' },
        idea: { at: '4.g3',
          w: 'White’s bishop is going to <g2:f1-g2>, where it will look along the long diagonal toward <d5:@d5> and <b7:@b7>.',
          b: 'White’s bishop is going to <g2:f1-g2>, so it will not be there to take back on c4. Black can take with <the d5 pawn:d5!c4>, and White has to spend time winning the pawn back.' },
        moves: `d4 d5 c4 e6 Nf3 {White can develop the kingside first and keep <c3:@c3> free. | White develops the kingside first and keeps c3 free. | The knight <controls e5:f3+e5> and <protects d4:f3+d4>.}
        Nf6 {Develop and hold <the centre:@d4,@e4,@d5,@e5>. | Black develops and holds the centre. | The knight <supports d5:f6+d5>.}
        g3 {<d5:@d5> is the target. Which long diagonal reaches it? | White gets ready to put the bishop <on g2:f1-g2>, on a long diagonal toward d5. | This opening is the Catalan, named after a tournament in Barcelona in 1929.}
        Be7 {White's bishop is going to <g2:f1-g2>. Get <the king:@e8> ready to leave the centre. | Black develops and clears the way to <castle:e8-g8>. | The king is ready to leave the centre.}
        Bg2 {Put <the bishop:@f1> on its diagonal. | White puts the bishop on the long diagonal. | Only <White's own knight:@f3> is in the way: when it moves, the bishop <attacks d5:g2^d5>.}
        O-O {First <the king:@e8>, then decisions in <the centre:@d4,@e4,@d5,@e5>. | Black makes <the king:@g8> safe first. | Black can think about 6...dxc4, as nothing protects c4 with the f1 bishop gone.}
        O-O {The same for <White's king:@e1>. | White makes <the king:@g1> safe as well. | <Both kings are safe:@g1,@g8>, and the centre can open.}
        dxc4 {White has <castled:@g1> but <c4:!c4> has no protector. | Black takes the pawn that has no protector. | While White spends moves winning it back, Black can gain space <with a6:a7-a6> and <b5:b7-b5>.}
        Qc2 {Nothing protects <the pawn on c4:!c4>. | White goes to win back the pawn on c4. | The queen now <attacks it:c2!c4>, and nothing protects it.}
        a6 {<c4 is attacked:c2!c4>. Black will not keep it. But can White's queen be chased after she <takes on c4:c2-c4>? | Black does not fight to keep the pawn, but prepares <b5:a6+b5>. | Later b5 can chase White's queen and gain time.}
        Qxc4 {Collect <the pawn:c2!c4>. | White takes the pawn back. | Material is equal, but <the queen:@c4> stands in the open.}
        b5 {<White's queen:@c4> stands where a pawn can attack her. | Black <attacks the queen:b5!c4> with a pawn. | <b7 is free for the bishop:c8-b7>.}
        Qc2 {<The queen is attacked:b5!c4>. | White moves the queen out of danger. | She <aims at c7:c2!c7>, a pawn that has been left behind.}
        Bb7 {<The c8 bishop:@c8> was Black's problem, and <White's g2 bishop:@g2> controls the long diagonal. | Black solves the problem of the c8 bishop by putting it on the long diagonal. | It <attacks the f3 knight:b7!f3>, which stands in front of White's bishop.}`,
        plan: { w: 'Make it hard for Black to push <c5:@c5>: put <the bishop on d2:c1-d2> and keep pressure on <c7:c2!c7>.', b: 'Play <Nbd7:b8-d7> and then <c5:c7-c5>. After that, Black has equal chances.' } },
      { name: 'Accepted', key: { w: 'qg-acc', b: 'qg-acc~b' },
        idea: { at: '2...dxc4',
          w: 'Black took the c-pawn. White does not need to hurry: 3.e3 lets <the f1 bishop:f1~c4> take it back, and White gets the centre.',
          b: 'Black takes on c4 and is ready to give the pawn back, to develop quickly. Later, <c5:c7-c5> attacks <d4:@d4>.' },
        moves: `d4 d5 c4 dxc4 {<c4 is loose:d5!c4>. Black can take it, knowing White will win it back. | Black gives up the centre for easy development. | The pawn on c4 cannot be kept: if b5 protects it, <a4:a2-a4> attacks the protector.}
        e3 {<The c4 pawn:!c4> should come back. Which piece can take it? | White opens a way for the bishop to win the pawn back. | The bishop <attacks c4:f1!c4>. | If White plays 3.e4 instead, strike back with 3...e5.}
        Nf6 {Holding on to c4 with 3...b5 only causes trouble, because 4.a4 attacks the protector. Develop. | Black develops instead of trying to hold the pawn. | The knight <covers e4:f6+e4>, so White cannot build a full centre yet.}
        Bxc4 {Collect <the pawn:f1!c4>. | White takes the pawn back. | Material is equal, and the bishop <aims at f7:c4!f7>.}
        e6 {<The bishop aims at f7:c4!f7>, and <the f8 bishop:@f8> is shut in. | Black blocks the bishop's line to f7. | <The f8 bishop can come out:f8-c5>.}
        Nf3 {Develop toward <castling:e1~g1>. | White develops toward <castling:e1-g1>. | The knight <supports d4:f3+d4> and <controls e5:f3+e5>.}
        c5 {White has <the centre:@d4,@e4,@d5,@e5>. Black must attack it. | Black attacks White's centre pawn, <d4:c5!d4>. | White's centre is under pressure.}
        O-O {<The centre:@d4,@e4,@d5,@e5> is about to open. <The king:@e1> first. | White makes <the king:@g1> safe before the centre opens. | An open centre suits White.}
        a6 {<The c4 bishop:@c4> can be chased. | Black prepares <b5:a6+b5>. | Black wants 7...b5, which attacks the bishop and gains space.}
        Bb3 {<b5 is coming:b7-b5>. | White moves the bishop before it can be chased. | <b5:b7-b5> will not gain time.}`,
        plan: { w: 'Play <Qe2:d1-e2>, bring a rook to d1, and push <e4:e3-e4>.', b: 'Take space <with b5:b7-b5>, put the bishop <on b7:c8~b7>, and develop <the knight to c6:b8-c6>.' } },
      { name: 'Accepted, the greedy ...b5', key: { w: 'qg-trap' },
        idea: { at: '3...b5',
          w: 'Black holds on to the extra pawn with <b5:b5+c4>. White attacks that pawn with 4.a4, and later <the queen reaches f3 and hits the rook on a8:d1-f3-a8>.' },
        moves: `d4 d5 c4 dxc4 e3 b5 {Black wants to keep <the extra pawn:@c4>. | Black tries to keep the extra pawn and <protects c4:b5+c4>. | <The long diagonal to a8:!a8> is weak.}
        a4 {<The b5 pawn protects c4:b5+c4>. Attack the protector. | White goes after the pawn that protects c4. | The a-pawn now <attacks b5:a4!b5>, so Black's extra pawn is in danger.}
        c6 {<b5 is attacked:a4!b5>. | Black <protects b5:c6+b5>. | It looks solid, but if this pawn ever takes on b5, <the long diagonal opens:!a8>.}
        axb5 {Open the position while <the long diagonal:!a8> is weak. | White opens the position while <the long diagonal:!a8> is weak. | The pawn <attacks c6:b5!c6>, and Black wants to take back.}
        cxb5 {Take back <on b5:@b5>. | Black takes back to keep the pawn. | The long diagonal to <a8:!a8> is open.}
        Qf3 {<The a8 rook:!a8> has nothing in front of it. | White brings the queen out to <attack the unprotected rook:f3!a8>. | <Nc6:b8-c6> would lose a knight to <Qxc6+:f3+c6>, and <Bb7:c8-b7> a bishop to <Qxb7:f3+b7>.}`,
        plan: { w: 'Win a piece: if 6...Nc6, play 7.Qxc6+. Then finish development calmly. White is winning.' } },
      { name: 'Slav Defence', key: { w: 'qg-slav', b: 'qg-slav~b' },
        idea: { at: '2...c6',
          w: 'Black protects d5 with <the c6 pawn:c6+d5>, so <the c8 bishop can still reach f5:c8-f5>. White keeps the pressure on d5 with <the c-pawn:c4!d5> and <a knight on c3:b1-c3>.',
          b: 'Black protects d5 with <the c6 pawn:c6+d5>. That way <the c8 bishop can still go to f5:c8-f5> or <g4:c8-g4>.' },
        moves: `d4 d5 c4 c6 {<d5 is attacked:c4!d5>. Support it without blocking <the c8 bishop:@c8>. | Black supports <d5:c6+d5> without shutting in <the c8 bishop:@c8>. | <The bishop's diagonal stays open:c8-f5>, the same idea as in the Caro-Kann.}
        Nf3 {Develop and keep options open. | White develops and keeps options open. | The knight <controls e5:f3+e5>.}
        Nf6 {Develop and watch <e4:@e4>. | Black develops and watches <e4:f6+e4>. | The knight also <supports d5:f6+d5>.}
        Nc3 {Add pressure to <d5:@d5>. | White adds pressure to <d5:@d5>. | <d5 has two attackers:c3!d5,c4!d5>.}
        dxc4 {White has not protected <c4:!c4>. | White has not protected c4, so Black takes it. | Now Black threatens to keep it <with b5:b7-b5>.}
        a4 {Black wants to hold the pawn <with b5:b7-b5>. | White stops Black from holding the pawn with b5. | The pawn <covers b5:a4+b5>, and White can win c4 back with e3.}
        Bf5 {Black will play <e6:@e6> soon. <The c8 bishop:@c8> goes out first. | Black brings the bishop out before playing e6. | It <covers e4:f5+e4>, the square White wants most.}
        e3 {Collect <c4:!c4>. Which piece? | White opens a way for the bishop to take on c4. | The bishop <attacks c4:f1!c4>.}
        e6 {<The light bishop is outside:@f5>, so its diagonal can now be closed. | With the light bishop outside, Black closes its diagonal. | <The f8 bishop can come out:f8-b4>.}
        Bxc4 {Take <the pawn:f1!c4>. | White takes the pawn back. | Material is equal, and the bishop is developed.}
        Bb4 {<The c3 knight fights for e4:c3+e4>. | Black pins the knight that fights for e4 <to the king:b4^e1>. | It is harder for White to push to e4.}
        O-O {<The knight is pinned to the king:b4^e1>. | White moves the king off the pinned line. | The pin is gone, and the knight is free again.}`,
        plan: { w: 'Prepare <e4:@e4> <with Qe2:d1-e2>. Once <the pawn reaches e4:e3-e4>, it attacks <the f5 bishop:@f5>, and that bishop must move.', b: '<Castle:e8-g8> and <hold e4 with bishop and knight:f5+e4,f6+e4>. Later, break <with c5:c6-c5>.' } },
    ],
  },
];
