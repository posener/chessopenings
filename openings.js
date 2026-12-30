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
          b: 'Black copies White: <the bishop on c5 looks at f2:c5!f2>, which <only White’s king protects:e1+f2>. Next, <the knight comes to f6 and hits e4:g8-f6,f6!e4>, and White has to protect that pawn.' },
        moves: `e4 {The whole fight is about <the four centre squares:@d4,@e4,@d5,@e5>. Which pawn move gains space and opens the most lines? | White takes a share of <the centre:@d4,@e4,@d5,@e5> and opens lines for <the bishop:f1-c4> and <the queen:d1-h5>. | Next, White would like a second pawn on <d4:d2-d4>.}
        e5 {White has a pawn in <the centre:@d4,@e4,@d5,@e5>. Black needs a share of it too. | Black takes an equal share of <the centre:@d4,@e4,@d5,@e5> and opens lines for <the bishop:f8-c5> and <the queen:d8-h4>. | Nothing protects <e5:!e5> yet, so White can attack it at once.}
        Nf3 {<The e5 pawn:!e5> has no protector. Which developing move makes Black deal with that? | White brings out a knight and <attacks the e5 pawn:f3!e5> in the same move. | }
        Nc6 {<e5 is under attack:f3!e5>. Which developing move protects it? | Black brings out a knight that <protects e5:c6+e5>. | }
        Bc4 {Which square is weakest in Black's camp? <Only the king protects f7:e8+f7>. | White points the bishop at <f7:c4!f7>, the weakest square in Black's camp, as <only the king protects it:e8+f7>. | It also <covers d5:c4+d5>, so Black cannot easily push <the d-pawn:d7-d5> there.}
        Bc5 {White has the same weak point: <only the king protects f2:e1+f2>. | Black takes aim at White's weak square, <f2:c5!f2>. | The bishop also <watches d4:c5+d4>, which makes it harder for White to build a big centre. | Black may also play 3...Be7 here. Then White can take the centre with 4.d4.}
        c3 {White wants a pawn on d4, but <Black covers that square three times:c5+d4,c6+d4,e5+d4>. Prepare it first. | White wants a second pawn in the centre, so the c-pawn gets ready to <support it:c3+d4>. | If White later <plays d4:d2-d4> and <Black takes:e5~d4>, <cxd4:c3~d4> keeps two pawns in the centre. The bishop also gets <a retreat on c2:c4-b3-c2>. | ++ Evans Gambit, 4.b4 [b 4.b4 Bxb4 5.c3 Ba5]: White may also try 4.b4, the Evans Gambit. Take the pawn with 4...Bxb4, and after 5.c3 step back with 5...Ba5.}
        Nf6 {White just spent a move on <a pawn:@c3>. Which developing move can come with a threat? | White spent a move on <a pawn:@c3>, so Black develops with a threat: the knight <attacks e4:f6!e4>, which <nothing protects:!e4>. |  ++ If White pushes 5.d4 [b 5.d4 exd4 6.cxd4 Bb4+]: If 5.d4 exd4 6.cxd4, <the bishop is attacked:d4!c5>, and 6...Bb4+ saves it with check.}
        d3 {<e4 is attacked and has no protector:f6!e4>. Which move protects it without blocking any piece? | White <protects e4:d3+e4> and opens a way out for <the other bishop:c1-g5>. | <The push to d4:d3-d4> can wait. This slow build-up gave the line its name: the very quiet game.}
        d6 {Black wants a firm <centre:@d4,@e4,@d5,@e5>, and <one bishop is still shut in:@c8>. | Black protects <e5:d6+e5> and <the c5 bishop:d6+c5> with one move. | }
        O-O {<The centre:@d4,@e4,@d5,@e5> may open soon, and <the white king:@e1> is still in the middle. | The centre may open soon, so White moves <the king:@g1> out of it first. | }
        O-O {Black has the same worry: <the king:@e8> is still in the middle. | Black puts <the king:@g8> in the corner before the centre opens. | <f7 has two protectors:f8+f7,g8+f7>, so <White's bishop:c4!f7> cannot do much against it.}
        Re1 {White still wants <d4:@d4>. But the moment <the d3 pawn:d3+e4> moves, <e4:@e4> loses its protector. | White <protects e4 from behind:e1+e4>, so that <the d-pawn:d3-d4> is free to move. | Now White threatens 8.d4, which opens the centre and <attacks the c5 bishop:d4!c5>.}
        a6 {When White plays <d4:d3-d4>, <the c5 bishop will be attacked:d4!c5>. Which move gives it a safe square to go back to? | Black makes <a retreat on a7:c5-a7> for the bishop before <d4 can attack it:d3-d4,d4!c5>. | The pawn also <covers b5:a6+b5>, so <Bb5:c4-b5> would lose the bishop to <axb5:a6+b5>.}
        Bb3 {Black can chase the c4 bishop with <the knight:c6-a5,a5!c4> or <the b-pawn:b7-b5,b5!c4>. | White steps back before the bishop can be chased by <the knight:c6-a5> or <the b-pawn:b7-b5>. | If 8...Na5 comes, the bishop can slide back with 9.Bc2.}
        Ba7 {<d4 would attack the bishop:d3-d4,d4!c5>. Where is the bishop safe from that? | Black moves the bishop before <d4:d3-d4> can hit it. | No white pawn can reach it, and it still <aims at f2:a7!f2>.}
        h3 {Before opening <the centre:@d4,@e4,@d5,@e5>, stop <Black's bishop from pinning the f3 knight to the queen:c8-g4,g4^d1,@f3>. | White stops <a black bishop coming to g4:c8-g4> and <pinning the f3 knight to the queen:g4^d1,@f3>. | With that pin ruled out, <d4:d3-d4> comes next.}`,
        plan: { w: 'Bring <the last knight to g3 by way of d2 and f1:b1-d2-f1-g3>, then open the centre <with d4:d3-d4>.', b: 'Trade off White\'s strong bishop <with Be6:c8-e6>, put <a rook on e8:f8-e8>, and play <d5:d6-d5> when it is safe.' } },
      { name: 'Two Knights: the f7 attack', key: { w: 'it-knights', b: 'it-knights~b' },
        idea: { at: '4.Ng5',
          w: 'White attacks f7 with <the bishop:c4!f7> and <the knight:g5!f7>, and <only the king protects it:e8+f7>. Black has to block the bishop with 4...d5, and then gives up a pawn to gain time: 5.exd5 Na5.',
          b: 'White’s <bishop:c4!f7> and <knight:g5!f7> both attack f7. Black blocks the bishop with 4...d5. After 5.exd5, Black does not take back yet but plays 5...Na5, which <chases the bishop:a5!c4>.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 {Black does not have to copy White. <The e4 pawn:!e4> has no protector. | Black does not copy White but counter-attacks: the knight <attacks e4:f6!e4>, which has no protector. | The price is that the knight blocks <the queen's line to g5:d8~g5>, so Black no longer covers that square.}
        Ng5 {<f7 is attacked once:c4!f7> and <only the king protects it:e8+f7>. What if a second piece joins in? | White adds a second attacker to <f7:c4!f7,g5!f7>, which only <the king protects:e8+f7>. | Now White threatens 5.Nxf7, <attacking the queen and a rook:f7!d8,f7!h8>. | If White plays 4.d3 instead, develop with 4...Bc5. Against 4.d4, take with 4...exd4.}
        d5 {<f7 is attacked twice:c4!f7,g5!f7>. Protecting it with 4...Qe7 is not enough: 5.Bxf7+ wins the pawn with check. Cut one of the lines instead. | Black <shuts the bishop's line to f7:c4^f7> with a pawn that also <attacks the bishop:d5!c4>. | It <attacks e4:d5!e4> too, together with <the knight:f6!e4>.}
        exd5 {<The d5 pawn:@d5> blocks the bishop and <attacks it:d5!c4>. Remove it. | White takes on <d5:@d5> and is a pawn up. | The d5 pawn <blocks White's own bishop:c4~f7>, but it <attacks the c6 knight:d5!c6>.}
        Na5 {Taking back with 5...Nxd5 looks natural, but 6.Nxf7 <Kxf7:e8~f7> drags the king into the open. Black has a stronger move. | <Taking on d5:f6-d5> would allow a sacrifice on <f7:g5!f7>, so Black <attacks the bishop:a5!c4> instead. | Black is a pawn down, but <the c8 bishop:c8-g4> and <the f8 bishop:f8-c5> come out freely. | Black can also try 5...Nd4, which you meet with 6.c3, or 5...b5, which you meet with 6.Bf1.}
        Bb5+ {<The bishop is attacked:a5!c4>. Move it so that Black loses time too. | White saves the bishop with <check:b5!e8>, so Black cannot use the move to attack. | The bishop can drop back to <e2:b5-e2> once Black has blocked the check.}
        c6 {Black is in <check:b5!e8>. Block it with something useful. | Black blocks the check with a pawn that also <attacks the bishop:c6!b5>. | <The pawn also attacks d5:c6!d5>.}
        dxc6 {<White's d5 pawn:c6!d5> is attacked, and so is <the bishop:c6!b5>. How can White use the pawn before it is lost? | White uses <the d5 pawn:@d5> to take on <c6:@c6> before it is lost, and stays a pawn ahead. | }
        bxc6 {Which way of taking back also attacks <the bishop:@b5> again? | Black takes with the b-pawn, which now <attacks the bishop:c6!b5> again. | For the pawn, Black gets quick development and <the b-file for the rook:a8-b8>.}
        Be2 {The bishop is <attacked again:c6!b5>. Where can it go and still help <the g5 knight:@g5>? | From <e2:@e2> the bishop <guards f3:e2+f3>, so <the g5 knight:g5-f3> can retreat there. | }
        h6 {<White's knight on g5:@g5> has no support. How can Black gain a move? | Black gains time by <attacking the g5 knight:h6!g5>, which nothing protects. | Each move of that knight puts Black further ahead in development.}
        Nf3 {<The knight is attacked:h6!g5>. Where is it useful? | White pulls the attacked knight back to a square where it <attacks the e5 pawn:f3!e5>. | <e5 has no protector:!e5>, but Black can <push the pawn on:e5-e4> instead.}
        e4 {<The e5 pawn is attacked:f3!e5>. Is there a better answer than protecting it? | Black pushes the pawn on, and it <attacks the knight:e4!f3>. | The pawn also <covers d3:e4+d3>, which makes it harder for White to develop.}
        Ne5 {<The knight is attacked:e4!f3>. Going back would let Black take over the game. | White jumps forward instead, where the knight <attacks c6 and f7:e5!c6,e5!f7>. | <Black's knight on f6:@f6> stands in front of the f-pawn, so <the pawn cannot chase it:f7~f6>.}`,
        plan: { w: 'White is a pawn up. Hold the centre <with d4:d2-d4>, <castle:e1-g1>, and trade pieces: the fewer pieces on the board, the more the extra pawn counts.', b: 'Black\'s pieces are out faster, and that is worth the pawn. Attack <the e5 knight:@e5> <with Bd6:f8-d6,d6!e5>, <castle:e8~g8>, and point your pieces at White\'s king.' } },
      { name: 'Fried Liver: punishing 5...Nxd5', key: { w: 'it-liver' },
        idea: { at: '5...Nxd5',
          w: 'Black has recovered the pawn on <d5:@d5> with the knight, and that leaves <f7:g5!f7> weak. 6.Nxf7 Kxf7 7.Qf3+ pulls Black’s king out, and then <the queen:f3!d5> and <the bishop:c4!d5> both attack d5.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 {Black wants <the pawn on d5:!d5> back. | Black recovers the pawn on <d5:@d5>. It looks natural, but it is a mistake. | The knight stands <where the bishop attacks it:c4!d5>, and <f7 is weak:g5!f7> enough for a sacrifice.}
        Nxf7 {<f7 is attacked:g5!f7> and <only the king protects it:e8+f7>. What if <the king:@e8> is forced to take there? | White gives up a knight to drag <Black's king:@e8> into the open. | It <attacks the queen and a rook at once:f7!d8,f7!h8>, so Black has to take it.}
        Kxf7 {<Queen and rook are both attacked:f7!d8,f7!h8>, so the knight must go. | Only <the king:@f7> can take the knight. | Black is a knight up, but the king has left its shelter, and only <the d5 knight blocks the bishop:c4^f7,@d5>.}
        Qf3+ {<The knight on d5:@d5> is all that stands <between bishop and king:c4^f7>. Which check also attacks it? | White gives check with the queen, which also <hits the d5 knight:f3!d5>. | <The d5 knight is attacked twice:f3!d5,c4!d5> and has one protector, <the queen:d8+d5>.}
        Ke6 {The king is in <check:f3!f7>, and <the knight is attacked twice:f3!d5,c4!d5>. If the king steps back with 7...Ke8, 8.Bxd5 wins the knight. | Black walks the king forward, because only from there can it <protect the knight:e6+d5>. | The king now stands in the centre, and <Nc3:b1-c3,c3!d5> would add a third attacker on the knight.}
        Nc3 {<The d5 knight:@d5> <cannot move:c4^e6>, because the bishop would then hit the king. Which developing move adds an attacker? | White adds <a third attacker on the pinned knight:c3!d5,c4^e6>. | <Three pieces attack d5:c3!d5,c4!d5,f3!d5> against <two protectors:e6+d5,d8+d5>, and White threatens 9.Bxd5+.}`,
        plan: { w: 'Open the centre <with d4:d2-d4>, <castle:e1-g1>, and bring a rook to the e-file, <where Black\'s king stands:@e6>.' } },
      { name: 'Traxler: meeting 4...Bc5', key: { w: 'it-traxler' },
        idea: { at: '4...Bc5',
          w: 'Black leaves <f7 unprotected:g5!f7> and <looks at f2:c5!f2> instead. White takes on <f7:c4!f7> with the bishop first, 5.Bxf7+, so that the king has to move and can no longer castle.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 {<f7 is attacked twice:c4!f7,g5!f7>. Should Black block, or hit back somewhere else? | Black ignores <the attack on f7:c4!f7,g5!f7> and counter-attacks <f2:c5!f2>. | If 5.Nxf7, Black answers 5...Bxf2+, and the play gets very sharp.}
        Bxf7+ {White can take on <f7:@f7> with the knight or the bishop. Which one is safe, with <f2 under attack:c5!f2>? | White takes on <f7:@f7> with the bishop, and with check, so Black gets no time to attack <f2:c5!f2>. | Black's king will have to move and loses the right to castle.}
        Ke7 {The king is in <check:f7!e8>, and it cannot take, because <the knight protects the bishop:g5+f7>. | Black steps the king forward to <attack the bishop:e7!f7>. | <The rook can now come to f8:h8-f8> and use the open f-file.}
        Bb3 {White has won a pawn. Now keep it, and bring <the bishop:@f7> to safety. | On <b3:@b3> the bishop is safe and still <watches f7:b3+f7>. | White has an extra pawn, and <Black's king:@e7> is stuck in the middle.}
        Rf8 {Black is a pawn down and needs active pieces. <The f-pawn is gone:@f7>, so the f-file is open. | Black's rook takes the open f-file, to make up for the lost pawn. | Once <the f6 knight:@f6> moves, the rook will <hit f2:f8^f2>.}
        O-O {<Black is lining up against f2:c5!f2,f8^f2>. Get <the king:@e1> out of <the centre:@d4,@e4,@d5,@e5>. | White castles away from <the attack on f2:c5!f2,f8^f2>. | <The rook and the king both protect f2:f1+f2,g1+f2>.}`,
        plan: { w: 'Develop calmly <with d3:d2-d3> and <Nc3:b1-c3>. You keep the extra pawn, and Black\'s king stays exposed.' } },
      { name: 'Anti-Fried Liver: meeting 3...h6', key: { w: 'it-h6' },
        idea: { at: '3...h6',
          w: '3...h6 stops White’s knight from coming to g5: <Ng5:f3-g5> would now lose it to <hxg5:h6+g5>. Black spent a move on that, so White opens the centre at once with 4.d4, while <the bishop still looks at f7:c4!f7>.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 h6 {White's bishop aims at <f7:c4!f7>, and <Ng5:f3-g5> could add a second attacker. How can Black stop that early? | Black stops White's knight: <Ng5:f3-g5> would now lose it to <hxg5:h6+g5>. |  | ++ Trap for 3...Nd4 [w 3...Nd4 4.Nxd4]: Black may also play 3...Nd4. Then 4.Nxe5 is a trap, as 4...Qg5 <attacks the knight and g2:g5!e5,g5!g2>. Play 4.Nxd4 instead.}
        d4 {Black spent a move on a pawn at the edge. How can White use the time? | Black spent a move at the edge of the board, so White opens <the centre:@d4,@e4,@d5,@e5> at once. | <e5 is attacked twice:d4!e5,f3!e5> and <protected once:c6+e5>.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:c6+e5>. How does Black avoid losing a pawn? | Black takes <on d4:@d4> first, so that no pawn is lost. |  | If Black plays 4...d6 instead, simply develop with 5.Nc3.}
        Nxd4 {<Black has a pawn on d4:!d4>. Which piece takes it back best? | The knight takes on <d4:@d4> rather than the queen, which would be lost to <the c6 knight:c6!d4>. | White now has <the only pawn in the middle:@e4>, and more room.}
        Nxd4 {<White's knight on d4:@d4> stands in the middle. Can Black trade it off? | Black trades knights, and <White has to take back with the queen:d1-d4>. |  | ++ Against 5...Bc5 [w 5...Bc5 6.Bxf7+ Kxf7 7.Qh5+ Kf8 8.Qxc5+]: If 5...Bc5 instead, 6.Bxf7+ Kxf7 7.Qh5+ Kf8 8.Qxc5+ wins the bishop back and keeps an extra pawn.}
        Qxd4 {<Black has a knight on d4:!d4>. Win it back. | From <d4:@d4> the queen <looks at g7:d4!g7>. | <The f8 bishop:f8+g7> has to stay back, as it is the only thing guarding g7.}
        d6 {<White's queen:@d4> looks at <g7:d4!g7> and rules the middle. How can Black start to get pieces out? | Black makes a solid pawn move that opens a way for <the c8 bishop:c8-e6>. | It also stops <e5:e4-e5>, with <the d-pawn guarding that square:d6+e5>. | If 6...Nf6 instead, 7.e5 <attacks the knight:e5!f6>. If 6...c5, 7.Qd5 <threatens mate on f7:d5!f7> and <attacks c5:d5!c5>.}
        Nc3 {<The b1 knight:@b1> is still at home. Which square supports the centre from there? | White develops the knight, which <protects e4:c3+e4>. | <The c1 bishop:c1-f4> comes out next.}
        Nf6 {Black is behind in development. Which piece can come out with a threat? | Black develops and <attacks e4:f6!e4>. | }
        Bf4 {<The c1 bishop:@c1> is still at home. Where does it put the most pressure? | White brings the bishop out to press on <d6:f4!d6>, Black's most important pawn. | }
        Be7 {<Black's king:@e8> wants to leave the middle. Which piece stands in the way? | Black is free to move this bishop, as <the f6 knight:@f6> now blocks <the queen's line to g7:d4^g7>. | }
        O-O-O {<The king:@e1> and <the a1 rook:@a1> can both be put to better use with one move. Which side? | White castles long, which also brings a rook to the d-file. | <Queen, bishop and rook all press on d6:d4!d6,f4!d6,d1^d6>, and White is ahead in development.}`,
        plan: { w: 'Once Black <castles:e8-g8>, push <the h-pawn:h2-h4> toward the king, and look for <e5:e4-e5> to open the centre.' } },
      { name: 'Paris Defence: meeting 3...d6', key: { w: 'it-d6' },
        idea: { at: '3...d6',
          w: 'Black protects e5 with <the d6 pawn:d6+e5>, but that pawn shuts in <the f8 bishop:f8~c5>. White has more room, and strikes in the centre at once with 4.d4.' },
        moves: `e4 e5 Nf3 Nc6 Bc4 d6 {How can Black hold <e5:@e5> with a pawn and let a bishop out at the same time? | Black <protects e5 with a pawn:d6+e5> and opens a way for <the c8 bishop:c8-g4>. | <The pawn:@d6> shuts in <the f8 bishop:f8~c5>, so Black has less room but a solid position.}
        d4 {Black played quietly. What is the best way to take more room? | White takes <the centre:@d4,@e4,@d5,@e5> while Black is not ready to fight for it. | <e5 is attacked twice:d4!e5,f3!e5> and <protected twice:c6+e5,d6+e5>.}
        Bg4 {<e5 is attacked twice:d4!e5,f3!e5>. How can Black hold back one of the attackers? | Black <pins the f3 knight to the queen:g4^d1,@f3>. That knight is one of the two <attackers of e5:d4!e5,f3!e5>. |  | If 4...exd4 instead, take back with 5.Nxd4, much as against 3...h6.}
        h3 {<The knight is pinned:g4^d1>. How can White make the bishop decide? | White's pawn <attacks the bishop:h3!g4>, which has to <take on f3:g4-f3> or <step back to h5:g4-h5>. | }
        Bxf3 {<The bishop is attacked:h3!g4>. Trade it or keep it? | Black gives up the bishop for the knight, which was fighting for <e5:@e5>. | <The queen will come to f3:d1-f3>, where it <looks at f7:f3!f7> together with the bishop. | ++ Against 5...Bh5 [w 5...Bh5 6.g4 Bg6 7.d5]: If 5...Bh5 instead, play 6.g4 Bg6 7.d5, and <the c6 knight has to leave:d5!c6>.}
        Qxf3 {<The bishop on f3:!f3> took a knight. Which piece takes back best? | The queen takes back, not <the g-pawn:@g2>, so White's pawns stay whole. | <Queen:f3!f7> and <bishop:c4!f7> both attack f7, so White threatens 7.Qxf7, checkmate.}
        Nf6 {White threatens <mate on f7:f3!f7,c4!f7>. How can Black stop it and develop? | Black brings out a knight that blocks <the queen's line to f7:f3~f7>. | <The knight also attacks e4:f6!e4>. | Taking the pawn with 6...Nxd4 is a mistake: White mates with 7.Qxf7.}
        d5 {<The c6 knight presses on d4:c6!d4>. How can White push it back and gain space? | White pushes the pawn to <chase the knight:d5!c6> and take more room. | }
        Ne7 {<The knight is attacked:d5!c6>. Which square keeps it useful? | Black moves the knight to e7, from where it can go <on to g6:e7-g6>. | <Both black knights look at d5:e7!d5,f6!d5>.}
        Nc3 {<Two black knights look at d5:e7!d5,f6!d5>. Which developing move helps that pawn? | White develops the last knight and protects <d5 and e4:c3+d5,c3+e4>. | <d5 has three protectors:e4+d5,c3+d5,c4+d5> against <two attackers:e7!d5,f6!d5>.}`,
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
          w: 'White’s bishop <attacks the knight on c6:b5!c6>, and that knight <protects e5:c6+e5>. White cannot win <the e5 pawn:f3!e5> yet, but that threat stays. Later, <c3:c2-c3> and <d4:d2-d4> take the centre.',
          b: 'White’s bishop <attacks the knight:b5!c6> that <protects e5:c6+e5>. With 3...a6, Black makes the bishop choose between taking the knight and stepping back. Then Black keeps <e5 protected:c6+e5> and develops.' },
        moves: `e4 e5 Nf3 Nc6 Bb5 {<e5:!e5> is held by <one knight:c6+e5>. Which move puts pressure on that protector? | <Only one knight holds e5:c6+e5>, so White <attacks that knight:b5!c6>. | }
        a6 {White's bishop <attacks the knight:b5!c6>. Make the bishop decide right away. | Black <attacks the bishop:a6!b5> to make White decide at once. | Taking <the knight:b5!c6> would not win a pawn yet, as Black would get it back. ++ Why 4.Bxc6 wins no pawn [b 4.Bxc6 dxc6 5.Nxe5 Qd4 6.Nf3 Qxe4+]: If 4.Bxc6 dxc6 5.Nxe5, then 5...Qd4 <forks the knight and e4:d4!e5,d4!e4>. After 6.Nf3 Qxe4+, Black has the pawn back. | If Black plays 3...Nf6 instead, the answer is 4.O-O. Against 3...Bc5, play 4.c3 and later 5.d4.}
        Ba4 {<The bishop is attacked:a6!b5>. Where can it go and keep the pressure on the knight? | White keeps the bishop, which still <attacks the c6 knight:a4!c6>, e5's <only protector:c6+e5>. | }
        Nf6 {<The e4 pawn:!e4> has no protector. | Black develops with a threat: the knight <attacks e4:f6!e4>, which has no protector. | }
        O-O {<e4 is attacked:f6!e4>. But if Black takes it, the e-file opens right in front of <Black's king:@e8>. | White leaves <e4:@e4> open on purpose and gets the king safe first. | Black can take <the e4 pawn:f6!e4>, but White wins a pawn back. ++ 5...Nxe4, with 6.Re1 [wb 5...Nxe4 6.Re1 Nc5 7.Bxc6 dxc6 8.Nxe5]: If 5...Nxe4, 6.Re1 <attacks the knight:e1!e4>, and after 6...Nc5 7.Bxc6 dxc6 8.Nxe5, White has the pawn back.}
        Be7 {The e-file can open at any moment, and <the king:@e8> is still standing on it. | Black gets ready to castle and <shields the king:@e7,@e8> on the e-file. |  | ++ 5...Nxe4, with 6.d4 [w 5...Nxe4 6.d4 b5 7.Bb3 d5 8.dxe5]: If Black takes the pawn with 5...Nxe4 instead, play 6.d4. After 6...b5 7.Bb3 and 7...d5, 8.dxe5 gives you the pawn back.}
        Re1 {<e4 is still attacked:f6!e4>. What can protect it for good? | White <protects e4:e1+e4> with the rook. | Now White threatens to take <the knight that guards e5:a4!c6,c6+e5> and win <the pawn:f3!e5>. ++ The threat of 7.Bxc6 [w 6...h6 7.Bxc6 dxc6 8.Nxe5]: White threatens 7.Bxc6 dxc6 8.Nxe5, winning a pawn, and 8...Qd4 would not win it back, because <e4 is held:e1+e4>.}
        b5 {White threatens 7.Bxc6 <dxc6:d7~c6>, and then 8.Nxe5 wins a pawn. Stop it. | Black stops that threat by <attacking the bishop:b5!a4>. | <The bishop's line to the knight is broken:a4^c6>, and Black has space on the queenside.}
        Bb3 {<The bishop is attacked:b5!a4>. Is there another good diagonal for it? | White saves the bishop on a diagonal that <aims at f7:b3!f7>. | In the Ruy Lopez <this is White's best bishop:@b3>, so Black often tries to trade it off.}
        d6 {<e5 is attacked:f3!e5> and <only a knight holds it:c6+e5>. <The c8 bishop:@c8> is shut in too. | Black <protects e5:d6+e5> with a pawn, which is steadier than a knight. | That frees <the c6 knight:c6-a5> to leave its guard duty.}
        c3 {White wants to play <d4:@d4>. Also, <Na5 would attack the bishop:c6-a5,a5!b3>, which needs a square to go to. | White gets ready for <d4:d2-d4> and makes <a retreat on c2:b3-c2> for the bishop. | The pawn also stops <Nb4:c6-b4,c3+b4> and <Nd4:c6-d4,c3+d4>.}
        O-O {White is about to open the centre <with d4:d2-d4>. <The king:@e8> should leave first. | Black moves <the king:@g8> to safety before White opens the centre. | <f7 has two protectors:f8+f7,g8+f7>, so <the b3 bishop:b3!f7> can do little against it.}
        h3 {White wants <d4:@d4>, and <the f3 knight supports it:f3+d4>. <A bishop on g4 would pin that knight to the queen:c8-g4,g4^d1>. | White stops <a black bishop coming to g4:c8-g4> and <pinning the f3 knight to the queen:g4^d1,@f3>. | With that pin ruled out, <d4:d2-d4> can come.}
        Na5 {<White's best piece is the b3 bishop:b3!f7>. | Black goes after White's best piece and <attacks the b3 bishop:a5!b3>. | The knight also gets out of the c-pawn's way, so <c5:c7-c5> can follow.}
        Bc2 {<The bishop is attacked:a5!b3>. White wants to keep it. | White keeps the bishop, and on c2 it <protects e4:c2+e4>. | Once <the e4 pawn:@e4> moves or is traded, the bishop <attacks h7:c2^h7>.}
        c5 {How can Black gain space and more control of <d4:@d4>? | Black takes space on the queenside, and a second pawn now <watches d4:c5+d4,e5+d4>. | }`,
        plan: { w: 'Open the centre <with d4:d2-d4>, then bring <the b1 knight to the kingside by way of d2 and f1:b1~d2~f1~g3>.', b: 'Keep <e5 supported:d6+e5> and <your grip on d4:c5+d4,e5+d4>, put <the queen on c7:d8-c7>, and use your queenside space.' } },
      { name: 'Scotch', key: { w: 'e5-scotch~w', b: 'e5-scotch' },
        idea: { at: '3.d4',
          w: 'White attacks e5 twice at once, with <the d4 pawn:d4!e5> and <the knight:f3!e5>, and Black has <only one defender:c6+e5>. The centre opens early, so White’s pieces get open lines.',
          b: 'White attacks e5 with <the pawn:d4!e5> and <the knight:f3!e5>. Black takes with 3...exd4, and after 4.Nxd4 <attacks that knight:c5!d4> with 4...Bc5.' },
        moves: `e4 e5 Nf3 Nc6 d4 {White can open <the centre:@d4,@e4,@d5,@e5> right away. | White opens the centre and <attacks e5 a second time:d4!e5,f3!e5>. | <e5 now has two attackers:d4!e5,f3!e5> and only <one protector:c6+e5>.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:c6+e5>. White threatens to win it with 4.dxe5. | Black takes <on d4:@d4> first, so that no pawn is lost. | }
        Nxd4 {White gave up <a pawn:@d4> for a moment. Which piece takes back and likes <the centre:@d4,@e4,@d5,@e5>? | The knight takes on <d4:@d4> rather than the queen, which would be lost to <the c6 knight:c6!d4>. | White now has <the only centre pawn:@e4>, the point of this opening. | If White plays 4.Bc4 instead, develop with 4...Nf6.}
        Bc5 {<The d4 knight:@d4> is <protected only by the queen:d1+d4>. Which developing move puts pressure on it? | Black adds a second attacker to <the d4 knight:c5!d4,c6!d4>, which <only the queen protects:d1+d4>. |  | ++ Against 4...Nf6 [w 4...Nf6 5.Nxc6 bxc6 6.e5]: If Black plays 4...Nf6 instead, take the knight with 5.Nxc6 bxc6 and then push 6.e5, <attacking the knight on f6:e5!f6>.}
        Be3 {<The knight is attacked twice:c5!d4,c6!d4> and <protected once:d1+d4>. | White adds <a second protector to d4:e3+d4>. | White also threatens to <take on c6:d4!c6> and then win <the c5 bishop:e3^c5>. ++ The threat of 6.Nxc6 [w 5...h6 6.Nxc6 bxc6 7.Bxc5]: White threatens 6.Nxc6 bxc6 7.Bxc5, winning a bishop.}
        Qf6 {<d4 is balanced:c5!d4,c6!d4,d1+d4,e3+d4>, two against two. Can Black add one more? | Black brings a <third attacker to d4:f6!d4,c5!d4,c6!d4>, and the queen also <protects the c6 knight:f6+c6>. | <The two protectors of d4:d1+d4,e3+d4> are no longer enough. ++ The threat of 6...Bxd4 [b 6.h3 Bxd4 7.Bxd4 Nxd4]: Black threatens 6...Bxd4 7.Bxd4 Nxd4, winning a piece.}
        c3 {<Three pieces attack d4:f6!d4,c5!d4,c6!d4>, and <only two protect it:d1+d4,e3+d4>. | White adds <a third protector to d4:c3+d4,e3+d4,d1+d4>. | }
        Nge7 {The queen took <the knight's usual square, f6:g8~f6>. Where can <that knight:@g8> go instead? | <The queen:@f6> stands on the knight's usual square, so the knight uses <e7:@e7>. | From there it <protects the c6 knight:e7+c6>.}
        Bc4 {<White's d4 knight is well protected:c3+d4,e3+d4,d1+d4>. Now <the f1 bishop:@f1> and <the king:@e1> need attention. | <The d4 knight:@d4> is safe for now, so White brings the bishop out to <aim at f7:c4!f7>. | }
        Ne5 {<The bishop on c4:!c4> has no protector. | Black <attacks the bishop on c4:e5!c4>, which has no protector. | }
        Be2 {<The bishop is attacked:e5!c4>. Where does it help <the king:@e1>? | <The bishop:@e2> steps out of <the e5 knight's:@e5> reach. | It <covers f3 and g4:e2+f3,e2+g4>, so <Nf3+:e5-f3> or <Ng4:e5-g4> would lose <the knight:@e5>.}
        Qg6 {White is about to <castle:e1-g1>. What can Black hit first? | Black's queen moves to <attack e4 and g2:g6!e4,g6!g2>, two pawns that nothing protects. | }`,
        plan: { w: '<Castle:e1-g1>, even if Black then plays 9...Qxe4. White <chases the queen:d2!e4> with 10.Nd2, and the time gained is worth more than the pawn.', b: '<Castle:e8-g8> first and support the knight <with d6:d7-d6,d6+e5>. Taking the pawn with 9...Qxe4 too early loses time, because 10.Nd2 <chases the queen:d2!e4>.' } },
      { name: 'King’s Gambit', key: { w: 'e5-kg~w', b: 'e5-kg' },
        idea: { at: '2.f4',
          w: 'White offers <the f4 pawn:f4!e5> to pull <Black’s e5 pawn:e5!f4> out of the centre. If Black takes it with 2...exf4, White can put <a second pawn on d4:d2-d4>, next to <e4:@e4>.',
          b: 'White offers a pawn. Black accepts it with 2...exf4, and is ready to give it back with <d5:d7-d5> later, to get the pieces out fast.' },
        moves: `e4 e5 f4 {<Black's e5 pawn holds the centre:e5+d4,e5+f4>. Can White pull it away? | White offers the f-pawn to pull <Black's e5 pawn:@e5> out of the centre. | If Black takes, White can build <a big centre:@d4,@e4>, but <White's king loses some cover:!f2>.}
        exf4 {<e5 is attacked:f4!e5>, and the attacker is a free pawn. | Black takes the offered pawn on <f4:@f4>. | Black now threatens <check on h4:d8-h4>. | Against 2...d5, take with 3.exd5. ++ Trap for 2...Bc5 [w 2...Bc5 3.Nf3]: Black can also decline with 2...Bc5. Then do not take on e5: 3.fxe5 loses to 3...Qh4+, as the queen <hits the king and the e4 pawn:h4!e1,h4!e4>. Play 3.Nf3 instead, which <covers h4:f3+h4>.}
        Nf3 {Black threatens 3...Qh4+, and White's king would have to walk out <to e2:e1-e2>. | White develops and stops the check by <covering h4:f3+h4>. | White still has to win <the f4 pawn:@f4> back. | If White plays 3.Bc4 instead, strike back with 3...d5 as well.}
        d5 {Black is a pawn up but has no piece out yet. Give something back to free your pieces. | Black gives the pawn back: the d-pawn <attacks e4:d5!e4>, and the pieces can come out quickly. | }
        exd5 {<e4 is attacked:d5!e4>. | White takes on <d5:@d5> instead of losing <the pawn on e4:@e4>. | }
        Nf6 {<The pawn on d5:!d5> is loose. But after 4...Qxd5, 5.Nc3 would chase the queen around the board. | Black hits <d5:f6!d5> with the knight, since a queen taking there would be chased by <Nc3:b1-c3>. | }
        Bc4 {<d5 is attacked twice:f6!d5,d8!d5> and nothing protects it. | White <protects d5:c4+d5> and develops. | }
        Nxd5 {d5 has <two attackers:f6!d5,d8!d5> against <one protector:c4+d5>. | Black takes the d-pawn back and is a pawn up again. | The knight also <protects the f4 pawn:d5+f4> that White wants back.}
        O-O {The e-file is open and <the king:@e1> is standing on it. | White gets <the king:@g1> off the open e-file. | <The rook lines up with the f4 pawn:f1^f4> behind <the knight:@f3>.}
        Be7 {Now <Black's king:@e8> is the one on the open file. | Black <shields the king:@e7,@e8> on the open e-file. | }
        Bxd5 {One knight does a lot for Black: it <holds f4:d5+f4>. | White trades the bishop for the knight on <d5:@d5>, so <the f4 pawn:!f4> loses its protector. | Next <d4:d2-d4> opens <the c1 bishop’s way:c1~f4> to the f4 pawn.}
        Qxd5 {How does Black get the piece back? | From d5 the queen <hits the f3 knight:d5!f3>. | <Nc3:b1-c3,c3!d5> can chase her there, but Black keeps <both bishops:@c8,@e7>.}
        Nc3 {<Black's queen:@d5> is out early. Which developing move attacks her? | White develops by <attacking the queen:c3!d5>. | }
        Qd8 {<The queen is attacked:c3!d5>. Is there anything for her to do out there? | Black takes the queen home to <d8:@d8>, where nothing can hit her. | }
        d4 {White needs <the c1 bishop:@c1> in the game. | White takes <the centre:@d4,@e4,@d5,@e5> and opens the way for <the c1 bishop:c1-f4>. | The bishop <attacks f4:c1!f4>, and White threatens to win the pawn back with 10.Bxf4.}
        O-O {<f4 is going to fall:c1!f4>. Use the time for <the king:@e8>. | Black gets <the king:@g8> safe, as <the f4 pawn:c1!f4> cannot be held. | After 10.Bxf4 material is level.}`,
        plan: { w: 'Take back <the f4 pawn:c1-f4>, then use the open e-file <with the rook:f1-e1>.', b: 'Let <f4:@f4> go. Develop <the bishop to g4:c8-g4> and <the knight to c6:b8-c6,c6!d4>, and put pressure on <d4:@d4>.' } },
      { name: 'Vienna Gambit', key: { w: 'e5-vienna~w', b: 'e5-vienna' },
        idea: { at: '3.f4',
          w: '<The knight on c3:c3+e4> protects e4 first, and then <the f4 pawn:f4!e5> attacks e5. White wants to push Black back and keep the centre.',
          b: 'White attacks e5 with <the f4 pawn:f4!e5>. Black does not take it, but strikes back in the centre with 3...d5. After 4.fxe5, <the knight takes on e4:f6!e4>.' },
        moves: `e4 e5 Nc3 {White wants to play <f4:@f4>, but first <the e4 pawn:!e4> should be safe. | White <protects e4:c3+e4> before pushing the f-pawn. | <Next comes f4:f2-f4>, a King's Gambit with <e4 already safe:c3+e4>.}
        Nf6 {Black wants to push <d5:@d5>. Which developing move can support it? | Black develops and gets <support ready for d5:f6+d5>. |  | If Black plays 2...Nc6 instead, simply develop with 3.Bc4.}
        f4 {<e4 is protected:c3+e4>. Which pawn can now go on the attack? | With <e4 protected:c3+e4>, White strikes at <e5:f4!e5> with the f-pawn. | If 3...exf4, 4.e5 <hits the knight:e5!f6>. | If White plays 3.Bc4 instead, a safe reply is 3...Nc6.}
        d5 {If 3...exf4, 4.e5 <attacks the knight:e5!f6>. Where can Black strike in <the centre:@d4,@e4,@d5,@e5> instead? | Instead of taking on <f4:@f4>, Black hits back in the centre and <attacks e4:d5!e4>. | <e4 is attacked twice:d5!e4,f6!e4> and <protected once:c3+e4>.}
        fxe5 {<e5 can be taken:f4!e5>. What does the pawn hit from there? | White takes on e5 and with the same move <attacks the knight:e5!f6>. | }
        Nxe4 {<The knight is attacked:e5!f6>. Forward is better than back. | Black's knight goes forward instead of back, and takes <a pawn:@e4> in return. | Supported by <the d5 pawn:d5+e4>, it is Black's best piece.}
        Nf3 {<White's f-pawn is gone:@f2>, so Black threatens 5...Qh4+. After 6.g3, 6...Nxg3 takes a pawn and <attacks the rook:g3!h1>. | White develops, <protects e5:f3+e5> and stops <Qh4+:d8-h4>, which would now lose the queen to <Nxh4:f3+h4>. | }
        Be7 {<Black's king:@e8> should leave <the centre:@d4,@e4,@d5,@e5>. | Black brings out the last kingside piece so that the king can leave the centre. | }
        d4 {<The e5 pawn:@e5> is White's most important pawn. Which pawn can support it? | White's d-pawn <supports e5:d4+e5>, the pawn that gives White space. | }
        O-O {One move makes <the king:@e8> safe. | Black gets <the king:@g8> safe first. | <The knight on e4:@e4> is strong, and Black can <hit White's centre with c5:c7-c5,c5!d4>.}`,
        plan: { w: 'Challenge the knight <with Bd3:f1-d3>, then <castle:e1~g1>.', b: 'Keep or trade <the e4 knight:@e4>, then attack White\'s centre <with c5:c7-c5,c5!d4> or <f6:f7-f6,f6!e5>.' } },
      { name: 'Stopping Scholar’s Mate', key: { b: 'e5-scholar' },
        idea: { at: '3.Bc4',
          b: 'White’s <queen:h5!f7> and <bishop:c4!f7> both aim at f7, which <only the king protects:e8+f7>. White threatens 4.Qxf7, checkmate. Black stops it with 3...g6, and then gains time by <chasing the two pieces:g6!h5,c6-a5,a5!c4>.' },
        moves: `e4 e5 Qh5 {Black’s weakest square is <f7:@f7>. Which early queen move aims at it? | White hopes for a quick mate: the queen <attacks e5:h5!e5> and <aims at f7:h5!f7>. | <A queen out this early can be chased:g7-g6,g6!h5>. | White may also start with 2.Bc4. Then 2...Nf6 stops the queen from coming to <h5:f6+h5>.}
        Nc6 {<Two pawns are attacked:h5!e5,h5!f7>. <The king protects f7:e8+f7>, but <nothing protects e5:!e5>. | Black develops and <protects e5:c6+e5>. | Watch <f7:!f7>: <Bc4:f1-c4> would bring a second attacker.}
        Bc4 {White needs a second attacker on <f7:h5!f7>. | <Bishop and queen both aim at f7:h5!f7,c4!f7>, which <only the king protects:e8+f7>. | Now White threatens 4.Qxf7, checkmate.}
        g6 {White threatens <mate on f7:h5!f7,c4!f7>. Block it, and gain time doing it. Careful: 3...Nf6 attacks the queen too, but it allows 4.Qxf7, checkmate. | Black closes <the queen’s line to f7:h5~f7> with a pawn that also <attacks her:g6!h5>, so Black gains time. | }
        Qf3 {<The queen is attacked:g6!h5>. White looks for another way to <f7:@f7>. | White pulls the queen back to f3, from where it still <aims at f7:f3!f7>. | <With the bishop:c4!f7>, that threatens 5.Qxf7, checkmate.}
        Nf6 {<The mate threat is back:f3!f7,c4!f7>: White wants 5.Qxf7, checkmate. Block the line again, with a useful piece. | Black develops and <blocks the queen's line to f7:f3~f7>. | White's queen has now moved twice for nothing.}
        Ne2 {Black would like to play <Nd4:c6-d4> and <attack the queen:d4!f3>. How can White stop that while developing? | White's knight <guards d4:e2+d4>, so <Nd4:c6-d4> cannot safely <hit the queen:d4!f3>. | It goes to <e2:@e2> because the queen stands on <f3:@f3>, the knight's usual square.}
        Bg7 {<The g-pawn moved:@g6>. What should look after <the squares f6 and h6:!f6,!h6>? | From g7 the bishop <guards f6 and h6:g7+f6,g7+h6>, the squares the g-pawn left behind. | White's queen is in the way of the f-pawn, so <f4:f2~f4> has to wait.}
        d3 {White’s <c1 bishop:@c1> has no way out. Which pawn move frees it? | White <protects e4:d3+e4> and frees <the c1 bishop:c1-g5>. | Black’s next target is <the c4 bishop:c6-a5,a5!c4>.}
        d6 {<Black's c8 bishop:@c8> is the last piece shut in. | Black <opens a way out for the c8 bishop:c8-g4>. | Soon <the bishop can go to g4:c8-g4> and <attack the queen:g4!f3>.}`,
        plan: { b: 'Chase the queen <with Bg4:c8-g4,g4!f3> and the bishop <with Na5:c6-a5,a5!c4>. White moves the same two pieces again and again while Black develops.' } },
      { name: 'Petrov', key: { w: 'it-petrov', b: 'it-petrov~b' },
        idea: { at: '2...Nf6',
          w: 'Black leaves <e5:!e5> unprotected and <attacks e4:f6!e4> instead. White takes first, with 3.Nxe5. Black gets the pawn back with 3...d6 4.Nf3 Nxe4, and White gains time to develop.',
          b: 'Black leaves <e5:!e5> alone and <attacks e4:f6!e4>. After 3.Nxe5, do not take on <e4:f6!e4> at once. First <chase the knight:d6!e5> with 3...d6, and then take: 4.Nf3 Nxe4.' },
        moves: `e4 e5 Nf3 Nf6 {<e5 is attacked:f3!e5>. Instead of protecting it, can Black attack too? | Black leaves <e5:!e5> alone and counter-attacks: the knight <hits e4:f6!e4>. | The position stays close to symmetrical, so this defence is known for being very hard to beat.}
        Nxe5 {<Neither e-pawn is protected:!e4,!e5>. How can White use that? | White takes first, and Black has to spend time <chasing the knight:d7-d6,d6!e5> before getting the pawn back on <e4:@e4>. |  ++ Trap for 3...Nxe4 [w 3...Nxe4 4.Qe2 Nf6 5.Nc6+]: After 3...Nxe4, 4.Qe2 <attacks the knight:e2!e4>, and if it runs away with 4...Nf6, then 5.Nc6+ is check from the queen on e2 and <wins Black’s queen:c6!d8>. | If White plays 3.d4 instead, take with 3...Nxe4. Against 3.Nc3, 3...Nc6 is solid.}
        d6 {Taking <e4:@e4> at once walks into a trap. What should Black do first? | Black <chases the knight:d6!e5> first, because taking <e4:@e4> at once runs into <Qe2:d1-e2>. | <The e4 pawn:!e4> stays unprotected, so there is no hurry to take it.}
        Nf3 {<The knight is attacked:d6!e5>. Sacrificing it with 4.Nxf7 is only a gamble. Where should it go? | White goes back to f3, where the knight <supports a push to d4:f3+d4,d2-d4>. | When Black takes on <e4:@e4>, White will challenge that knight at once.}
        Nxe4 {<The e4 pawn:!e4> has no protector. The trap with <Qe2:d1-e2> is gone too, because White's knight has left <e5:@e5>. | Black has the pawn back. If <Qe2:d1-e2> comes now, <Qe7:d8-e7,e7+e4> holds the knight. | <Nothing protects the knight on e4:!e4>, so White can gain time with <Nc3:b1-c3,c3!e4>.}
        Nc3 {<The e4 knight:@e4> is Black's only developed piece. Challenge it. | White <offers a knight trade:c3!e4> that helps White’s development. | After <Nxc3:e4-c3>, taking back with the <d-pawn:@d2> opens lines for <White’s bishop and queen:c1~g5,d1~d5>.}
        Nxc3 {<The knight is attacked:c3!e4>. Going back would lose time. | A trade costs Black no time, while a retreat would let White develop another piece. | The knight on c3 also <hits the queen:c3!d1>, so White has to take it at once.}
        dxc3 {<Two pawns:@b2,@d2> can take back on <c3:@c3>, and which one frees more pieces? | White takes with the d-pawn to open lines for <the bishop:c1-g5> and <the queen:d1-d5>. | <White’s c-pawns are doubled:@c2,@c3>, the price for fast development.}
        Be7 {The e-file is open, and <Black's king:@e8> is on it. | Black <shields the king:@e7,@e8> on the open e-file. | }
        Be3 {White is ahead in development. Which move keeps going and prepares <castling long:e1~c1>? | White clears <c1:@c1> to get ready for <castling long:e1~c1>. | }
        O-O {<The king:@e8> is on the open e-file. What is the safest way to get it off? | Black gets the king off <the open e-file:@e7,@e8> before a white rook arrives there. | White can <castle long:e1~c1> and push the <g and h pawns:g2-g4,h2-h4> at Black's king.}
        Qd2 {One piece still stands between White's king and <castling long:e1~c1>: <the queen:@d1>. | White clears the back row and <supports the e3 bishop:d2+e3>. | Queen and bishop now line up toward <h6:d2~h6>, a common way to attack a castled king.}
        Nd7 {<Black's queenside pieces:@b8,@c8> are still at home. | <The knight:@d7> goes here rather than to <c6:@c6>, so <the c-pawn stays free to advance:c7-c5>. | From d7 it can go to <f6:d7-f6> to <guard h7:f6+h7>, or to <c5:d7-c5> to <cover d3:c5+d3>, where White’s bishop wants to go.}
        O-O-O {White has no d-pawn, so the d-file leads straight to <the d6 pawn:@d6>. Can one move bring <the king:@e1> to safety and <a rook:@a1> to that file? | The rook lands behind the queen and <faces the d6 pawn:d1^d6> through it. | The kings are on <opposite sides:@c1,@g8>, so each side can push pawns at the other: White <with g4 and h4:g2-g4,h2-h4>, Black <with b5:b7-b5>. White is quicker.}`,
        plan: { w: 'You are ahead in development. Push <the h-pawn:h2-h4> toward Black\'s king.', b: 'Bring <the knight to f6:d7-f6>, trade pieces, and attack <the centre:@d4,@e4,@d5,@e5> <with c5:c7-c5,c5+d4>.' } },
      { name: 'Philidor', key: { w: 'it-philidor', b: 'it-philidor~b' },
        idea: { at: '2...d6',
          w: 'Black protects e5 with <the d6 pawn:d6+e5>, but that pawn shuts in <the f8 bishop:f8~c5>. White takes more space with 3.d4.',
          b: 'Black protects e5 with <a pawn:d6+e5> and builds a small, solid centre. The price is room: <the f8 bishop:f8-e7> can only reach e7.' },
        moves: `e4 e5 Nf3 d6 {<e5 is attacked:f3!e5>. Which protector would be the most solid? | Black <protects e5:d6+e5> with a pawn. Unlike <a knight on c6:b8-c6>, it cannot be attacked by <a bishop from b5:f1-b5>. | The price is that <the d6 pawn:@d6> shuts in <the f8 bishop:f8~c5>.}
        d4 {<Black only defended e5:d6+e5>. How can White use the free move to grab <the centre:@d4,@e4,@d5,@e5>? | White challenges <Black’s e5 pawn:d4!e5> while Black’s pieces are still at home. | <e5 is attacked twice:d4!e5,f3!e5> and <protected once:d6+e5>. | If White plays 3.Bc4 instead, reply 3...Be7.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:d6+e5>. How can Black avoid losing a pawn? | Black trades on <d4:@d4> rather than lose <the pawn on e5:@e5>. | }
        Nxd4 {Which piece should take back on <d4:@d4>, the queen or the knight? | The knight takes rather than the queen, which <Nc6:b8-c6,c6!d4> could chase. | }
        Nf6 {<The e4 pawn:!e4> has no protector. Which developing move uses that? | Black develops with an <attack on e4:f6!e4>. | }
        Nc3 {<e4 is attacked:f6!e4>. Which developing move protects it? | The knight <protects e4:c3+e4> and <covers d5:c3+d5> at once. | Black's f8 bishop can only go to <e7:f8-e7>.}
        Be7 {<Black's king:@e8> wants to <castle:e8~g8>. | Black clears the way to <castle:e8-g8>. | }
        Bf4 {<The d6 pawn:@d6> is the key to Black’s position. Which developing move puts pressure on it? | White puts pressure on <d6:f4!d6>, the only pawn Black has in the centre. | }
        O-O {<The centre:@d4,@e4,@d5,@e5> is half open and <the king:@e8> is still in it. | With the king on <g8:@g8>, Black can safely open the centre later. | <The rook can come to e8:f8-e8>, <looking at e4:e8^e4> through the bishop.}
        Qd2 {White wants to <castle long:e1~c1>. <The queen:@d1> is the last piece in the way. | White steps the queen off the first rank and <supports the bishop:d2+f4>. | After <castling long:e1-c1>, <the rook:a1-d1> will stand behind the queen on the d-file.}
        c6 {White's knights could jump to <b5 and d5:d4-b5,c3-d5>. | The pawn keeps White's knights out of <b5:c6+b5> and <d5:c6+d5>. | }
        O-O-O {<The king:@e1> is still in the centre and <the a1 rook:@a1> is idle. Which move fixes both? | White castles long, which puts <a rook:@d1> on the same file as <the d6 pawn:@d6>. | With the kings on <opposite sides:@c1,@g8>, both sides will push pawns: White <with g4 and h4:g2-g4,h2-h4>, Black <with b5:b7-b5>.}`,
        plan: { w: 'Support <the centre:@d4,@e4,@d5,@e5> <with f3:f2-f3,f3+e4>, then push <the g-pawn:g2-g4> and <the h-pawn:h2-h4> at Black’s king.', b: 'Push back on the other side <with b5 and b4:b7-b5-b4,b4!c3> to chase <the c3 knight:@c3>, and open the centre <with d5:d6-d5>.' } },
      { name: 'Four Knights', key: { b: 'e5-four' },
        idea: { at: '4.Bc4',
          b: 'White’s <bishop looks at f7:c4!f7>, and <the knight on c3 protects e4:c3+e4>. Black can still take on e4: after 4...Nxe4 5.Nxe4, the move 5...d5 attacks both <the bishop:d5!c4> and <the knight:d5!e4>, so Black gets the piece back.' },
        moves: `e4 e5 Nf3 Nc6 Nc3 {<The e4 pawn:@e4> needs a protector, so which piece can give it one? | White <protects e4:c3+e4> with a developing move. | The catch: the knight stands in front of the c-pawn, so White cannot prepare <d4:d2-d4> with <c3:c2~c3>.}
        Nf6 {<e4 is held only by the new knight:c3+e4>. Which developing move attacks it? | Black copies White and <attacks e4:f6!e4>. | White usually tries <Bb5:f1-b5> or <d4:d2-d4> next.}
        Bc4 {<Only the king protects f7:e8+f7>. Which piece can aim there? | White brings the bishop out to <aim at f7:c4!f7>. | But now Black has a trick: <take on e4:f6-e4>, then <d5:d7-d5> wins the piece back. | If 4.Bb5 instead, answer 4...Bb4. Against 4.d4, take with 4...exd4.}
        Nxe4 {Which capture can Black afford, knowing that <a pawn on d5:d7-d5> could fork two pieces afterwards? | Black takes on <e4:@e4> and counts on <d5:d7-d5> to get the piece back. | If 5.Nxe4, then 5...d5 <attacks the c4 bishop:d5!c4> and <the knight:d5!e4> at once.}
        Nxe4 {<The e4 knight:!e4> has no protector. What should White do? | White takes with the knight, so <the bishop keeps aiming at f7:c4!f7>. |  | ++ Against 5.Bxf7+ [b 5.Bxf7+ Kxf7 6.Nxe4 d5]: If 5.Bxf7+ instead, take with 5...Kxf7 and meet 6.Nxe4 with 6...d5, <hitting the knight:d5!e4>.}
        d5 {<The bishop and the knight:@c4,@e4> stand where one pawn could hit both, so which push forks them? | Black <forks bishop and knight:d5!c4,d5!e4> and gets a piece back. | <The queen supports the pawn:d8+d5>, so taking it only trades pieces.}
        Bxd5 {<The pawn on d5:d5!c4,d5!e4> attacks two pieces, so which piece should take it? | White gets a pawn for the bishop instead of losing it for nothing. | After 6...Qxd5, 7.Nc3 <hits the queen:c3!d5>, so Black has to spend another move. | If 6.Bd3 or 6.Bb5 instead, take the knight with 6...dxe4.}
        Qxd5 {<White’s bishop on d5:!d5> can be taken. Which piece should do it? | From <d5:@d5> the queen <attacks the e4 knight:d5!e4>. | Material is level, and only Black still has <both bishops:@c8,@f8>.}
        Nc3 {<The queen attacks the e4 knight:d5!e4>. Where can it go with a threat of its own? | White saves the knight and <hits the queen:c3!d5> at the same time. | }
        Qd6 {<The queen is attacked:c3!d5>. Where is it safe and still useful? | On <d6:@d6> the queen is safe from the knight and still <covers e5:d6+e5>. | <The c8 bishop can come to e6:c8-e6>, and after that Black can <castle long:e8~c8>.}
        O-O {<White’s king:@e1> is still in the middle. How does White tuck it away? | With the e-pawn gone, the king is safer on <g1:@g1>. |  | If 8.d3 instead, develop the same way with 8...Be6.}
        Be6 {<The c8 bishop:@c8> is still at home. Which square also clears the way to castle long? | The bishop develops and leaves <c8:@c8> free for the king. | In this open position, Black's <two bishops:@e6,@f8> are strong.}`,
        plan: { b: '<Castle long:e8-c8>, develop <the f8 bishop:f8-e7>, and use the two bishops and the open lines against <White’s king:@g1>.' } },
      { name: 'Bishop’s Opening', key: { b: 'e5-bishop' },
        idea: { at: '2.Bc4',
          b: 'White’s bishop <looks at f7:c4!f7> very early. Black <hits e4:f6!e4> with 2...Nf6, and then builds a wide centre with <c6:c7-c6> and <d5:d7-d5>.' },
        moves: `e4 e5 Bc4 {<Only the king protects f7:e8+f7>. Which piece can aim there first? | White <aims at f7:c4!f7> at once and keeps <the f-pawn free for f4:f2-f4> later. | <The queen could join in from h5:d1-h5,h5!f7>.}
        Nf6 {<e4 has no protector:!e4>. Which developing move attacks it? | Black <hits e4:f6!e4> and keeps the queen out of <h5:f6+h5>. | White has to spend a move on <e4:@e4> before going after <f7:c4!f7>.}
        d3 {<e4 is attacked:f6!e4>. Which pawn can protect it and let a bishop out? | White <protects e4:d3+e4> and opens a way for <the c1 bishop:c1-g5>. |  | If 3.Nf3 instead, 3...Nc6 gives the Two Knights. Against 3.Nc3, 3...Nc6 is good too.}
        c6 {<The bishop on c4:@c4> is White's best piece. Which quiet pawn move prepares to hit it? | Black prepares <d5:d7-d5,d5!c4>, which will attack the bishop and take the centre. | If White takes on <d5:@d5> later, <the c-pawn takes back:c6+d5> and Black keeps a pawn in the centre.}
        Nf3 {Which developing move can attack <e5:@e5>? | The knight comes out and <hits e5:f3!e5>, which <nothing protects:!e5>. |  | If 4.Bg5 instead, play 4...d5 all the same.}
        d5 {<e5 is attacked:f3!e5>. Can Black leave that and hit something bigger? | Black leaves <e5:!e5> and <attacks both the bishop and e4:d5!c4,d5!e4>. | If 5.Nxe5, then 5...dxc4 wins the bishop.}
        Bb3 {<The bishop is attacked:d5!c4>. Which retreat keeps it useful? | White steps back but <stays on the diagonal to f7:b3^f7>. | <The d5 pawn:@d5> is all that stands between the bishop and <f7:b3^f7>, so Black wants to keep it there. | If 5.exd5 instead, take back with 5...cxd5.}
        Bd6 {<e5 is attacked:f3!e5> and <no black piece protects it:!e5>. Which developing move protects it? | Black <protects e5:d6+e5>, so the centre holds. | }
        O-O {<White’s king:@e1> is still in the middle. What fixes that? | With pawns meeting in the centre, White gets the king out first. |  | If 6.exd5 instead, take back with 6...cxd5.}
        O-O {<Black's king:@e8> is still in the middle. Where is it safest? | Black castles before the centre opens. | With pawns on <d5 and e5:@d5,@e5>, Black has more space.}`,
        plan: { b: 'Keep <the two centre pawns:@d5,@e5>, then develop <the knight to d7:b8-d7> and <a rook to e8:f8-e8>.' } },
      { name: 'Centre Game', key: { b: 'e5-centre' },
        idea: { at: '3.Qxd4',
          b: 'White’s <queen has come out early:@d4>. Black <attacks it:c6!d4> with 3...Nc6, which brings out a knight while the queen has to move again.' },
        moves: `e4 e5 d4 {White can open the middle at once. Which pawn does that? | White <challenges e5:d4!e5> before Black can develop. | If Black takes, only <White’s queen can take back:d1~d4>, so it would come out early.}
        exd4 {<e5 is attacked:d4!e5>. Trade or protect? | Black takes <on d4:@d4> and draws White's queen out early. | After 3.Qxd4 Nc6, <the knight chases the queen:c6!d4>, and Black gains a move.}
        Qxd4 {<Black has a pawn on d4:!d4>. Which piece takes it back? | Only <the queen:@d4> could win the pawn back at once, even though it comes out early. | <Nc6:b8-c6,c6!d4> will chase it at once. | If 3.c3 instead, answer 3...d5. Against 3.Nf3, 3...Nc6 gives the Scotch.}
        Nc6 {<White's queen:@d4> is out early. Which developing move attacks it? | Black develops and <attacks the queen:c6!d4> in one move. | }
        Qe3 {<The queen is attacked:c6!d4>. Which square keeps an eye on <e4:@e4>? | From e3 the queen <protects e4:e3+e4>. | But the queen is now in the way of <the c1 bishop:c1~f4>.}
        Nf6 {<e4 is protected only by the queen:e3+e4>. Which developing move attacks it? | Black develops and <attacks e4:f6!e4>. | Black is ahead in development, because White’s queen has moved twice.}
        Nc3 {<e4 is attacked:f6!e4>. Which developing move protects it? | White develops and <protects e4:c3+e4>. | White would now like to <castle long:e1~c1>. | If 5.e5 instead, jump with 5...Ng4, which <attacks the queen and the pawn:g4!e3,g4!e5>.}
        Bb4 {<The c3 knight protects e4:c3+e4>. How can Black take that job away? | Black <pins the knight to the king:b4^e1>. | Pinned, <the c3 knight:@c3,b4^e1> cannot recapture, so <only the queen still protects e4:e3+e4>.}
        Bd2 {<The c3 knight:@c3> is <pinned:b4^e1>. Which move breaks the pin and helps White castle long? | White breaks the pin with <the bishop:@d2>, which also clears the way to <castle long:e1-c1>. | }
        O-O {<Black’s king:@e8> is still in the middle. Which move tucks it away and frees a rook for the centre? | Black castles, so that <a rook can come to e8:f8-e8>. | <On e8:f8-e8> the rook would <look at e4:e8!e4> and at <White’s queen behind it:e8^e3>.}
        O-O-O {<White's king:@e1> has to leave the middle. Which side is open? | White castles long, which also puts <a rook:@d1> on the d-file. | <The kings:@c1,@g8> are on opposite sides, so White will push <g4 and h4:g2-g4,h2-h4> at Black's king.}
        Re8 {<The e4 pawn:@e4> and <White's queen:@e3> stand on the same file. Which piece belongs there? | Black's rook faces <White’s queen:e8^e3>, which stands behind <the e4 pawn:@e4>. | <Rook:e8!e4> and <knight:f6!e4> both attack that pawn.}`,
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
          b: 'Black <hits e4:d5!e4> at once. After 3.exd5 Qxd5 the queen is safe in the middle, because <White’s c3 pawn:@c3> stands where <the knight would go:b1~c3> to chase it.' },
        moves: `e4 c5 {White wants pawns on <e4 and d4:@e4,d2-d4>. Make the second one difficult, without copying. | Black <covers d4:c5+d4> without copying White. | If 2.d4, 2...cxd4 swaps a side pawn for a centre pawn. This is the most popular answer to 1.e4.}
        c3 {White still wants <d4:@d4>. Which pawn move gets a pawn ready to take back there? | White prepares d4, with <a pawn to take back:c3+d4>. | But <the b1 knight:b1~c3> cannot use <c3:@c3> any more. | White’s usual move is 2.Nf3. ++ Answering 2.Nf3 [b 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6]: After 2.Nf3, a good reply is 2...Nc6, and after 3.d4 cxd4 4.Nxd4, play 4...g6.}
        d5 {A queen in <the centre:@d4,@e4,@d5,@e5> is usually chased by <a knight from c3:b1~c3>, but a pawn stands there. How can Black use that? | Black <hits e4:d5!e4> at once, while White’s own pawn keeps a knight off <c3:@c3>. | }
        exd5 {<e4 is attacked:d5!e4>. What is the best way to deal with it? | White swaps <the e4 pawn for Black’s d5 pawn:@e4,@d5>, and is a pawn ahead for a moment. | }
        Qxd5 {Which piece should take back <on d5:@d5>? | The queen wins the pawn back, and <no knight can reach c3:b1~c3> to chase it away. | }
        d4 {White still wants a full <centre:@d4,@e4,@d5,@e5>. Which pawn move claims it? | White builds <the centre:@d4,@e4,@d5,@e5> with <the c3 pawn behind it:c3+d4>. | }
        Nf6 {Black needs to develop and <castle:e8~g8>. | Black develops and <supports the queen:f6+d5>. | }
        Nf3 {<d4 is under pressure:c5!d4,d5!d4>. Which developing move supports it? | White develops and <adds a protector to d4:f3+d4>. | }
        e6 {<The f8 bishop:@f8> has no way out. Which pawn move frees it? | Black <opens the f8 bishop’s way:f8-d6>. | }
        Bd3 {<The f1 bishop:@f1> has to move before White can <castle:e1~g1>. Which diagonal is best? | White aims the bishop at <h7:d3!h7>, next to <where Black's king will castle:e8~g8>. | }
        Nc6 {<d4 is attacked twice:c5!d4,d5!d4>. Which developing move adds a third attacker? | <The knight joins the pawn and the queen against d4:c6!d4,c5!d4,d5!d4>. | d4 now has <three attackers:c6!d4,c5!d4,d5!d4> and only <two protectors:f3+d4,c3+d4>, because <the d3 bishop:@d3> is in the way of <the queen:d1~d4>.}
        O-O {<The centre:@d4,@e4,@d5,@e5> is about to open. First, <the king:@e1>. | White gets the king safe before the centre opens. | }
        cxd4 {Black wants something to work against. Which trade creates it? | Black trades the c-pawn to leave White with a lone pawn on <d4:@d4>. | Such a pawn is called isolated: it gives space and open lines now, but can become a weakness later.}
        cxd4 {<Black has a pawn on d4:!d4>. How can White take it and keep a pawn <in the centre:@d4,@e4,@d5,@e5>? | Taking with the pawn rather than a piece keeps <a pawn on d4:@d4> in the centre. | <c3 is free for the knight:b1-c3>. <Taking on d4 with the knight:c6-d4> would cost Black the queen. ++ Why 8...Nxd4 fails [w 8...Nxd4 9.Nxd4 Qxd4 10.Bb5+]: After 8...Nxd4 9.Nxd4 Qxd4, 10.Bb5+ <wins the queen with check:b5!e8,d1!d4>.}
        Be7 {<d4:!d4> looks free, but taking it loses the queen to <a check:d3-b5>. How should Black carry on developing? | Black develops rather than grab <d4:@d4>, which <a check from b5:d3-b5> would punish. | }
        Nc3 {<The queen on d5:@d5> is still in the centre. Which developing move can make use of that? | White develops the knight and <attacks the queen:c3!d5>. | }`,
        plan: { w: '<The d4 pawn:@d4> stands alone, so stay active: put <a rook on e1:f1-e1> and <a knight on e5:f3-e5>.', b: 'Move <the queen to d6:d5-d6> and <castle:e8-g8>. Put <a knight on d5:f6~d5> in front of the isolated pawn, then <attack it:c6!d4>.' } },
      { name: 'Alapin with 2...Nf6', key: { w: 'sic-nf6', b: 'sic-nf6~b' },
        idea: { at: '2...Nf6',
          w: 'Black’s knight <attacks e4:f6!e4>. White pushes the pawn past it with 3.e5, which gains space and <chases the knight:e5!f6>: 3...Nd5 4.d4.',
          b: 'Black <attacks e4:f6!e4>, and White’s knight cannot protect it, as <a White pawn stands on c3:@c3>. If White pushes 3.e5, <the knight goes to d5:f6-d5>, a safe square.' },
        moves: `e4 c5 c3 Nf6 {White’s c3 pawn keeps <the b1 knight:b1~c3> from coming to defend <e4:@e4>. Which developing move uses that? | Black <attacks e4:f6!e4> at once, as White cannot protect it with <a knight on c3:b1~c3>. | }
        e5 {<e4 is attacked:f6!e4>. Is there something better than protecting it passively? | The pawn steps forward and <hits the knight:e5!f6>, so White gains time. | }
        Nd5 {<The knight is attacked:e5!f6>. Where should it go? | On <d5:@d5> the knight stays in the centre, and <White’s knight cannot reach c3:b1~c3> to challenge it. | <If White chases it with c4:c3-c4>, the pawn leaves c3 and no longer <supports d4:c3+d4>.}
        d4 {<The e5 pawn:@e5> has no partner yet. Which move completes the centre? | <The pawns on d4 and e5:@d4,@e5> give White more room, and Black has to break them down. | }
        cxd4 {White’s <centre:@d4,@e5> looks big. Which pawn trade starts to break it down? | Black takes on <d4:@d4> to break up White’s centre. | White need not take back at once: if 5...dxc3, White wins a free knight with 6.Qxd5.}
        Nf3 {<The d4 pawn:!d4> can be taken later. Which useful move can White make first? | White develops while <hitting d4:f3!d4>, and the pawn can be collected later. | <d4 is attacked three times:c3!d4,f3!d4,d1!d4>, and 5...dxc3 still loses the knight to 6.Qxd5.}
        Nc6 {<e5:@e5> is the front pawn of White’s centre. Which developing move hits it? | Black develops and <attacks e5:c6!e5>. | }
        cxd4 {Time to collect <d4:!d4>. | White collects the pawn and now has <a broad centre:@d4,@e5>. | <d4 protects e5:d4+e5>, and the b1 knight can use <c3:b1-c3> again.}
        d6 {A big centre needs <constant support:d4+e5>. Which pawn move hits <its front pawn:@e5>? | Black <attacks e5 a second time:d6!e5,c6!e5>. | <e5 still has two protectors:d4+e5,f3+e5>.}
        Bc4 {Which developing move also gives Black something to answer? | White develops and <attacks the d5 knight:c4!d5>. | The bishop also <looks at f7:c4^f7> through the knight, so Black has to move that knight with care.}
        Nb6 {<The knight is attacked:c4!d5>. Where can it move and hit back? | Black moves the knight away and at the same time <attacks the bishop:b6!c4>. | White now has two problems, the bishop and <the e5 pawn:d6!e5,c6!e5>.}
        Bb5 {<The bishop is attacked:b6!c4>, and <e5 is attacked twice:d6!e5,c6!e5>. Solve both at once. | White saves the bishop and <pins the knight on c6:b5^e8,@c6> to the king, so it cannot <take on e5:c6-e5>. | }
        dxe5 {<The knight is pinned:b5^e8>. What else can still deal with <the e5 pawn:@e5>? | Black takes on <e5:@e5> with the pawn, which is not pinned. | The queen's line is open now, and she <attacks d4:d8!d4>.}
        Nxe5 {Which piece should take back on <e5:@e5>, so that it adds pressure? | The knight takes instead of the pawn, so that it <joins the bishop against c6:e5!c6,b5!c6>. | With <two attackers on the pinned knight:e5!c6,b5!c6,b5^e8>, White threatens to win material. ++ The threat of 10.Nxc6 [w 9...h6 10.Nxc6 bxc6 11.Bxc6+]: White threatens 10.Nxc6 bxc6 11.Bxc6+, <hitting the king and the a8 rook:c6!e8,c6!a8>.}`,
        plan: { w: '<Castle:e1-g1> and keep pressing on <c6:e5!c6,b5!c6>. White\'s pieces are more active.', b: 'Break the pin <with Bd7:c8-d7>, trade pieces, and then go after <the isolated d4 pawn:d8!d4>.' } },
      { name: 'Alapin with 2...Nc6', key: { w: 'sic-nc6' },
        idea: { at: '2...Nc6',
          w: 'Black’s knight <watches d4:c6+d4>. White plays 3.d4 all the same: after 3...cxd4 4.cxd4, White has <two pawns side by side:@d4,@e4> in the centre.' },
        moves: `e4 c5 c3 Nc6 {White wants a pawn on <d4:@d4> next. Which developing piece can guard that square? | Black develops a knight that also <guards d4:c6+d4>. | So if White pushes <d4:d2-d4>, it will be traded off.}
        d4 {Black has two guards on <the key square:c5+d4,c6+d4>. Should White wait or go ahead? | White takes the centre anyway, with <the c3 pawn:c3+d4> ready to take back. | }
        cxd4 {<White has a pawn on d4:!d4>. Which trade suits Black? | Black trades a side pawn for <one of White’s centre pawns:@d4,@e4>. | }
        cxd4 {<Black has a pawn on d4:!d4>. How does White take it and keep the centre? | Taking with the pawn keeps <two pawns side by side:@d4,@e4> in the centre. | The b1 knight can use <c3:b1-c3> again.}
        d5 {White has <two centre pawns:@d4,@e4>. How can Black hit them before White settles? | Black <strikes at e4:d5!e4> before White can build on the centre. |  | Against 4...e6, 4...d6 or 4...g6 instead, play 5.Nc3.}
        exd5 {<e4 is attacked:d5!e4>. Trade it or push past? | White trades the pawn, which makes Black use the queen to get it back. | <The queen will take on d5:d8-d5>, so White will gain time on her later.}
        Qxd5 {<White's pawn on d5:!d5> is extra. Which piece takes it back? | From <d5:@d5> the queen <joins the knight against d4:d5!d4,c6!d4>. | }
        Nf3 {Chasing the queen with <a knight on c3:b1-c3> at once would drop <the d4 pawn:!d4>. Which move protects it? | White <protects d4:f3+d4> first, and can <hit the queen with Nc3:b1-c3,c3!d5> later. | }
        Bg4 {<The f3 knight protects d4:f3+d4>. How can Black make it less useful? | Black <pins the f3 knight:g4^d1>, <one of the guards of d4:f3+d4>. |  | If 6...Nf6 or 6...e5 instead, play 7.Nc3 and <hit the queen:c3!d5>.}
        Be2 {<The knight is pinned:g4^d1>. Which quiet developing move takes care of that? | White puts <the bishop:@e2> between <the knight:@f3> and <the queen:@d1>. | }
        e6 {<The f8 bishop:@f8> is shut in. Which pawn move lets it out? | Black opens a way for <the f8 bishop:f8-c5>. |  | ++ Why 7...Bxf3 fails [w 7...Bxf3 8.Bxf3 Qxd4 9.Bxc6+ bxc6 10.Qxd4]: If 7...Bxf3 8.Bxf3 Qxd4, then 9.Bxc6+ bxc6 10.Qxd4 wins the queen.}
        O-O {<The king:@e1> is still in the middle. Get it safe first. | White gets the king safe before the centre opens. | }
        Nf6 {<The g8 knight:@g8> should come out. Where does it help the queen? | Black develops and <gives the queen another protector:f6+d5>. | }
        Nc3 {<d4 is safe now:f3+d4,d1+d4>. Which developing move attacks something? | White brings out the last knight and <attacks the queen:c3!d5>. | }`,
        plan: { w: '<The d4 pawn:@d4> stands alone, so stay active: <a bishop on e3:c1-e3>, <a knight on e5:f3-e5> and <a rook on e1:f1-e1>.' } },
      { name: 'Alapin with 2...d6', key: { w: 'sic-d6' },
        idea: { at: '2...d6',
          w: 'Black plays quietly, so White builds a full centre with 3.d4. If 3...cxd4, then 4.cxd4 keeps <two pawns side by side:@d4,@e4>.' },
        moves: `e4 c5 c3 d6 {White wants <d4:@d4> next. How can Black get ready to fight back in the centre? | Black <controls e5:d6+e5> and opens <a way out for the c8 bishop:c8-g4>. | <A knight on f6:g8-f6> can come out without fear of <e5:e4-e5>.}
        d4 {Black played quietly. What was <the c3 pawn:@c3> preparing? | White takes the centre, with <the c3 pawn:c3+d4> ready to take back. | }
        cxd4 {<White's two centre pawns:@d4,@e4> look strong. Which capture takes one away? | Black trades the c-pawn for White’s d-pawn, which opens <the c-file:@c4,@c5,@c6>. | }
        cxd4 {<Black has a pawn on d4:!d4>. Which piece takes it back? | Taking with the pawn keeps <two pawns side by side:@d4,@e4>. | The b1 knight can use <c3:b1-c3> again.}
        Nf6 {White's centre looks strong. Which developing move attacks part of it? | Black develops and <attacks e4:f6!e4> at once. |  | If 4...Nc6, 4...e6 or 4...g6 instead, play 5.Nc3 as well.}
        Nc3 {<e4 is attacked:f6!e4> and has no protector. Which developing move protects it? | White <protects e4:c3+e4> with a developing move. | }
        g6 {<The f8 bishop:@f8> needs a way out. Which diagonal puts pressure on White's centre? | Black makes <room on g7:f8-g7> for the bishop. |  | If 5...a6, 5...e6 or 5...Nc6 instead, develop the same way with 6.Nf3.}
        Nf3 {<The black bishop:f8-g7> is heading for g7, where it will <aim at d4:g7^d4>. Which developing move adds a protector? | White <protects d4:f3+d4> before the bishop arrives. | }
        Bg7 {<The g-pawn:@g6> has made room. Which piece goes there? | From g7 the bishop <aims at d4:g7^d4> through <Black’s own knight:@f6>. | }
        Be2 {<The king:@e1> wants to get out of the middle. Which bishop move clears the way without blocking anything? | White brings the bishop to <a quiet square:@e2>, so that the king can leave the middle. | }
        O-O {<Black's king:@e8> is still in the middle. Where is it safest? | Black castles, putting the king behind <the g7 bishop:@g7>. | Black can next hit <the d4 pawn:@d4> with <Nc6:b8-c6,c6!d4> or <e5:e7-e5,e5!d4>.}
        O-O {<White's king:@e1> should leave the middle too. | White gets the king safe before the centre opens. | <Be3:c1-e3> and <h3:h2-h3> come next.}`,
        plan: { w: 'Support the centre with <Be3:c1-e3,e3+d4>, stop <a bishop coming to g4:c8-g4> with <h3:h2-h3>, then bring <the queen to d2:d1-d2>.' } },
      { name: 'Alapin with 2...e6', key: { w: 'sic-e6' },
        idea: { at: '2...e6',
          w: 'Black gets ready to play <d5:d7-d5>. White builds the centre with 3.d4. After 3...cxd4 4.cxd4, Black plays 4...d5, and White pushes past with 5.e5 to gain space.' },
        moves: `e4 c5 c3 e6 {White wants <d4:@d4> next. How can Black get a pawn ready to fight back? | Black gets ready to <strike with d5:d7-d5> and to <take back with the e-pawn:e6+d5>. | <The c8 bishop is shut in:c8~f5> behind this pawn, which is the price, as in the French.}
        d4 {<Black is getting ready for d5:d7-d5>. What was <the c3 pawn:@c3> preparing? | White takes the centre first, with <the c3 pawn:c3+d4> ready to take back. | }
        cxd4 {<White's d4 pawn:!d4> can be traded. Why would Black do that? | Black trades the c-pawn for White’s d-pawn, which leaves <the c-file:@c4,@c5,@c6> open for Black. |  | If 3...d5 instead, push 4.e5: this is the French Advance.}
        cxd4 {<Black has a pawn on d4:!d4>. Which capture keeps two pawns in the centre? | Taking with the pawn keeps <two pawns side by side:@d4,@e4>. | The b1 knight can use <c3:b1-c3> again.}
        d5 {White’s centre is big. How can Black attack it, now that <a pawn on e6 can help:e6+d5>? | Black <hits e4:d5!e4> at once, with <the e6 pawn behind:e6+d5>. | <If White takes on d5:e4-d5>, <the e-pawn takes back:e6+d5>, which also frees <the c8 bishop:c8~f5>.}
        e5 {<e4 is attacked:d5!e4>. Trade it or push past? | White pushes past instead of trading, and keeps more space. | The pawn <keeps Black's knight off f6:e5+f6>, and <d4 holds it:d4+e5>.}
        Nc6 {<White's d4 pawn:@d4> is the base of the pawn chain. Which piece can attack it? | Black develops and <hits the base of White’s chain:c6!d4>. |  | If 5...Bb4+ instead, block with 6.Nc3.}
        Nc3 {<d4 is attacked:c6!d4>, and <the b1 knight:@b1> is still at home. Where should it go? | White develops the knight, where it <attacks d5:c3!d5>. | }
        Bb4 {<White’s knight on c3 attacks d5:c3!d5>. How can Black stop it from moving? | Black <pins the knight:b4^e1>, so it cannot <take on d5:c3-d5>. |  | If 6...Nge7 or 6...Qb6 instead, develop with 7.Nf3.}
        Nf3 {<The c3 knight:@c3> is <pinned:b4^e1>, and <d4 is attacked:c6!d4>. Which developing move helps? | White develops and <protects d4 and e5:f3+d4,f3+e5>. | }
        Nge7 {<The g8 knight:@g8> cannot use <f6:e5+f6>. Which road leads it toward <d4:@d4>? | The knight goes through e7, so that it can <jump to f5:e7-f5> later. | <On f5 it would attack d4:e7-f5,f5!d4> together with <the c6 knight:c6!d4>.}
        Bd3 {<The f1 bishop:@f1> is still at home. Which square stops a black knight from landing on <f5:@f5>? | White's bishop <covers f5:d3+f5>, so <the e7 knight:e7-f5> cannot safely jump there, and it <aims at h7:d3!h7>. | }
        Bd7 {<The c8 bishop:@c8> is still at home. Which move gets it out and clears a square for a rook? | Black develops the bishop and <clears c8:@c8> for a rook. | }
        O-O {<The king:@e1> should leave the middle, which also takes care of <the pin:b4^e1>. | White's king steps out of <the line of the pin:b4~e1>. | }`,
        plan: { w: 'Ask <the b4 bishop:@b4> to decide with <a3:a2-a3>, protect <d4:@d4> with <Be3:c1-e3,e3+d4>, and use the space to attack <Black’s kingside:@g7,@h7>.' } },
    ],
  },
  {
    name: 'French, Scandinavian and Pirc', first: '1.e4 with 1...e6, 1...d5 or 1...d6',
    white: 'White takes the centre that Black offers, and then has to prove it can be held.',
    black: 'Black lets White have the centre for a moment, then attacks it with pawns and pieces.',
    lines: [
      { name: 'French, Advance', key: { w: 'french', b: 'french~b' },
        idea: { at: '3.e5',
          w: '<The pawn on e5:e5+f6> keeps a Black knight off f6 and gives White more room on the kingside. Black will <hit d4:c5!d4> with 3...c5, so White supports it with <c3:c2-c3,c3+d4>.',
          b: 'White’s pawn on e5 <takes f6 away:e5+f6> from Black’s knight. With 3...c5 Black <hits d4:c5!d4>, the pawn that <protects e5:d4+e5>, and later adds <the queen:d8~b6> and <the knight:b8-c6>.' },
        moves: `e4 e6 {Which pawn move gets ready for <d5:@d5>, so that Black can hit <e4:@e4> and still keep a pawn there? | Black gets ready to hit <e4:@e4> with <d5:d7-d5,d5!e4> and to take back with <the e6 pawn:e6+d5>. | The price is that <the c8 bishop is shut in:c8~f5>. It is the usual problem piece of the French.}
        d4 {<Black left the centre:@d4,@e4,@d5,@e5> open. How can White use that? | With no black pawn in the centre yet, White builds <a pair of pawns side by side:@d4,@e4>. | }
        d5 {How can Black hit <White’s two centre pawns:@d4,@e4> at once? | Black <hits e4:d5!e4> before White can build any further. | }
        e5 {<e4 is attacked:d5!e4>. Trade, protect, or push past? | White gains space instead of trading. | <The e5 pawn keeps Black's knight off f6:e5+f6>. | Against 3.Nc3, play 3...Nf6. Against 3.exd5, play 3...exd5. Your next move also answers 3.Nd2.}
        c5 {White's pawns form a chain: <d4 holds e5:d4+e5>. Where do you attack a chain? | Black attacks the base of White's pawn chain, <d4:c5!d4>. | If <the d4 pawn:@d4> falls, <e5:@e5> loses <its support:d4+e5>.}
        c3 {<d4, the base, is attacked:c5!d4>. Which pawn supports it? | White <supports d4:c3+d4> with a pawn, the cheapest protector. | }
        Nc6 {<d4:@d4> is the weak point. Which developing move adds pressure on it? | Black adds a <second attacker on d4:c6!d4,c5!d4>. | Black’s whole plan <aims at d4:c6!d4,c5!d4>, so White has to keep <protecting it:c3+d4>.}
        Nf3 {<d4 is attacked twice:c6!d4,c5!d4>. Which developing move adds a protector? | White develops and gives <d4 a third protector:f3+d4,c3+d4,d1+d4>. | }
        Qb6 {Can <the queen:@d8> help against <d4:@d4> and find a second target? | <The queen presses d4 from behind:b6^d4> <the c5 pawn:c5!d4>, and also <attacks b2:b6!b2>. | <The c1 bishop:c1+b2> is tied to defending b2.}
        a3 {<The queen presses on b2:b6!b2>. White wants to push back <with b4:b2-b4>. | White prepares <b4:a3+b4,b2-b4>, which takes the pawn out of <the queen's aim:b6!b2> and gains space. | }
        Nh6 {<The knight:@g8> cannot use <f6:e5+f6>. Find another road to <d4:@d4>. | From h6 the knight can <jump to f5:h6-f5>, where it will <hit d4:f5!d4>. | If 7.Bxh6, <the bishop stops guarding b2:c1+b2>, and 7...Qxb2 takes that pawn.}
        b4 {White is ready to gain space on the queenside. How? | White gains space and <attacks c5:b4!c5>. | }
        cxd4 {<c5 is attacked:b4!c5>. What should Black do with it? | Black trades its c-pawn on <d4:@d4> before <the b4 pawn:@b4> can take it. | If White takes back with <c3:c3-d4>, the c-file opens.}
        cxd4 {Which capture keeps <White’s pawn chain:@d4,@e5>? | <The pawn on d4:d4+e5> keeps the chain going. | }
        Nf5 {<The h6 knight:@h6> is out of play. Where should it go? | Black brings the knight from <h6:@h6> to a strong square that <attacks d4:f5!d4>. | <Three attackers:f5!d4,c6!d4,b6!d4> press on d4. <The f5 knight:@f5> is Black’s best piece.}
        Bb2 {<Three attackers:f5!d4,c6!d4,b6!d4> against <two protectors:f3+d4,d1+d4>. Which developing move adds one? | White adds a <third protector to d4:b2+d4,f3+d4,d1+d4>. | Three against three, so <d4:@d4> is safe for now.}`,
        plan: { w: '<d4 holds:b2+d4,f3+d4,d1+d4>. Chase <the f5 knight:@f5> <with g4:g2-g4,g4!f5>, then develop <with Nc3:b1-c3>.', b: 'Bring out the locked-in bishop <with Bd7:c8-d7>, bring <a rook to c8:a8~c8>, and keep the pressure on <d4:f5!d4,c6!d4,b6!d4>.' } },
      { name: 'Scandinavian', key: { w: 'scandi', b: 'scandi~b' },
        idea: { at: '2...Qxd5',
          w: 'Black’s <queen has come out early:@d5>. White <hits it:c3!d5> with 3.Nc3, bringing out a knight and gaining time.',
          b: 'Black’s queen took the pawn back <on d5:@d5>. When 3.Nc3 <attacks it:c3!d5>, <it moves to a5:d5-a5>, where it is safe.' },
        moves: `e4 d5 {How can Black attack <e4:@e4> on the very first move? | Black <challenges e4:d5!e4> before White can bring up a second pawn. | The catch: if White trades, only <Black’s queen can take back on d5:d8~d5>, so she comes out early.}
        exd5 {<e4 is attacked:d5!e4>. What should White do? | White takes on <d5:@d5>: after 2...Qxd5, 3.Nc3 <hits the queen:c3!d5> and gains time. |  | If White pushes 2.e5 instead, bring the bishop out with 2...Bf5.}
        Qxd5 {Which piece can take back <on d5:@d5>? | Only the queen can take back at once, even though <Nc3:b1-c3,c3!d5> will chase her. |  | ++ Against 2...Nf6 [w 2...Nf6 3.d4 Nxd5 4.c4]: If Black plays 2...Nf6 instead, take space with 3.d4 and meet 3...Nxd5 with 4.c4, <chasing the knight:c4!d5>.}
        Nc3 {<The black queen:@d5> is exposed. Which developing move hits her? | White develops a knight and <attacks the queen:c3!d5> in the same move. | }
        Qa5 {<The queen is attacked:c3!d5>. Where is she safe and still useful? | Black moves the queen to <a5:@a5>, where White’s pieces cannot easily hit her. | She <aims at the c3 knight:a5!c3>, which becomes pinned once <White’s d-pawn:d2-d4> moves. | If Black plays 3...Qd6 or 3...Qd8 instead, White follows the same plan.}
        d4 {White is a move ahead. How can White use it to take <the centre:@d4,@e4,@d5,@e5>? | White uses the free move to take <the centre:@d4>. | The catch: <the c3 knight:@c3> is now <pinned to the king:a5^e1>.}
        Nf6 {Black has to catch up in development. | The knight comes out and <covers d5 and e4:f6+d5,f6+e4>. | Next, <c6:c7-c6> frees <c7 for the queen:a5~c7>.}
        Nf3 {Which developing move brings White closer to <castling:e1~g1>? | White brings out the kingside knight, a step toward <castling:e1~g1>. | }
        c6 {<The queen on a5:@a5> may need a way home, since 6.Bd2 would set up <a hidden attack on her:d2^a5>. Which pawn move makes room? | Black makes <a way back to c7:a5-c7> for the queen, as 6.Bd2 would <line up a hidden attack on her:d2^a5>. | It also stops <Bb5:f1-b5,c6+b5>.}
        Bc4 {Which diagonal is most useful for <the f1 bishop:@f1>? | White develops the bishop to <aim at f7:c4!f7>. | }
        Bf5 {Black wants to play <e6:@e6>, but that would lock in <the c8 bishop:@c8>. What has to come first? | Black brings the bishop out before <e6:e7-e6> would shut it in. | }
        Bd2 {<The c3 knight:@c3> is <pinned:a5^e1>. Which developing move breaks the pin? | White puts <the bishop:@d2> between queen and king, which <breaks the pin:a5~e1>. | If <the knight moves:c3-d5>, as in 8.Nd5, <the bishop behind it attacks the queen:d2^a5>.}
        e6 {<White’s bishop aims at f7:c4!f7>, and <the f8 bishop:@f8> is still at home. Which pawn move answers both? | Black <blocks White’s bishop:c4~f7> and lets <the f8 bishop:f8-b4> out. | <The bishop can come to b4:f8-b4> and <hit the c3 knight:b4!c3>.}
        Qe2 {White wants to <castle long:e1~c1>, and needs <d1:@d1> cleared. | White gets ready to <castle long:e1-c1> and <lines the queen up with the king:e2^e8>. | Now White threatens <to push d5:d4-d5>. ++ The threat of 9.d5 [w 8...h6 9.d5 cxd5 10.Nxd5]: After 9.d5 cxd5 10.Nxd5, <the queen is attacked:d2!a5> and <the e6 pawn:@e6> is <pinned:e2^e8>.}`,
        plan: { w: '<Castle long:e1-c1>, then open the centre <with d5:d4-d5> while Black\'s king is still in it.', b: 'Develop <with Bb4:f8-b4> and <Nbd7:b8-d7>, bring <the queen home to c7:a5-c7>, and <castle:e8~g8>.' } },
      { name: 'Pirc, with opposite castling', key: { w: 'pirc', b: 'pirc~b' },
        idea: { at: '3...g6',
          w: 'Black lets White have <two pawns in the centre:@d4,@e4>. White plans 4.Be3 and 5.Qd2, castles long, and attacks with <the h-pawn:h2-h4-h5>.',
          b: 'Black lets White have <d4 and e4:@d4,@e4>. <The bishop goes to g7:f8-g7>, behind the knight, and <presses on d4:g7^d4> from there. Black hits back later with <c6:c7-c6> and <b5:b7-b5>.' },
        moves: `e4 d6 {Black plans to let White build <a big centre:@d4,@e4,@d5,@e5> and break it down later. Which first move fits that plan? | Black lets White have <d4 and e4:@d4,@e4>, planning to break them down later. | }
        d4 {Black leaves <the centre:@d4,@e4,@d5,@e5> to White. How does White take it? | White accepts the offer and builds <two pawns side by side:@d4,@e4>. | }
        Nf6 {<e4:!e4> has no protector. Which developing move hits it? | Black develops with an <attack on e4:f6!e4>. | }
        Nc3 {<e4 is attacked:f6!e4>. Which developing move protects it? | White <protects e4:c3+e4> and develops. | The price: the knight <blocks White's c-pawn:c2~c3>.}
        g6 {Where should <the f8 bishop:@f8> go to attack White's <centre:@d4,@e4,@d5,@e5>? | Black makes <room on g7:f8-g7> for the bishop. |  | If Black plays 3...e5 instead, develop with 4.Nf3.}
        Be3 {Black’s bishop is <coming to g7:f8-g7>, where it will <look at d4:g7^d4>. Which developing move supports <d4:@d4>? | White <supports d4:e3+d4> with the bishop. | <The queen can join it on d2:d1-d2>. This set-up is called the <150 Attack:d1-d2,e1~c1>. | White may also choose 4.f4 or 4.Nf3. Your plan stays the same.}
        Bg7 {Which move puts <the bishop:@f8> on its long diagonal? | The bishop takes the long diagonal from <g7:@g7>. | When <Black's own knight:@f6> moves, the bishop will <attack d4:g7^d4>.}
        Qd2 {<Black's king:@e8> will hide behind <the g7 bishop:@g7>. How can White remove it? | White puts the queen behind the bishop, both aimed at <h6:d2~h6,e3-h6>. | White can later play <Bh6:e3-h6> to trade off <the g7 bishop:@g7>, Black’s best defender.}
        O-O {<Black’s king:@e8> is still in the centre. Which move finishes its shelter? | Black castles behind <the g7 bishop:@g7>, which <guards h6:g7+h6>. | White’s <g and h pawns:g2-g4,h2-h4> will now come for it.}
        O-O-O {<Black’s king:@g8> is on the kingside. If White’s king goes the other way, <the g and h pawns can advance:g2-g4,h2-h4> toward it. Which move does that? | White castles long, so that <the kingside pawns can charge:g2-g4,h2-h4> without opening up White’s own king. | <The kings stand on opposite sides:@c1,@g8>, so whoever gets there first usually wins.}
        c6 {Black wants to push <pawns:@a7,@b7,@c7> toward <White’s king:@c1>. Which quiet move prepares it? | Black gets ready to push pawns at White's king by <supporting b5:c6+b5>. | }
        f3 {Black plans <b5 and b4:b7-b5-b4,b4!c3> to chase <the c3 knight:@c3>, which <protects e4:c3+e4>. How can White make <e4:@e4> safe anyway? | White gives <e4 a second protector:f3+e4>. | The pawn also stops <Ng4:f6-g4>, which would lose the knight to <fxg4:f3+g4>.}
        b5 {<White’s king:@c1> is on the queenside. How does Black start the attack? | The b-pawn sets off toward <White’s king:@c1>, gaining space on that side. | Now Black threatens <8...b4:b5-b4>, which would <attack the c3 knight:b4!c3>.}
        h4 {Now White starts too. Which file leads to <Black's king:@g8>? | <The h-pawn sets off:h4-h5> toward <Black’s king:@g8>. | After <h5:h4-h5,h5!g6>, the h-file can open for <the rook:@h1>.}`,
        plan: { w: 'Trade off the defending bishop <with Bh6:e3-h6>, then open the h-file <with h5:h4-h5>.', b: 'Chase the knight <with b4:b5-b4,b4!c3> and bring <the queen to a5:d8-a5> to attack White’s king. Usually whoever is faster wins.' } },
    ],
  },
  {
    name: 'Caro-Kann', first: '1.e4 c6 2.d4 d5',
    white: 'White has a little more space and gets to choose: keep it closed with e5, or open it up and develop fast.',
    black: 'Black attacks e4 with pawn support, and gets the c8 bishop out before closing it in with e6. The position is very solid.',
    lines: [
      { name: 'Classical', key: { w: 'ck-class~w', b: 'ck-class' },
        idea: { at: '4...Bf5',
          w: 'White has a knight in the centre, and <Black’s bishop attacks it:f5!e4>. White moves it with 5.Ng3, which <attacks the bishop:g3!f5> in turn.',
          b: 'Black has brought <the bishop:@f5> out before <e6:e7-e6> would shut it in. <The bishop attacks the knight on e4:f5!e4>.' },
        moves: `e4 c6 {Which quiet move gets ready for <d5:@d5> without locking in <the c8 bishop:@c8>? | Black prepares <d5:d7-d5> with <a pawn to back it up:c6+d5>. | Once <d5:d7-d5> is played, <the c8 bishop can still get out:c8~f5>. After <e6:e7-e6>, it would be shut in.}
        d4 {How can White use the time to take <the centre:@d4,@e4,@d5,@e5>? | White builds <two pawns side by side:@d4,@e4> before Black can challenge them. |  | If White plays 2.c4 or 2.Nf3 instead, the plan against both is the same: strike with <d5:d7-d5>.}
        d5 {Which move challenges <White’s centre:@d4,@e4>, as planned? | Black challenges <the centre:@d4,@e4,@d5,@e5> with <the c6 pawn behind:c6+d5>. | }
        Nc3 {<e4 is attacked:d5!e4>. Which developing move protects it? | White <protects e4:c3+e4> without trading yet. | }
        dxe4 {<Black’s bishop:@c8> wants <f5:@f5>, but <the e4 pawn covers it:e4+f5>. How can Black solve that? | Black takes on <e4:@e4>, so <the bishop can use f5:c8-f5>. | }
        Nxe4 {Which piece should take back on <e4:@e4>? | <The knight:@e4> takes, and White is ahead in development. | But <Bf5:c8-f5,f5!e4> can hit it there.}
        Bf5 {Which move brings <the bishop:@c8> out and attacks something at the same time? | Black gets the bishop out before <e6:e7-e6> closes it in, and <hits the knight:f5!e4>. | This is the main idea of the Caro-Kann. | Black often plays 4...Nd7 or 4...Nf6 instead. Answer 4...Nd7 with 5.Nf3, and 4...Nf6 with 5.Nxf6+.}
        Ng3 {<The knight is attacked:f5!e4>. Where can it go with gain of time? | From <g3:@g3> the knight <hits the bishop:g3!f5>, so Black has to spend a move too. | }
        Bg6 {<The bishop is attacked:g3!f5>. Where should it go to stay useful? | From <g6:@g6> the bishop still <aims at c2:g6!c2>. | }
        h4 {<The bishop on g6:@g6> has very few squares. Which pawn move uses that? | White pushes the h-pawn to <chase the bishop:h4-h5,h5!g6>. | Now White threatens <h5:h4-h5>, and with <Black’s pawn on h7:@h7> the bishop would have no safe square.}
        h6 {White threatens <h5:h4-h5>. <The bishop:@g6> needs a retreat square. Which pawn move makes one? | Black clears h7, so the bishop can <retreat there:g6-h7>. | }
        Nf3 {Is there another way to attack <the g6 bishop:@g6>? | White develops, with an eye on <e5:f3+e5>: from there the knight <can attack the g6 bishop:f3-e5,e5!g6>. | }
        Nd7 {White’s knight wants <e5:f3-e5>. Which developing move covers that square? | Black <covers e5:d7+e5>, so <Ne5:f3-e5> can be met by <Nxe5:d7-e5>. | }
        h5 {How can White gain space and hit something at once? | White gains space and <attacks the bishop:h5!g6>. | }
        Bh7 {<The bishop is attacked:h5!g6>. Where should it go? | Black uses <the retreat square:@h7> made for the bishop. | }
        Bd3 {<The h7 bishop:@h7> is Black’s best piece. Which developing move offers to trade it off? | White <offers to trade:d3!h7> off Black's best piece. | <The bishop blocks Black’s aim at c2:h7^c2> and develops at the same time.}
        Bxd3 {<The bishop is attacked:d3!h7>. Black has less space. What does that suggest? | Black trades, because the side with less space has an easier time with fewer pieces. | }
        Qxd3 {Which piece should take back <on d3:@d3>? | <The queen:@d3> takes, which also develops her. | }
        e6 {<The light bishop is gone:@c8>, so closing its diagonal costs nothing now. <The f8 bishop:@f8> needs a way out. Which pawn move does it? | Black opens a way out for <the f8 bishop:f8-d6>. | }`,
        plan: { w: 'Play <Bd2:c1-d2>, <castle long:e1~c1>, and use the extra space on the kingside.', b: 'Develop <with Ngf6:g8-f6> and <Be7:f8-e7>, <castle:e8~g8>, and free the game <with c5:c6-c5>.' } },
      { name: 'Advance', key: { w: 'caro-w', b: 'ck-adv' },
        idea: { at: '3...Bf5',
          w: 'White’s pawn on e5 takes <d6:e5+d6> and <f6:e5+f6> away from Black, so White has more room. Black’s bishop is already out in front of its pawns, on <f5:@f5>.',
          b: '<White pushed e5:@e5> for space. Black’s bishop gets out to <f5:@f5> before <e6:e7-e6> would shut it in, and later <c5:c6-c5,c5!d4> attacks <d4:@d4>.' },
        moves: `e4 c6 d4 d5 e5 {<e4 is attacked:d5!e4>. How can White keep the pawn and gain space? | White takes more room rather than trade on <d5:@d5>. | <The e5 pawn keeps Black's knight off f6:e5+f6>.}
        Bf5 {Black will need <e6:@e6> soon. Which piece must get out before that? | Black gets the bishop outside the pawn chain before <e6:e7-e6> closes it. |  | If Black strikes at once with <3...c5:c6-c5,c5!d4> instead, take with 4.dxc5.}
        Nf3 {White has space. Now bring the pieces in behind it. | White develops and <backs up both centre pawns:f3+d4,f3+e5>. | }
        e6 {<The bishop is out:@f5>, so its diagonal can now be closed. | With the bishop already outside on <f5:@f5>, Black can safely free <the f8 bishop:f8-d6>. | }
        Be2 {<The king:@e1> wants to <castle:e1~g1>. Which quiet developing move makes that possible? | White gets ready to <castle short:e1-g1>. | }
        c5 {White’s chain is <d4 holding e5:d4+e5>. Which pawn move strikes at its base? | Black hits the base of White’s chain, <d4:c5!d4>. | The c-pawn has now moved twice, but the centre is closed, so there is time.}
        Be3 {<d4 is attacked:c5!d4>. Which developing move adds a protector? | White adds another <protector to d4:e3+d4,f3+d4>. | }
        cxd4 {Open lines while White is still finishing development. | Black opens lines while White is still developing. | White no longer has a pawn on <d4:@d4>, so <e5:!e5> has lost its pawn support.}
        Nxd4 {How can White take back on <d4:@d4> and attack something at the same time? | The knight takes on <d4:@d4> and from there <hits the f5 bishop:d4!f5>. | }
        Ne7 {<The bishop is attacked:d4!f5>, and <f6 is not available:e5+f6> for the knight. | Black <protects the bishop:e7+f5> with the knight. | If 8.Nxf5, then 8...Nxf5 puts a knight on <f5:@f5>, where it <hits the e3 bishop:f5!e3>.}
        O-O {Black is behind in development. How does White get <the king:@e1> safe before opening lines? | White gets <the king:@g1> safe before opening more lines. | Next White can <open the centre with 9.c4:c2-c4>.}
        Nbc6 {<e5:!e5> no longer has a pawn behind it. Which developing move uses that? | Black brings out a knight that <attacks d4 and e5:c6!d4,c6!e5>. | <Nothing protects the e5 pawn now:!e5>, so White has to react.}`,
        plan: { w: 'Black\'s king is still in <the centre:@d4,@e4,@d5,@e5>. Open the game <with c4:c2-c4>.', b: 'Play <a6:a7-a6>, so that <a white bishop:e2-b5> cannot pin <the c6 knight:@c6> from b5. Then trade <on d4:c6-d4> and move <the e7 knight:e7-g6> to free the last bishop.' } },
      { name: 'Exchange', key: { w: 'ck-exch~w', b: 'ck-exch' },
        idea: { at: '3...cxd5',
          w: 'The pawns on <d4 and d5:@d4,@d5> face each other. White puts <the bishop on d3:f1-d3,d3+f5>, which keeps Black’s bishop off f5, and supports d4 with <c3:c2-c3,c3+d4>.',
          b: 'The pawns are even. Black develops with <Nc6:b8-c6>, <Nf6:g8-f6> and <Bg4:c8-g4>, and can later put a rook on <the c-file:@c6,@c7,@c8>.' },
        moves: `e4 c6 d4 d5 exd5 {<e4 is attacked:d5!e4>. What is the simplest answer? | White trades, which keeps the position simple and open. | Both sides get open lines: <the e-file:@e1,@e8> for White and <the c-file:@c1,@c8> for Black.}
        cxd5 {Which capture <on d5:@d5> leaves a pawn in the centre? | Black takes with the pawn, so there is still <a black pawn in the centre:@d5>. | }
        Bd3 {Black’s bishop wants <f5:c8-f5>. Which developing move stops it? | White develops and <covers f5:d3+f5>. | <Black’s c8 bishop:c8-g4> will have to look elsewhere.}
        Nc6 {<The d4 pawn:!d4> has no pawn next to it. Which developing move hits it? | Black develops with an <attack on d4:c6!d4>. | With <the bishop on d3:@d3> in the way, the queen no longer <protects d4:d1~d4>.}
        c3 {<d4 is attacked:c6!d4>. Which pawn move protects it? | White <protects d4:c3+d4> with a pawn. | }
        Nf6 {Which developing move also keeps an eye on <e4:@e4>? | Black develops and <covers e4:f6+e4>, so White cannot easily put a piece there. | }
        Bf4 {<Nd2:b1-d2> would shut in <the c1 bishop:@c1>. What should go first? | White brings the bishop out before <a knight on d2:b1-d2> could shut it in. | <The bishop controls e5:f4+e5>, a square White would like for a knight.}
        Bg4 {<f5 is covered:d3+f5>. Where else can <the c8 bishop:@c8> be active? | With <f5 covered:d3+f5>, the bishop goes to <g4:@g4> instead and <attacks the queen:g4!d1>. | }
        Qb3 {<The queen is attacked:g4!d1>. And since <the bishop:@g4> left <c8:@c8>, <b7 has no protector:!b7>. Where can the queen go to use that? | The queen moves out of the attack and <hits b7 and d5:b3!b7,b3!d5>. | }
        Qd7 {<b7 and d5 are both attacked:b3!b7,b3!d5>. Which move holds both? | Black finds one move that <protects b7 and d5:d7+b7,d7+d5>. | From d7 the queen also <protects the g4 bishop:d7+g4>.}
        Nd2 {White wants to play <Nf3:g1-f3>, and to take back with a knight if it is captured. What prepares that? | White brings this knight out first: it can <take back on f3:d2+f3> once <the other one:g1-f3> is there. | }
        e6 {<The f8 bishop:@f8> needs a diagonal. Which pawn move gives it one? | Black <supports d5:e6+d5> and opens a diagonal for <the f8 bishop:f8-d6>. | }
        Ngf3 {Only one minor piece is still at home. Which move brings <the g1 knight:@g1> out? | White brings out the last knight, and <the other one:d2+f3> can take back on f3. | }
        Bxf3 {<The g4 bishop:@g4> could soon be chased <by h3:h2-h3>, and <White’s knight:@f3> wants <e5:@e5>. What solves both? | Black gives the bishop for the knight before <h3:h2-h3> can push it around. | The knight that was heading for <e5:@e5> is off the board.}
        Nxf3 {Which piece should take back <on f3:@f3>? | White takes back with the other knight, so <e5 stays covered:f3+e5>. | White now has <the two bishops:@d3,@f4>, an advantage in an open position.}
        Bd6 {<White’s f4 bishop:@f4> is White’s most active piece. How can Black deal with it? | Black <offers to trade off:d6!f4> the f4 bishop, White's most active piece. | }`,
        plan: { w: '<Castle:e1-g1> and put <a knight on e5:f3-e5>, with rooks on the e-file.', b: '<Castle:e8-g8>, then advance on the queenside: <a rook to b8:a8-b8> and <the pawn to b5:b7-b5>.' } },
      { name: 'Panov Attack', key: { w: 'ck-panov~w', b: 'ck-panov' },
        idea: { at: '4.c4',
          w: 'White <attacks d5:c4!d5> at once and wants open lines for the pieces. The price may be a pawn that stands alone on <d4:@d4>.',
          b: 'White <hits d5 with c4:c4!d5>. Black holds d5 with <a knight on f6:g8-f6,f6+d5> and <a pawn on e6:e7-e6,e6+d5>, and <the queen already protects it:d8+d5>.' },
        moves: `e4 c6 d4 d5 exd5 cxd5 c4 {White wants open lines, not a quiet game. Which pawn move challenges <the d5 pawn:@d5>? | White wants an open, sharp game and <attacks d5:c4!d5>. | Black can take with 4...dxc4, but 5.Bxc4 wins the pawn back.}
        Nf6 {<d5 is attacked:c4!d5>. Which developing move protects it? | Black develops and <protects d5:f6+d5>. | }
        Nc3 {Which developing move adds a second attacker on <d5:c4!d5>? | The knight <joins the c4 pawn against d5:c3!d5,c4!d5>. | }
        e6 {<d5 is attacked twice:c3!d5,c4!d5>. Which pawn move supports it? | Black adds <one more protector to d5:e6+d5,f6+d5,d8+d5>. | The price is that <the c8 bishop is shut in:c8~f5> behind the new pawn.}
        Nf3 {Which developing move brings White closer to <castling:e1~g1>? | White develops the kingside knight, a step toward <castling:e1~g1>. | }
        Be7 {<The king:@e8> should <castle:e8~g8> before <the centre:@d4,@e4,@d5,@e5> opens. | Black clears the way to <castle:e8-g8>. | <The f6 knight:@f6> can no longer be pinned by <Bg5:c1-g5>, because <the bishop on e7:@e7> stands behind it.}
        cxd5 {White prefers open lines for the pieces. Which capture opens them? | White trades, and <both bishops:c1-f4,f1-d3> get open diagonals. | <The d4 pawn:@d4> is isolated, with no pawns beside it, but White's pieces get plenty of room.}
        Nxd5 {Should <the knight:@f6> or <the pawn:@e6> take back <on d5:@d5>? | The knight takes on <d5:@d5>, right in front of the isolated pawn, so <d4 cannot advance:d4~d5>. | No white pawn can ever chase <the knight:@d5> from there.}
        Bd3 {Which square lets <the f1 bishop:@f1> look at the kingside later? | White aims the bishop at <h7:d3!h7>, next to <where Black's king will castle:e8-g8>. | }
        Nc6 {<The d4 pawn:@d4> is White’s one weakness. Which developing move hits it? | Black develops and <attacks the d4 pawn:c6!d4>. | Now <one knight blocks the pawn:d4~d5>, and <the other hits it:c6!d4>.}
        O-O {The position is open, so <the king:@e1> comes first. | In an open position a king on <e1:@e1> is in danger, so it goes to <g1:@g1>. | }
        O-O {<Black’s king:@e8> is still in the centre. What should come first? | With the centre open, Black’s king also has to leave <e8:@e8> for <g8:@g8>. | Black is solid and has a clear target: <the d4 pawn:c6!d4>.}`,
        plan: { w: 'Put <a rook on e1:f1-e1> and keep the bishop <aimed at h7:d3!h7>. Avoid trades: they leave <your lone d-pawn:@d4> weak.', b: 'Trade pieces: the fewer there are, the easier it is to attack <d4:c6!d4>. <Bf6:e7-f6,f6!d4> adds pressure on it.' } },
      { name: 'Two Knights', key: { w: 'ck-two~w', b: 'ck-two' },
        idea: { at: '3.Nf3',
          w: 'White brings out both knights before deciding where <the d-pawn:@d2> goes. <The c3 knight protects e4:c3+e4>, and Black has to decide how to get <the c8 bishop:@c8> out.',
          b: 'White has <two knights:@c3,@f3> out. Black plays 3...Bg4, which <pins:g4^d1> <the knight on f3:@f3> to the queen, and can trade it off.' },
        moves: `e4 c6 Nc3 {White can develop first and decide about <the d-pawn:@d2> later. Which developing move does that? | White develops first and keeps the choice of where <the d-pawn:@d2> goes. | }
        d5 {Which pawn move still challenges <e4:@e4>, as planned? | With <c6:c6+d5> behind it, the d-pawn <challenges e4:d5!e4>. | }
        Nf3 {<e4 is protected:c3+e4>. Which developing move comes next? | Since <e4 is protected:c3+e4>, White can simply keep developing. | }
        Bg4 {<The f3 knight:@f3> makes the usual Caro-Kann plan weaker, as it can <jump to e5:f3-e5>. What should <the c8 bishop:@c8> do instead? | With the f3 knight ready to <jump to e5:f3-e5>, Black <pins it:g4^d1> instead of taking on <e4:@e4>. | }
        h3 {How can White make <the bishop:@g4> decide? | The pawn <hits the bishop:h3!g4>, so it must <take on f3:g4-f3> or <step back to h5:g4-h5>. | }
        Bxf3 {<The bishop is attacked:h3!g4>, and after 4...Bh5, 5.g4 chases it again. What is simpler? | Black gives <the bishop for the knight:@f3> rather than retreat. | The knight that could have jumped to <e5:@e5> is gone.}
        Qxf3 {Which piece should take back <on f3:@f3>? | The queen takes rather than the g-pawn, so <White’s pawns stay healthy:@f2,@g2>. | White has <both bishops:@c1,@f1>, and Black has a solid pawn structure.}
        e6 {<Black's light bishop is gone:@c8>. Which colour should the pawns stand on now? | With the light bishop gone, Black puts pawns on light squares. | }
        d4 {White has <two bishops:@c1,@f1> and wants open lines. Which pawn move helps? | White takes more space in the centre. | }
        Nf6 {Which developing move adds pressure on <e4:@e4>? | Black develops and adds a second attacker to <e4:f6!e4,d5!e4>. | }
        Bd3 {<e4 is attacked twice:f6!e4,d5!e4>. Which developing move adds a protector? | White adds another <protector to e4:d3+e4,c3+e4,f3+e4>. | Behind <the e4 pawn:@e4>, <the bishop already looks toward h7:d3^h7>.}
        dxe4 {Black has less space, and trades make that matter less. Which trade starts it? | Black starts trading in <the centre:@d4,@e4,@d5,@e5>. | <The pawn on e4 hits the d3 bishop and the queen:e4!d3,e4!f3>, so White has to take it at once.}
        Nxe4 {Which piece should take back <on e4:@e4>? | The knight takes, and <the bishop behind it still looks at h7:d3^h7>. | }
        Nxe4 {Black has less space. What should happen to <the knight on e4:@e4>? | Each trade makes Black’s lack of space matter less. | }
        Qxe4 {Which piece takes back <on e4:@e4>? | The queen takes, because from <e4:@e4> it also <protects d4:e4+d4>, which <Black’s queen:d8!d4> was hitting. | She is active, but <a knight coming to f6:b8-d7-f6,f6!e4> can chase her.}
        Nd7 {<White’s queen:@e4> stands in the open. Which developing move prepares to chase it? | Black gets ready to <bring the knight to f6:d7-f6> and <attack the queen:f6!e4>. | }`,
        plan: { w: 'Support <d4:@d4> <with c3:c2-c3,c3+d4>, <castle:e1-g1>, and open lines for the two bishops.', b: 'Chase the queen <with Nf6:d7-f6,f6!e4>, develop <with Bd6:f8-d6>, <castle:e8~g8>, and push <c5:c6-c5>.' } },
    ],
  },
  {
    name: 'London System', first: '1.d4 and 2.Bf4',
    white: 'White gets the c1 bishop out first, builds a solid triangle of pawns, and aims a knight at e5. The same set-up works against almost anything, so there is little to memorise.',
    black: 'Black attacks d4 with c5, targets the b2 pawn the bishop left behind, and challenges the f4 bishop.',
    lines: [
      { name: 'White’s main setup', key: { w: 'lon-main' },
        idea: { at: '2.Bf4',
          w: 'The bishop comes out to f4 before <e3:e2-e3> would shut it in, and <looks at c7:f4!c7>. Next come <e3:e2-e3> and <c3:c2-c3>, a solid triangle of pawns with <d4:@d4>.' },
        moves: `d4 {Which centre pawn is already protected before it even moves? | White takes the centre with a pawn that <the queen already protects:d1+d4>. | }
        d5 {White wants to play <e4:@e4> as well. | Black claims a share of the centre and <covers e4:d5+e4>, so White’s e-pawn cannot follow yet. | }
        Bf4 {White wants to play <e3:@e3>, but that would lock in <the c1 bishop:@c1>. So what comes first? | White gets the bishop out before <e3:e2-e3> shuts it in. | This early bishop move is what makes it the London.}
        Nf6 {Which developing move also covers <e4:@e4>? | Black brings out a knight that <covers e4:f6+e4> too, so White's e-pawn is held back. | }
        e3 {<The bishop is outside:@f4>. Now its diagonal can be closed behind it. | With the bishop outside, White can safely <support d4:e3+d4>. | }
        c5 {<d4:@d4> is the key pawn of White's set-up. | Black strikes at the key pawn, <d4:c5!d4>. | White has to keep a pawn on <d4:@d4>, and <c3:c2-c3,c3+d4> is the usual support.}
        c3 {<d4 is attacked:c5!d4>. Which quiet pawn move makes sure a white pawn stays there? | <The c3 and e3 pawns both protect d4:c3+d4,e3+d4>, so one of them can always take back. | The pawns on <c3, d4 and e3:@c3,@d4,@e3> form a triangle that is very hard to break.}
        Nc6 {Which developing move adds a second attacker to <d4:@d4>? | <The knight joins the c5 pawn against d4:c6!d4,c5!d4>. | }
        Nd2 {Black may soon play <Qb6:d8-b6> to <hit b2:b6!b2>. Which knight should come out first? | From d2 the knight <covers e4:d2+e4>, which helps a later <push there:e3-e4>. | If Black now plays <Qb6:d8-b6>, White has <Qb3:d1-b3> ready to meet it.}
        e6 {<The f8 bishop:@f8> is still shut in. Which pawn move frees it and keeps <d5:@d5> solid? | Black opens a diagonal for <the f8 bishop:f8-d6>. | }
        Ngf3 {<e5:@e5> is the key square of White’s set-up. Which developing move adds control of it? | White brings out the second knight, which can later <jump to e5:f3-e5>, backed by <the f4 bishop:f4+e5>. | }
        Bd6 {<White’s f4 bishop:@f4> is White’s best piece in this set-up. How can Black challenge it? | Black's bishop <faces the f4 bishop:d6!f4> and offers a trade. | If White trades with 7.Bxd6, then 7...Qxd6 brings Black’s queen into play.}
        Bg3 {<The f4 bishop is attacked:d6!f4>. Should White trade with 7.Bxd6? | White steps back and lets Black be the one to trade. | If 7...Bxg3, 8.hxg3 gives <the rook a half-open file:h1^h7>.}
        O-O {Taking <the bishop on g3:d6!g3> can wait. What should Black do first? | Black gets <the king:@g8> safe before deciding about the bishops. | The piece still without a job is <the c8 bishop:@c8>, behind <the e6 pawn:@e6>.}
        Bd3 {<Black's king:@g8> has just castled. Where should <the last bishop:@f1> point? | White’s last minor piece <aims at h7:d3!h7>, the pawn next to Black’s king. | Next comes 9.Ne5, and White’s pieces gather against <Black’s king:@g8>.}
        b6 {<The c8 bishop:@c8> has no future behind <e6:@e6>. Which move gives it a new one? | Black makes <a home on b7:c8-b7> for the bishop. | }
        Ne5 {The set-up was built for one square: <e5:@e5>. Which piece belongs there? | The knight arrives on <e5:@e5>, where no black pawn can chase it away for now. | <The d4 pawn:d4+e5> and <the g3 bishop:g3+e5> back it up, and it <attacks c6:e5!c6>.}`,
        plan: { w: 'Support the knight <with f4:f2-f4,f4+e5>, then bring <the queen to f3:d1-f3> toward Black’s king.' } },
      { name: 'Black’s main answer', key: { b: 'qd-london' },
        idea: { at: '2.Bf4',
          b: 'White’s bishop has left <b2:!b2> unprotected. Black hits the centre with <2...c5:c7-c5,c5!d4>, and can later bring <the queen to b6:d8~b6> to <attack b2:b6!b2>.' },
        moves: `d4 d5 Bf4 c5 {White has spent a move on <the bishop:@f4>. Which pawn move strikes at <d4:@d4> before White settles in? | Black disturbs White’s set-up early by <hitting d4:c5!d4>. | <The bishop has left b2:!b2> with no protector, so <Qb6:d8-b6,b6!b2> is a common follow-up.}
        e3 {<d4 is attacked:c5!d4>. | White <protects d4:e3+d4>. | }
        Nc6 {<The c5 pawn hits d4:c5!d4>, but one attacker is not enough. Which developing move adds another? | The knight becomes <a second attacker on d4:c6!d4,c5!d4>. | }
        c3 {<d4 is attacked twice:c6!d4,c5!d4>. | White completes a triangle of pawns on <c3, d4 and e3:@c3,@d4,@e3>. | }
        Nf6 {<d4:@d4> is solid for now. Which developing move comes next? | <White’s d4 pawn is well protected:c3+d4,e3+d4>, so Black just gets the pieces out. | }
        Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6`,
        plan: { b: 'Put the bishop <on b7:c8-b7>. When White puts <a knight on e5:f3-e5>, challenge it <with Qc7:d8-c7>.' } },
      { name: 'Black attacks b2 with 5...Qb6', key: { w: 'lon-qb6', b: 'lon-qb6~b' },
        idea: { at: '5...Qb6',
          w: 'Black’s queen <attacks b2:b6!b2>, the pawn the bishop left behind. White answers with 6.Qb3 and offers to trade queens.',
          b: 'The queen <attacks b2:b6!b2>, which the bishop no longer protects. If White offers a trade with 6.Qb3, Black can answer 6...c4 and take more space.' },
        moves: `d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6 {<White's bishop:@f4> left <c1:@c1>. What did it stop protecting? | The bishop has left <c1:@c1>, so the queen <hits an unprotected pawn on b2:b6!b2,!b2>. | This is the most common way Black tests the London.}
        Qb3 {<b2 is attacked:b6!b2>. How can White protect it and challenge Black’s queen at the same time? | From <b3:@b3> the queen shields <b2:@b2> and <offers a queen trade:b3!b6>. | If 6...Qxb3, 7.axb3 opens <the a-file for the a1 rook:a1^a7>.}
        c4 {Which pawn move hits <White’s queen:@b3> and gains space? | Black hits <White's queen:c4!b3> with a pawn and gains space. | The price is that the c-pawn no longer attacks <d4:@d4>, which makes a later <e4:e3-e4> easier for White.}
        Qc2 {<The queen is attacked:c4!b3>. Where does she help <the centre:@d4,@e4,@d5,@e5>? | White moves the queen to <c2:@c2>, where she <supports a push to e4:c2+e4,e3-e4> together with <the d2 knight:d2+e4>. | }`,
        plan: { w: 'Nothing attacks <d4:@d4> any more, so push <e4:e3-e4>.', b: 'White wants <e4:@e4>. Fight for that square: play <g6:g7-g6> and then <the bishop to f5:c8-f5>.' } },
      { name: 'Against the King’s Indian setup', key: { w: 'lon-kid', b: 'lon-kid~b' },
        idea: { at: '3...Bg7',
          w: 'Black’s bishop on g7 <looks down the long diagonal at d4:g7^d4>. White holds d4 with <the e3 pawn:e3+d4> and <a pawn on c3:c2-c3,c3+d4>.',
          b: 'The bishop on g7 <aims at d4:g7^d4> from behind the knight. Black later <attacks the same pawn with c5:c7-c5,c5!d4>.' },
        moves: `d4 Nf6 {White wants <e4:@e4> next. Which developing move stops it and keeps Black’s plan open? | The knight <covers e4:f6+e4>, so White cannot push the e-pawn there at once. | Black keeps the choice between <d5:d7-d5> and <g6:g7-g6>.}
        Bf4 {<e3:@e3> will be needed soon. Which piece should get out first? | White brings the bishop out before <e3:e2-e3> shuts it in. | }
        g6 {Where should <the f8 bishop:@f8> go? | Black makes <room on g7:f8-g7> for the bishop. | }
        e3 {<Black’s bishop will soon aim at d4 from g7:f8-g7,g7^d4>. Which quiet pawn move prepares for that? | White <protects d4 with a pawn:e3+d4> before the bishop arrives. | }
        Bg7 {<The f8 bishop:@f8> needs a home. Which square puts it on the long diagonal? | From <g7:@g7> the bishop <points at d4:g7^d4>, the heart of White’s set-up. | When <the f6 knight:@f6> moves, the bishop will <attack d4:g7^d4>.}
        Nf3 {Black wants to push <a pawn to e5:e7-e5> one day. Which developing move adds another guard? | White now has <three guards on e5:f3+e5,d4+e5,f4+e5>. | Black will need a lot of preparation before <e5:e7-e5> becomes possible.}
        O-O {<The king:@e8> still stands in the middle. Where is it safest? | Black moves <the king:@g8> behind <the g7 bishop:@g7>. | Next Black turns to the centre with <d6:d7-d6> and <c5:c7-c5>.}
        Be2 {This bishop usually goes <to d3:f1-d3>, but here <it would only hit g6:d3!g6>, a pawn <guarded twice:f7+g6,h7+g6>. Which square is more useful? | White keeps the bishop on <e2:@e2>: from <d3:e2-d3> it would only hit <the guarded g6 pawn:d3!g6,f7+g6,h7+g6>. | }
        d6 {Which quiet pawn move gives Black a hold on <e5:@e5>? | Black takes control of <e5:d6+e5>. | }
        h3 {Black can chase <the bishop:@f4> <with Nh5:f6-h5,h5!f4>. How can White keep it? | White gives <the f4 bishop a retreat on h2:f4-h2>. | It also stops <Bg4:c8-g4>, as <hxg4:h3+g4> would win the bishop.}
        c5 {<The g7 bishop already looks at d4:g7^d4>. Which pawn move adds to that? | Black attacks <d4:c5!d4> from the side, while <the bishop presses it from behind:g7^d4>. | }
        c3 {<d4 is attacked:c5!d4>. Which quiet pawn move keeps it solid? | White builds a triangle of pawns on <c3, d4 and e3:@c3,@d4,@e3>. | }
        Nc6 {Which developing move adds another attacker to <d4:@d4>? | The knight <joins the c5 pawn against d4:c6!d4,c5!d4>. | }
        O-O {White’s kingside pieces are out. What should <the king:@e1> do now? | White gets <the king:@g1> safe before starting anything in the centre. | <Nbd2:b1-d2> comes next, to <cover e4:d2+e4>.}`,
        plan: { w: '<The centre:@d4,@e4,@d5,@e5> is solid, so take space on the queenside <with a4:a2-a4>.', b: 'Prepare a push to <e5:@e5>. <Nd7:f6-d7,d7+e5> supports it and also <opens the g7 bishop:g7^d4>.' } },
      { name: 'Punishing the copycat ...Bf5', key: { w: 'lon-bf5' },
        idea: { at: '3...Bf5',
          w: 'Black copies White’s bishop, which leaves <b7:!b7> unprotected. White opens a way for the queen with 4.c4, so that <she can go to b3:d1~b3> and <look at b7:b3!b7>.' },
        moves: `d4 d5 Bf4 Nf6 e3 Bf5 {White’s bishop got out before <e3:@e3> closed it in. Can Black do the same? | Black gets the bishop out before <e6:e7-e6> closes it in. | But with the bishop gone from <c8:@c8>, <b7 has no protector:!b7>.}
        c4 {<b7 is unprotected:!b7> now. Which pawn move opens a way for <the queen:@d1> to get at it? | With <c2 empty:@c2>, the queen has <a path to b3:d1-b3>, from where she <looks at b7:b3!b7>. | }
        c6 {<d5 is attacked:c4!d5>. Which pawn move protects it? | Black <protects d5 with a pawn:c6+d5>, so a black pawn stays in the centre after a trade. | It also opens <a path to b6 for the queen:d8-b6>, to <guard b7:b6+b7>.}
        Nc3 {Which developing move puts a second attacker on <d5:@d5>? | White adds <a second attacker on d5:c3!d5,c4!d5>. | }
        e6 {<d5 is attacked twice:c3!d5,c4!d5>. Which pawn move adds support? | Black adds <a second pawn protector to d5:e6+d5,c6+d5>. | }
        Qb3 {<b7:!b7> still has no protector. Which queen move attacks it? | The queen <attacks b7:b3!b7>, the pawn <the c8 bishop:@c8> left behind. | }
        Qb6 {<b7 is attacked:b3!b7>. Which queen move protects it and offers a trade? | Black <protects b7:b6+b7> with the queen, which also <offers a queen trade:b6!b3>. | }
        c5 {<Black’s queen:@b6> stands where a pawn can reach her. Which move uses that? | White uses the c-pawn to <hit the queen:c5!b6>. | From <c5:@c5> the pawn also <covers d6:c5+d6>, so Black’s bishop cannot go there.}
        Qxb3 {<The queen is attacked:c5!b6>. Stepping back costs something: 7...Qc7 loses her to 8.Bxc7, and 7...Qd8 loses a pawn to 8.Qxb7. | Black trades queens, since stepping back would lose the queen or <the b7 pawn:@b7>. | With the queens gone, <the c5 pawn:@c5> gives White more room on the queenside.}
        axb3 {Which piece takes back <on b3:@b3>, and are doubled pawns bad here? | White takes with the a-pawn: the pawns are doubled, but <the a1 rook:a1!a7> gets the open a-file. | }`,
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
          w: 'White <attacks d5:c4!d5> with the c-pawn. If Black <takes on c4:d5!c4>, that pawn leaves the centre and White can play <e4:e2-e4>.',
          b: 'White <attacks d5:c4!d5>. Black keeps a strong pawn in the centre by <protecting it with 2...e6:e7-e6,e6+d5>, and <the queen protects it too:d8+d5>.' },
        moves: `d4 d5 c4 {<Black’s d5 pawn stops e4:d5+e4>. Which pawn move puts it under pressure? | White puts pressure on <d5:c4!d5>, the pawn that stops White's e-pawn. | Black can take with <2...dxc4:d5!c4>, but White gets the pawn back: <e3:e2-e3> opens <the bishop’s road to c4:f1~c4>. | If White plays 2.Nf3 instead, answer 2...Nf6.}
        e6 {<d5 is attacked:c4!d5>. Which pawn move makes sure a black pawn stays there? | Black <supports d5:e6+d5> to keep a pawn in the centre. | The price is that <the c8 bishop:c8~g4> is now shut in behind the e-pawn.}
        Nc3 {Which developing move adds a second attacker to <d5:@d5>? | White adds <a second attacker on d5:c3!d5,c4!d5>. | }
        Nf6 {<d5 is attacked twice:c3!d5,c4!d5>. Which developing move adds a third protector? | <The knight becomes a third protector of d5:f6+d5,e6+d5,d8+d5>. | }
        Bg5 {<The f6 knight protects d5:f6+d5>. Which developing move troubles that protector? | White <pins the knight to the queen:g5^d8>, so <the protector of d5:f6+d5> cannot move freely. | }
        Be7 {<The knight is pinned to the queen:g5^d8>. Which developing move breaks the pin? | Black puts <the bishop on e7:@e7> between <the knight:@f6> and <the queen:@d8>. | }
        e3 {<The f1 bishop:@f1> is still at home, and the other one is already out. Which pawn move frees it? | White opens a diagonal for <the f1 bishop:f1-d3>. | }
        O-O {The pieces between <the king:@e8> and <the rook:@h8> have left. Where is <the king:@e8> safest? | Black moves <the king:@g8> behind <the kingside pawns:@f7,@g7,@h7>. | With the king safe, Black’s next job is <the c8 bishop:@c8>.}
        Nf3 {Only one kingside piece is still at home. Where does it help with <e5 and d4:@e5,@d4>? | From <f3:@f3> the knight <covers e5:f3+e5> and <adds a protector to d4:f3+d4>. | }
        h6 {<The g5 bishop presses the f6 knight:g5!f6>. Which pawn move makes it choose? | Black <attacks the bishop:h6!g5>, which must now <take the knight:g5!f6> or <retreat:g5-h4>. | }
        Bh4 {<The bishop is attacked:h6!g5>. Where can it go and still press <the f6 knight:g5!f6>? | White steps back to <h4:@h4> and keeps <hitting f6:h4!f6>. | <The e7 bishop stands behind the knight:h4^e7>, so the knight can still move without losing the queen.}
        b6 {<The c8 bishop:@c8> is Black’s problem piece, shut in by <the e6 pawn:@e6>. Which move gives it another diagonal? | Black prepares <a new home for the bishop on b7:c8-b7>. | It also prepares <...c5:c7-c5>, with <the b6 pawn:b6+c5> behind it.}
        cxd5 {<The bishop is heading for b7:c8-b7>. How can White make sure that a pawn blocks that diagonal? | White trades, so that after <8...exd5:e6-d5> a pawn blocks <the b7 bishop's:c8-b7> long diagonal. | }
        Nxd5 {Which piece takes back <on d5:@d5> and keeps the long diagonal open? | The knight takes, so no pawn lands on <d5:@d5> to shut in a bishop on <b7:c8-b7>. | Black is happy to trade pieces, having less space.}
        Bxe7 {<The h4 bishop is attacked:e7!h4>. Should it retreat again or trade? | White trades the bishop first, so that <Nxd5:c3!d5> can follow and put a black pawn back on <d5:@d5>. | <The bishop on e7 also attacks the queen and the rook:e7!d8,e7!f8>, so Black has to take it at once.}
        Qxe7 {Which piece should take <on e7:@e7>? | The queen takes on <e7:@e7> and leaves <d8 free for a rook:f8-d8>. | <The c7 pawn:@c7> can become a target for <a rook on c1:a1-c1,c1^c7>.}
        Nxd5 {How can White force a black pawn back to <d5:@d5>? | White trades knights, and after <10...exd5:e6!d5> Black's new diagonal is blocked. | }
        exd5 {Which pawn or piece takes back <on d5:@d5>? | The e-pawn lands on <d5:@d5>, so a bishop on <b7:c8-b7> would <run into it:b7~d5>. | But <the c8 bishop can now develop along its other diagonal:c8-e6>.}`,
        plan: { w: 'Put <a rook on c1:a1-c1>, where it <aims at the c7 pawn:c1!c7>.', b: 'Play <Be6:c8-e6>, then challenge <the centre:@d4,@e4,@d5,@e5> <with c5:c7-c5>.' } },
      { name: 'Declined, White trades on d5', key: { w: 'qg-exch' },
        idea: { at: '4...exd5',
          w: 'After the trade <Black’s d5 pawn is blocked:d5~d4>, and White can plan around it. White develops with <Bg5:c1-g5> and <Bd3:f1~d3>, and later builds the centre with <f3:f2-f3> and <e4:e2-e4>.' },
        moves: `d4 d5 c4 e6 Nc3 Nf6 cxd5 {How can White settle the pawn structure now? | White settles the pawns now: the c-file will open for White, and a later <e4:e2-e4> is possible. | Taking back with <the e-pawn:e6-d5> keeps a black pawn in the centre. After <4...Nxd5:f6-d5>, White has <5.e4:e2-e4,e4!d5>, hitting the knight.}
        exd5 {Which capture <on d5:@d5> keeps a black pawn in the centre? | Black takes with the pawn, so <a black pawn on d5:@d5> still <guards e4 and c4:d5+e4,d5+c4>. | Taking with the e-pawn also lets <the c8 bishop out:c8-f5>.}
        Bg5 {<The f6 knight guards d5:f6+d5>. Which developing move can make it uncomfortable? | White <pins the knight to the queen:g5^d8>, so <its guard of d5:f6+d5> counts for less. | The bishop also gets out before <e3:e2-e3> would shut it in.}
        Be7 {<The knight is pinned to the queen:g5^d8>. Which quiet developing move breaks the pin? | Black puts <a bishop on e7:@e7> between <the knight:@f6> and <the queen:@d8>. | }
        e3 {<The f1 bishop:@f1> needs a diagonal, and <the other bishop:@g5> is already out. Which pawn move helps? | White opens a way out for <the f1 bishop:f1-d3>. | }
        c6 {<The c3 knight is already hitting d5:c3!d5>. Which quiet pawn move gives <d5:@d5> lasting support? | Black gives <d5 a solid protector:c6+d5>. | }
        Bd3 {<Black’s bishop:@c8> wants to reach <f5:c8-f5>. Which developing move stops it? | White develops and <covers f5:d3+f5> before Black’s bishop gets there. | From d3 the bishop also <aims at h7:d3!h7>, next to where Black’s king will go.}
        O-O {<The king:@e8> is still in the centre. What should it do before the centre opens? | Black moves <the king:@g8> to safety. | <The rook can come to e8:f8-e8>, onto the file the e-pawn left open.}
        Qc2 {<The bishop aims at h7:d3!h7>. How can White put a second piece behind it? | White <lines the queen up behind the bishop:c2^h7>, a pair called a battery. | }
        Nbd7 {<The f6 knight guards h7:f6+h7>. Which knight can back it up? | Black's second knight <backs up the f6 knight:d7+f6>. | If <9.Bxf6:g5-f6> now, the d7 knight can <take back on f6:d7+f6>, so Black’s pawns stay whole.}
        Nge2 {White wants <e4:@e4>. Which square should <the knight:@g1> leave free? | White puts the knight on <e2:@e2>, which leaves <f3:@f3> free for <the f-pawn:f2-f3>. | <A pawn on f3:f2-f3,f3+e4> would support <e4:e3-e4>, a favourite plan of world champion Botvinnik.}`,
        plan: { w: 'Build the centre: <f3:f2-f3> first, then <e4:e3-e4>.' } },
      { name: 'Declined, answering the trade', key: { b: 'qd-exch' },
        idea: { at: '4...exd5',
          b: 'After the trade Black has no e-pawn, so <the e-file:@e6,@e7,@e8> is ready for a rook, and the c8 bishop can come out to <g4:c8-g4> or <f5:c8-f5>.' },
        moves: `d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 {<The f6 knight is under pressure:g5!f6>. Which developing move backs it up? | Black <supports the f6 knight:d7+f6> with the other knight. | If <8.Bxf6:g5-f6>, <the d7 knight takes back:d7+f6>, and Black’s pawns stay whole.}
        Qc2 {<The d3 bishop aims at h7:d3!h7>. Which piece can line up behind it? | White puts <the queen behind the bishop:c2^h7>, both aiming at h7. | <h7 is defended by the f6 knight:f6+h7> and <the h8 rook:h8+h7>, so nothing is lost.}
        O-O {Is the kingside safe, with <White aiming at h7:c2^h7>? | Black castles, as the kingside is safe enough. | <The knight and the king both protect h7:f6+h7,g8+h7>.}
        Nf3 {Which piece should White bring out before castling? | White brings out the last minor piece and gets ready to <castle:e1-g1>. | From <f3:@f3> the knight <controls e5:f3+e5>, so a black knight cannot settle there.}
        Re8 {Black has <no e-pawn:@e7>. Which file belongs to <the rook:@f8>? | <The rook takes the half-open e-file:@e4,@e5,@e6,@e7>, where it <eyes the e3 pawn:e8^e3>. | That frees <f8 for the d7 knight:d7-f8>, a good place to guard <h7:f8+h7>.}
        O-O {<White’s king:@e1> is still in the middle. What should come first? | White castles first, so that <the a1 rook:@a1> and <the f1 rook:@f1> can both join in. | Next White can turn to the queenside with <b4:b2-b4>, the minority attack.}
        Nf8 {<h7 is under pressure:c2^h7>, and <the f6 knight:f6+h7> is tied to guarding it. Which knight can take over? | <From f8 the knight protects h7:f8+h7> for good, so <the f6 knight is free:f6-e4>. | }`,
        plan: { b: 'White will attack on the queenside with <b4:b2-b4>. Answer with <a knight on e4:f6-e4> and <the bishop on e6:c8-e6>.' } },
      { name: 'Declined, Catalan', key: { w: 'qd-catalan~w', b: 'qd-catalan' },
        idea: { at: '4.g3',
          w: 'White’s bishop is going to <g2:f1-g2>, where it will <look toward d5:g2^d5> along the long diagonal.',
          b: 'White’s bishop is going to <g2:f1-g2>, so it will not be there to take back on <c4:@c4>. Black can take with <the d5 pawn:d5!c4>, and White has to spend time winning the pawn back.' },
        moves: `d4 d5 c4 e6 Nf3 {White can develop the kingside first and keep <c3:@c3> free. Which developing move does that? | White brings this knight out first and keeps the choice between <Nc3:b1-c3> and <Nbd2:b1-d2> for later. | }
        Nf6 {Which developing move helps to keep a grip on <the centre:@d4,@e4,@d5,@e5>? | The knight <covers e4:f6+e4> and <backs up d5:f6+d5>. | }
        g3 {Which quiet pawn move opens a long diagonal toward <d5:@d5>? | White gets ready to put <the bishop on g2:f1-g2>, on the long diagonal. | This opening is the Catalan, named after a tournament in Barcelona in 1929.}
        Be7 {White’s bishop is heading for <g2:f1-g2>. Which developing move gets <the king:@e8> closer to leaving the centre? | Black develops and clears the way to <castle:e8-g8>. | With <a bishop on e7:@e7>, <Bg5:c1-g5> would no longer pin the knight to the queen.}
        Bg2 {<The pawn on g3:@g3> opened a diagonal. Which piece uses it? | From <g2:@g2> the bishop <looks toward d5:g2^d5>, the heart of Black’s set-up. | Moving <the f3 knight:@f3> later will <open that line:g2^d5>.}
        O-O {Which should come first, <the king:@e8> or a fight in <the centre:@d4,@e4,@d5,@e5>? | Black makes <the king:@g8> safe first. | With the bishop gone from <f1:@f1>, nothing protects the c4 pawn, so <6...dxc4:d5!c4> is worth a try.}
        O-O {<White’s king:@e1> is still in the centre. What should come first? | White makes <the king:@g1> safe as well. | }
        dxc4 {White has <castled:@g1>, but <c4:!c4> has no protector. What can Black do with that? | Black takes <the loose pawn:@c4> and makes White spend time getting it back. | Meanwhile Black can gain space <with a6:a7-a6> and <b5:b7-b5>.}
        Qc2 {Nothing protects <the pawn on c4:!c4>. Which piece can go after it? | White <goes after the pawn on c4:c2!c4>. | }
        a6 {<c4 is attacked:c2!c4>. Black will not keep it. But can White's queen be chased after she <takes on c4:c2-c4>? | Black does not fight to keep the pawn, but prepares <b5:a6+b5>. | Once <the pawn on c4:@c4> is gone, <...b5:b7-b5> can hit White’s queen and gain time.}
        Qxc4 {<The pawn on c4:c2!c4> is still there for the taking. Which piece should collect it? | White collects the pawn, and from <c4:@c4> the queen <aims at c7:c4!c7>. | }
        b5 {<White’s queen:@c4> is exposed. Which pawn move hits her? | Black <attacks the queen:b5!c4> with a pawn. | <b7 is free for the bishop:c8-b7>.}
        Qc2 {<The queen is attacked:b5!c4>. Where can she go and still be useful? | From <c2:@c2> the queen <still aims at c7:c2!c7> and <covers e4:c2+e4>. | <The c7 pawn:@c7> has no pawn left to protect it, so White will try to keep it from <moving to c5:c7-c5>.}
        Bb7 {<The c8 bishop:@c8> has been Black’s problem piece, while <White’s bishop looks down the long diagonal:g2^a8>. Which developing move solves both? | Black’s bishop gets <onto the long diagonal:b7!f3>, so it is no longer shut in. | }`,
        plan: { w: 'Make it hard for Black to push <c5:c7-c5>: <d4 already guards it:d4+c5>. Put <the bishop on d2:c1-d2> and keep pressure on <c7:c2!c7>.', b: 'Play <Nbd7:b8-d7> and then <c5:c7-c5>. After that, Black has equal chances.' } },
      { name: 'Accepted', key: { w: 'qg-acc', b: 'qg-acc~b' },
        idea: { at: '2...dxc4',
          w: 'Black took the c-pawn. White does not need to hurry: 3.e3 lets <the f1 bishop:f1~c4> take it back, and White gets the centre.',
          b: 'Black takes on <c4:@c4> and is ready to give the pawn back, to develop quickly. Later, <c5:c7-c5,c5!d4> attacks <d4:@d4>.' },
        moves: `d4 d5 c4 dxc4 {<The c4 pawn:@c4> has no protector yet. Is it worth taking, if White will win it back? | Black gives up the centre for easy development. | <The c4 pawn:@c4> is hard to keep. After 3.e3, if Black protects it with <3...b5:b7-b5,b5+c4>, then <4.a4:a2-a4,a4!b5> hits the protector.}
        e3 {<The c4 pawn:!c4> should come back. Which piece can take it? | White opens a road for <the bishop to take on c4:f1-c4>. |  | If White plays 3.e4 instead, strike back with 3...e5.}
        Nf6 {Holding on to <c4:@c4> with <3...b5:b7-b5,b5+c4> only causes trouble, because <4.a4:a2-a4,a4!b5> attacks the protector. Which developing move is better? | Black develops instead of <clinging to the pawn:@c4>. | The knight <covers e4:f6+e4>, so White cannot build a full centre yet.}
        Bxc4 {Which piece takes back <the pawn on c4:!c4>? | White gets the pawn back, and the bishop <aims at f7:c4!f7>, which only <the king protects:e8+f7>. | }
        e6 {<The bishop aims at f7:c4!f7>, and <the f8 bishop:@f8> is shut in. Which quiet pawn move solves both? | Black puts <a pawn on e6:@e6> in the way of <the c4 bishop’s line to f7:c4^f7>. | }
        Nf3 {Which developing move brings White closer to <castling:e1~g1>? | White brings out the kingside knight, a step toward <castling:e1-g1>. | }
        c5 {Which pawn move strikes at <White’s centre:@d4,@e4>? | Black attacks White's centre pawn, <d4:c5!d4>. | If 6.dxc5, then 6...Bxc5 gets the pawn straight back.}
        O-O {What should happen to <the king:@e1> before <the centre:@d4,@e4,@d5,@e5> opens? | White makes <the king:@g1> safe before the centre opens. | An open centre suits White, who is ahead in development.}
        a6 {Which quiet pawn move prepares to chase <the c4 bishop:@c4>? | Black prepares <b5:a6+b5>, to <hit the bishop:b7-b5,b5!c4> and gain space. | }
        Bb3 {Black wants <...b5:b7-b5> with gain of time. How can White avoid that? | White moves the bishop before <...b5:b7-b5> can chase it. | From <b3:@b3> it still <aims at e6:b3!e6>.}`,
        plan: { w: 'Play <Qe2:d1-e2>, <bring a rook to d1:f1~d1>, and push <e4:e3-e4>.', b: 'Take space <with b5:b7-b5>, put the bishop <on b7:c8~b7>, and develop <the knight to c6:b8-c6>.' } },
      { name: 'Accepted, the greedy ...b5', key: { w: 'qg-trap' },
        idea: { at: '3...b5',
          w: 'Black holds on to the extra pawn with <b5:b5+c4>. White attacks that pawn with <4.a4:a2-a4,a4!b5>, and later <the queen reaches f3 and hits the rook on a8:d1-f3-a8>.' },
        moves: `d4 d5 c4 dxc4 e3 b5 {<c4:@c4> is an extra pawn. Which pawn move tries to hang on to it? | Black tries to keep the extra pawn and <protects c4:b5+c4>. | But the b-pawn has left <b7:@b7>, so <Qf3:d1-f3> can now aim along the long diagonal at <a8:f3!a8>.}
        a4 {<The b5 pawn protects c4:b5+c4>. Which pawn move goes after that protector? | White goes after <the pawn that protects c4:a4!b5,b5+c4>. | If Black answers <4...bxa4:b5-a4>, <the c4 pawn loses its protector:!c4>.}
        c6 {<b5 is attacked:a4!b5>. Which pawn move props it up? | Black <protects b5:c6+b5>. | It looks solid, but if this pawn ever takes on <b5:@b5>, <the long diagonal to a8 opens:!a8>.}
        axb5 {Which capture opens lines while <the long diagonal to a8:!a8> is weak? | White opens lines at once, while <the corner on a8:!a8> is loose. | <The b5 pawn attacks c6:b5!c6>. If <5...cxb5:c6-b5>, then <6.Qf3:d1-f3,f3!a8> hits the rook in the corner.}
        cxb5 {Which capture keeps Black’s extra pawn <on b5:@b5>? | Black takes back, and <the b5 pawn guards c4 again:b5+c4>. | But now <the long diagonal to a8:!a8> is completely open.}
        Qf3 {<The a8 rook:!a8> has nothing in front of it. Which move attacks it? | White brings the queen out to <attack the unprotected rook:f3!a8>. | <Nc6:b8-c6> would lose a knight to <Qxc6+:f3+c6>, and <Bb7:c8-b7> a bishop to <Qxb7:f3+b7>.}`,
        plan: { w: 'Win a piece: if 6...Nc6, play 7.Qxc6+. Then just finish development.' } },
      { name: 'Slav Defence', key: { w: 'qg-slav', b: 'qg-slav~b' },
        idea: { at: '2...c6',
          w: 'Black protects d5 with <the c6 pawn:c6+d5>, so <the c8 bishop can still reach f5:c8-f5>. White keeps the pressure on d5 with <the c-pawn:c4!d5> and <a knight on c3:b1-c3,c3!d5>.',
          b: 'Black protects d5 with <the c6 pawn:c6+d5>. That way <the c8 bishop can still go to f5:c8-f5> or <g4:c8-g4>.' },
        moves: `d4 d5 c4 c6 {<d5 is attacked:c4!d5>. Which pawn move props it up without blocking <the c8 bishop:@c8>? | Black supports <d5:c6+d5> without shutting in <the c8 bishop:@c8>. | It is the same idea as in the Caro-Kann.}
        Nf3 {Which developing move can White make before deciding where <the other knight:@b1> goes? | White brings out the kingside knight first and waits to see how Black sets up. | }
        Nf6 {Which developing move keeps an eye on <e4:@e4>? | The knight <covers e4:f6+e4>, so White cannot push the e-pawn there. | }
        Nc3 {Which developing move adds pressure to <d5:@d5>? | <The knight joins the c4 pawn against d5:c3!d5,c4!d5>. | }
        dxc4 {White has not protected <c4:!c4>. What can Black do? | Black takes <the loose pawn:@c4> now, while White has no quick way to take it back. | Now Black threatens to keep it <with b5:b7-b5,b5+c4>.}
        a4 {Black wants to hold the pawn <with b5:b7-b5,b5+c4>. How can White stop that? | White <covers b5:a4+b5>, so Black cannot hold <c4:@c4> with <...b5:b7-b5>. | White can win <c4:@c4> back once <e3:e2-e3> opens <the bishop:f1~c4>.}
        Bf5 {<e6:@e6> is coming soon. Which piece should get out first? | Black brings the bishop out before <...e6:e7-e6> shuts it in. | It <covers e4:f5+e4>, the square White wants most.}
        e3 {<c4:!c4> is still to be won back. Which quiet pawn move helps a piece get to it? | White opens a way for <the bishop to take on c4:f1-c4>. | }
        e6 {<The light bishop is outside:@f5>, so its diagonal can now be closed. Which pawn move frees the other bishop? | The pawn <covers d5:e6+d5> and lets <the f8 bishop out:f8-b4>. | From <b4:@b4> that bishop can later <pin the c3 knight:f8-b4,b4^e1,@c3>.}
        Bxc4 {Which piece takes <the pawn back on c4:!c4>? | The bishop gets the pawn back and now <aims at e6:c4!e6>. | Next White wants to push <e4:e3-e4>.}
        Bb4 {<The c3 knight fights for e4:c3+e4>. Which developing move stops it? | Black <pins the c3 knight to the king:b4^e1,@c3>, so <e4:@e4> is harder for White to reach. | <The f5 bishop and the f6 knight also watch e4:f5+e4,f6+e4>.}
        O-O {<The knight is pinned to the king:b4^e1>. Which move breaks the pin without giving anything up? | White takes <the king to g1:@g1>, off <the bishop’s diagonal:b4-c3>. | }`,
        plan: { w: 'Prepare <e4:@e4> <with Qe2:d1-e2>. Once <the pawn reaches e4:e3-e4,e4!f5>, it attacks <the f5 bishop:@f5>, and that bishop must move.', b: '<Castle:e8-g8> and <hold e4 with bishop and knight:f5+e4,f6+e4>. Later, break <with c5:c6-c5>.' } },
    ],
  },
];
