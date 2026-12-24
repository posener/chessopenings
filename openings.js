// The repertoire. After each move: {the problem before the move | why the move solves it}.
// Notes are written about White and Black, never "you", because every line can be learned from either side.
// A note is needed once for each position; other lines that reach the same position by any order share it.
//
// <words:marks> ties words to a drawing. Marks, separated by commas:
//   f3!e5  the piece on f3 attacks e5        c6+e5  the piece on c6 protects or controls e5
//   b5^e8  b5 looks at e8 through one piece  f1-c4  a piece could go there (f1-c4-b3 for a route)
//   c8~f5  the same, with something in the way for now
//   @d4    an important square               !f7    a weak or loose square
// The problem is checked against the position before the move, the reason against the position after it,
// and the plan against the final position. Run node check.js after any change.
//
// key: where progress is stored for each colour. Keep these stable. A colour without a key is not offered.
globalThis.OPENINGS = [
  {
    name: 'Italian Game', first: '1.e4 e5 2.Nf3 Nc6 3.Bc4',
    white: 'White brings the pieces out fast and points them at f7, the one square only Black’s king protects. Then c3 and d4 build a big centre.',
    black: 'Black matches White move for move, puts pressure on e4, and makes White spend time defending instead of attacking.',
    lines: [
      { name: 'Quiet main line', key: { w: 'it-quiet', b: 'e5-ital' },
        moves: `e4 {The whole fight is about <the four centre squares:@d4,@e4,@d5,@e5>. Which pawn move gains space and opens the most lines? | The pawn <controls d5 and f5:e4+d5,e4+f5> and opens the way for <the bishop:f1-c4> and <the queen:d1-h5>.}
        e5 {White has a pawn in <the centre:@d4,@e4,@d5,@e5>. Black needs a share of it too. | The pawn <covers d4 and f4:e5+d4,e5+f4> and opens the way for <the bishop:f8-c5> and <the queen:d8-h4>.}
        Nf3 {<The e5 pawn:!e5> has no protector. Bring out a piece that attacks it. | The knight <attacks e5:f3!e5>, so Black has to answer. It also <controls d4:f3+d4>, and White is one step closer to <castling:e1~g1>.}
        Nc6 {<e5 is under attack:f3!e5>. Protect it with a piece that you want to develop anyway. | The knight <protects e5:c6+e5> and <controls d4:c6+d4>.}
        Bc4 {Which square is weakest in Black's camp? <Only the king protects f7:e8+f7>. | The bishop <aims at f7:c4!f7> and <controls d5:c4+d5>, so it is hard for Black to play d5. White can now <castle:e1-g1>.}
        Bc5 {White has the same weak point: <only the king protects f2:e1+f2>. | The bishop <aims at f2:c5!f2> and <makes d4 harder to play:c5+d4>. | Black may also play 3...Be7 here. Then White can take the centre with 4.d4.}
        c3 {White wants a pawn on d4, but <Black covers that square three times:c5+d4,c6+d4,e5+d4>. Prepare it first. | The pawn <supports d4:c3+d4>. If White later <plays d4:d2-d4> and <Black takes:e5~d4>, then <cxd4:c3~d4> keeps a full <centre:@d4,@e4,@d5,@e5>. The bishop also gets <a retreat square on c2:c4-b3-c2>. | White may also try 4.b4, the Evans Gambit. Take the pawn with 4...Bxb4, and after 5.c3 step back with 5...Ba5.}
        Nf6 {White just spent a move on <a pawn:@c3>. Develop, and make it a threat. | The knight <attacks e4:f6!e4>, and <nothing protects that pawn:!e4>. So 5.d4 is not ready yet: after 5...exd4, 6.cxd4 <Bb4+:c5-b4> is check, and e4 is still loose.}
        d3 {<e4 is attacked and has no protector:f6!e4>. Protect it without blocking any piece. | The pawn <protects e4:d3+e4> and opens the way for <the other bishop:c1-g5>. <The push to d4:d3-d4> can still come later. The slow build-up gave this line its name: the very quiet game. | If White plays 5.d4 instead, take with 5...exd4, and after 6.cxd4 give check with 6...Bb4+.}
        d6 {Black wants a firm <centre:@d4,@e4,@d5,@e5>, and <one bishop is still shut in:@c8>. | The pawn <protects e5:d6+e5> and <the c5 bishop:d6+c5>, and opens the way for <the c8 bishop:c8-g4>.}
        O-O {<The centre:@d4,@e4,@d5,@e5> may open soon, and <the white king:@e1> is still in the middle. | <The king hides behind three pawns:@g1,@f2,@g2,@h2>, and <the rook can move to e1:f1-e1> to support e4.}
        O-O {Black has the same worry: <the king:@e8> is still in the middle. | The king is safe in the corner, and <f7 now has two protectors:f8+f7,g8+f7> instead of one.}
        Re1 {White still wants <d4:@d4>. But the moment <the d3 pawn:@d3> moves, <e4:@e4> loses its protector. | The rook <protects e4 from behind:e1+e4>. Now White threatens 8.d4, which attacks <the c5 bishop:@c5>.}
        a6 {When White plays <d4:d3-d4>, <the c5 bishop:@c5> will be attacked. Give it a safe square to go back to. | The pawn frees a7 for the bishop, so it can <step back there and stay on the same diagonal:c5-a7>. The pawn also <covers b5:a6+b5>, so 8.Bb5 would now lose the bishop to 8...axb5.}
        Bb3 {Black can chase <the c4 bishop:@c4> with <the knight:c6-a5> or <the b-pawn:b7-b5>. | The bishop steps back before it is attacked and still <aims at f7:b3!f7>. If 8...Na5 attacks it, it can slide back with 9.Bc2.}
        Ba7 {<d4:d3-d4> would attack <the bishop:@c5>. Move it before that happens. | On a7 no white pawn can attack it, and it still <aims at f2:a7!f2>.}
        h3 {Before opening <the centre:@d4,@e4,@d5,@e5>, stop <Black's bishop from pinning the f3 knight to the queen:c8-g4>. | The pawn <covers g4:h3+g4>, so no black piece can settle there: 9...Bg4 would lose the bishop to 10.hxg4. <The king also gets an escape square on h2:@h2>. Now White can prepare <d4:@d4> in peace.}`,
        plan: { w: 'Bring <the last knight to g3 by way of d2 and f1:b1-d2-f1-g3>, then open the centre <with d4:d3-d4>.', b: 'Trade off White\'s strong bishop <with Be6:c8-e6>, put <a rook on e8:f8-e8>, and play <d5:d6-d5> when it is safe.' } },
      { name: 'Two Knights: the f7 attack', key: { w: 'it-knights', b: 'it-knights~b' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 {Black does not have to copy White. <The e4 pawn:!e4> has no protector. | The knight <attacks e4:f6!e4>. The cost: it blocks <the queen's line to g5:d8~g5>, so White's knight can jump there.}
        Ng5 {<f7 is attacked once:c4!f7> and <only the king protects it:e8+f7>. What if a second piece joins in? | Now <two pieces attack f7:c4!f7,g5!f7> and <only one protects it:e8+f7>, so White threatens 5.Nxf7, which attacks the queen and a rook. Moving the same piece twice this early is usually wrong, but here it creates a real threat. | If White plays 4.d3 instead, develop with 4...Bc5. Against 4.d4, take with 4...exd4.}
        d5 {<f7 is attacked twice:c4!f7,g5!f7>. Protecting it with 4...Qe7 is not enough: 5.Bxf7+ wins the pawn with check. Cut one of the lines instead. | The pawn <stands in the bishop's way:@d5> and <attacks it:d5!c4>. It also frees <the c8 bishop:c8-g4>.}
        exd5 {<The d5 pawn:@d5> blocks the bishop and <attacks it:d5!c4>. Remove it. | White is a pawn up. But the pawn on d5 now <blocks White's own bishop:@d5>, and Black gets time to attack.}
        Na5 {Taking back with 5...Nxd5 looks natural, but 6.Nxf7 <Kxf7:e8~f7> drags the king into the open. Black has a stronger move. | The knight <attacks the bishop:a5!c4>. A knight on the edge is usually badly placed, but here it gains time by chasing the bishop. | Black can also try 5...Nd4, which you meet with 6.c3, or 5...b5, which you meet with 6.Bf1.}
        Bb5+ {<The bishop is attacked:a5!c4>. Move it so that Black loses time too. | The bishop gives <check:b5!e8>, so Black has to answer that first. White does not fall behind in development.}
        c6 {Black is in <check:b5!e8>. Block it with something useful. | The pawn blocks the check and <attacks the bishop:c6!b5>. Black is happy to open lines, because Black's pieces are coming out faster.}
        dxc6 {<White's d5 pawn:@d5> is under attack, and so is <the bishop:c6!b5>. Use <the pawn:@d5> before it is lost. | White takes, and the pawn <attacks b7:c6!b7>. After Black takes back, White is still one pawn ahead.}
        bxc6 {Take back in the way that also attacks <the bishop:@b5> again. | The pawn <attacks the bishop once more:c6!b5>, and <the b-file opens for the rook:a8-b8>. Each attack on the bishop gains Black a move.}
        Be2 {<The bishop is attacked again:c6!b5>. Find a quiet square that also helps <the king:@e1>. | From e2 it backs up <f3:e2+f3>, where the g5 knight can retreat, covers <g4:e2+g4>, and lets White <castle:e1-g1> next.}
        h6 {<White's knight on g5:@g5> has no support. How can Black gain a move? | The pawn <attacks it:h6!g5>. Every time White has to move the same piece again, Black gets further ahead in development.}
        Nf3 {<The knight is attacked:h6!g5>. Where is it useful? | Back on f3 it <attacks the e5 pawn:f3!e5>.}
        e4 {<The e5 pawn is attacked:f3!e5>. <A pawn:@e5> can step forward instead of being protected. | It moves out of the way and <attacks the knight:e4!f3>. Answering a threat with a threat is the main idea of this line. The pawn also takes space near <White's king:@e1>.}
        Ne5 {<The knight is attacked:e4!f3>. Going back would let Black take over the game. | It jumps into the centre and <attacks c6 and f7:e5!c6,e5!f7>. <Black's own knight:@f6> blocks <the f-pawn:@f7>, so that pawn cannot chase it away.}`,
        plan: { w: 'White is a pawn up. Hold the centre <with d4:d2-d4>, <castle:e1-g1>, and trade pieces: the fewer pieces on the board, the more the extra pawn counts.', b: 'Black\'s pieces are out faster, and that is worth the pawn. Attack <the e5 knight:@e5> <with Bd6:f8-d6>, <castle:e8~g8>, and point your pieces at White\'s king.' } },
      { name: 'Fried Liver: punishing 5...Nxd5', key: { w: 'it-liver' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 {Black wants <the pawn on d5:!d5> back. | It looks natural, but it is a mistake. The knight now stands <where the bishop attacks it:c4!d5>, and <f7 is still weak:g5!f7>. White has a strong reply.}
        Nxf7 {<f7 is attacked:g5!f7> and <only the king protects it:e8+f7>. What if <the king:@e8> is forced to take there? | The knight <attacks the queen and a rook at once:f7!d8,f7!h8>. Black's best is to <take it with the king:e8-f7>, and that is what White wants.}
        Kxf7 {<Queen and rook are both attacked:f7!d8,f7!h8>, so the knight must go. | Black <wins a knight:@f7>. But the king has left its shelter, and <only the d5 knight blocks the bishop's line to it:c4^f7>.}
        Qf3+ {<The knight on d5:@d5> is all that stands <between bishop and king:c4^f7>. Attack it with check. | The queen gives <check:f3!f7> and <attacks the knight a second time:f3!d5,c4!d5>.}
        Ke6 {The king is in <check:f3!f7>, and <the knight is attacked twice:f3!d5,c4!d5>. If the king steps back with 7...Ke8, 8.Bxd5 wins the knight. | The king walks forward, because only from there can it <protect the knight:e6+d5>.}
        Nc3 {<The d5 knight:@d5> <cannot move:c4^e6>, because the bishop would then hit the king. A pinned piece is easy to attack. | Count on d5: <three attackers:c3!d5,c4!d5,f3!d5> against <two protectors:e6+d5,d8+d5>. So White threatens to win the knight with 9.Bxd5+.}`,
        plan: { w: 'There is no need to rush. Open the centre <with d4:d2-d4>, <castle:e1-g1>, and bring a rook to the e-file, <where Black\'s king stands:@e6>.' } },
      { name: 'Traxler: meeting 4...Bc5', key: { w: 'it-traxler' },
        moves: `e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 {<f7 is attacked twice:c4!f7,g5!f7>. Black can block, or ignore it and hit back. | Black lets f7 go and <aims at f2:c5!f2> instead. If 5.Nxf7, Black answers 5...Bxf2+. It is a sharp line with risks for both sides.}
        Bxf7+ {White can take on <f7:@f7> with the knight or the bishop. Which one is safe, with <f2 under attack:c5!f2>? | The bishop takes with <check:f7!e8>, so Black has no time to attack <f2:@f2>. <Black's king:@e8> will also lose the right to castle.}
        Ke7 {The king is in <check:f7!e8>, and it cannot take, because <the knight protects the bishop:g5+f7>. | The king steps forward and <attacks the bishop:e7!f7>. The price is that Black can no longer castle.}
        Bb3 {White has won a pawn. Now keep it, and bring <the bishop:@f7> to safety. | The bishop is safe and still <watches f7:b3+f7>. White has an extra pawn and <the safer king:@e1>.}
        Rf8 {Black is a pawn down and needs active pieces. <The f-pawn is gone:@f7>, so the f-file is open. | The rook <looks down the file at f2:f8^f2>, through <Black's own knight:@f6>. When the knight moves, the rook attacks f2.}
        O-O {<Black is lining up against f2:c5!f2,f8^f2>. Get <the king:@e1> out of <the centre:@d4,@e4,@d5,@e5>. | The rook and the king now both <protect f2:f1+f2,g1+f2>, so Black's attack has nothing to hit.}`,
        plan: { w: 'Develop calmly <with d3:d2-d3> and <Nc3:b1-c3>. You keep the extra pawn, and Black\'s king stays exposed.' } },
    ],
  },
  {
    name: 'Other 1.e4 e5 openings', first: 'Ruy Lopez, Scotch, King’s Gambit, Vienna, Petrov, Philidor',
    white: 'White goes after the e5 pawn, directly or by removing what protects it, and tries to get d4 in.',
    black: 'Black protects e5 or hits back at e4, develops quickly, and gives a pawn back when that frees the pieces.',
    lines: [
      { name: 'Ruy Lopez', key: { w: 'e5-ruy~w', b: 'e5-ruy' },
        moves: `e4 e5 Nf3 Nc6 Bb5 {<e5:!e5> is held by <one knight:c6+e5>. Put pressure on the protector. | The bishop <attacks the knight:b5!c6>. If that knight ever leaves, <nothing protects e5:f3!e5>. This opening is more than four hundred years old and still one of the most popular.}
        a6 {White's bishop <attacks the knight:b5!c6>. Make the bishop decide right away. | The pawn <attacks the bishop:a6!b5>. If 4.Bxc6, Black plays 4...dxc6 and has <both bishops:@c8,@f8>. If White then plays 5.Nxe5, 5...Qd4 attacks <the knight and the e4 pawn:@e5,@e4> at once, and after 6.Nf3 Qxe4+, Black has the pawn back. | If Black plays 3...Nf6 instead, the answer is 4.O-O. Against 3...Bc5, play 4.c3 and then d4.}
        Ba4 {<The bishop is attacked:a6!b5>. Move it, but keep the pressure. | It steps back along the same diagonal and still <attacks the knight:a4!c6>.}
        Nf6 {<The e4 pawn:!e4> has no protector. | The knight <attacks e4:f6!e4> and clears the way to <castle:e8~g8>.}
        O-O {<e4 is attacked:f6!e4>. But if Black takes it, the e-file opens right in front of <Black's king:@e8>. | White leaves the pawn hanging on purpose. If 5...Nxe4, 6.Re1 attacks the knight, and after 6...Nc5 7.Bxc6 dxc6 8.Nxe5, White wins the pawn back.}
        Be7 {The e-file can open at any moment, and <the king:@e8> is still standing on it. | <The bishop shields the king:@e7,@e8>, and Black can <castle:e8-g8> next. e7 is a modest square, but a safe one. | If Black takes the pawn with 5...Nxe4 instead, play 6.d4. After 6...b5 7.Bb3 and 7...d5, 8.dxe5 gives you the pawn back.}
        Re1 {<e4 is still attacked:f6!e4>. Now it needs a real protector. | The rook <protects e4:e1+e4>, and that makes a threat: 7.Bxc6 <dxc6:d7~c6>, and then 8.Nxe5 wins a pawn. Now 8...Qd4 does not win it back, because <e4 is protected:e1+e4>.}
        b5 {White threatens 7.Bxc6 <dxc6:d7~c6>, and then 8.Nxe5 wins a pawn. Stop it. | The pawn <attacks the bishop:b5!a4> and breaks <its line to the knight:a4^c6>. It also takes space on the queenside.}
        Bb3 {<The bishop is attacked:b5!a4>. Is there another good diagonal for it? | It moves over and <aims at f7:b3!f7>. This bishop is White's best piece in the Ruy Lopez, so White keeps it.}
        d6 {<e5 is attacked:f3!e5> and only a knight holds it. <The c8 bishop:@c8> is shut in too. | The pawn <protects e5:d6+e5> and frees <the bishop:c8-g4>. A pawn is a steadier protector than a knight: it cannot be chased away.}
        c3 {White wants to play <d4:@d4>. Also, <Na5:c6-a5> would attack <the bishop:@b3>, which needs a square to go to. | One pawn move does both. It <supports d4:c3+d4> and opens <a retreat square on c2:b3-c2>. It also keeps Black's knight out of <b4 and d4:c3+b4,c3+d4>: after 8...Nb4 or 8...Nd4, the pawn would take it.}
        O-O {White is about to open the centre <with d4:d2-d4>. <The king:@e8> should leave first. | The king is safe in the corner, and <f7 now has two protectors:f8+f7,g8+f7>.}
        h3 {White wants <d4:@d4>, but <a bishop on g4:c8-g4> would pin <the f3 knight:@f3>, which supports it, to <the queen:@d1>. | The pawn <covers g4:h3+g4>, so Black can no longer pin <the knight:@f3> to <the queen:@d1> with 9...Bg4, because 10.hxg4 would take the bishop. Now <d4:d2-d4> can come with full support.}
        Na5 {<White's best piece is the b3 bishop:b3!f7>. | The knight <attacks it:a5!b3> and clears the way for <the c-pawn:c7-c5>. The knight will not stay on the edge for long.}
        Bc2 {<The bishop is attacked:a5!b3>. White wants to keep it. | It steps back and <protects e4:c2+e4>. Behind that pawn it also <lines up with h7:c2^h7>, next to <Black's king:@g8>. Once the e4 pawn moves forward or is traded, the bishop attacks h7.}
        c5 {Black needs space and more control of <d4:@d4>. | Now <two pawns cover d4:c5+d4,e5+d4>, and <the queen gets a good square on c7:d8-c7>. Strong players have used this set-up for over a hundred years.}`,
        plan: { w: 'Open the centre <with d4:d2-d4>, then bring <the b1 knight to the kingside by way of d2 and f1:b1~d2~f1~g3>.', b: 'Support e5 with <the queen on c7:d8-c7>, keep <your grip on d4:c5+d4,e5+d4>, and use your queenside space.' } },
      { name: 'Scotch', key: { w: 'e5-scotch~w', b: 'e5-scotch' },
        moves: `e4 e5 Nf3 Nc6 d4 {White can open <the centre:@d4,@e4,@d5,@e5> right away. | The pawn <attacks e5:d4!e5> and frees <the bishop:c1-g5>.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:c6+e5>. White threatens to win it with 4.dxe5. | Black takes before being taken. White will take back, so nobody stays a pawn up for long.}
        Nxd4 {White gave up <a pawn:@d4> for a moment. Take back with a piece that likes <the centre:@d4,@e4,@d5,@e5>. | The knight <controls b5 and f5:d4+b5,d4+f5>. White now has <the only pawn in the centre:@e4>, which is the point of this opening. | If White plays 4.Bc4 instead, develop with 4...Nf6.}
        Bc5 {<The d4 knight:@d4> is <protected only by the queen:d1+d4>. Put pressure on it while you develop. | Now <two pieces attack it:c5!d4,c6!d4>, so the bishop comes out with a threat to win that knight. | If Black plays 4...Nf6 instead, take the knight with 5.Nxc6 bxc6 and then push 6.e5.}
        Be3 {<The knight is attacked twice:c5!d4,c6!d4> and <protected once:d1+d4>. | The bishop is a <second protector:e3+d4>. It also makes a threat: 6.Nxc6 <bxc6:b7~c6>, and 7.Bxc5 wins a bishop.}
        Qf6 {<d4:@d4> is balanced, two against two. Can Black add one more? | A <third attacker:f6!d4,c5!d4,c6!d4>. The queen also <protects the c6 knight:f6+c6>. An early queen move is usually wrong, but this one makes a threat: 6...Bxd4, 7.Bxd4 <Nxd4:c6-d4> wins a piece.}
        c3 {<Three pieces attack d4:f6!d4,c5!d4,c6!d4>, and only two protect it. | The pawn is the <third protector:c3+d4,e3+d4,d1+d4>. Three against three: balanced again. It also <covers b4:c3+b4>, so 6...Nb4 would now lose the knight to 7.cxb4.}
        Nge7 {The queen took <the knight's usual square, f6:g8~f6>. It still has to come out somewhere. | From e7 it <protects the other knight:e7+c6> and lets Black <castle:e8-g8>.}
        Bc4 {White's <d4:@d4> is holding. Now <the f1 bishop:@f1> and <the king:@e1> need attention. | The bishop <aims at f7:c4!f7>, and White can <castle:e1-g1>.}
        Ne5 {<The bishop on c4:!c4> has no protector. | The knight <attacks it:e5!c4> from a strong central square, and <the queen protects the knight:f6+e5>.}
        Be2 {<The bishop is attacked:e5!c4>. Where does it help <the king:@e1>? | It <covers f3 and g4:e2+f3,e2+g4>, so 8...Nf3+ or 8...Ng4 would lose <the knight:@e5>. White will <castle:e1-g1> next.}
        Qg6 {White is about to <castle:e1-g1>. Find a target first. | The queen <attacks e4 and g2 together:g6!e4,g6!g2>. White has to deal with both threats.}`,
        plan: { w: '<Castle:e1-g1>, even if Black then plays 9...Qxe4. White chases the queen with 10.Nd2, and the time gained is worth more than the pawn.', b: '<Castle:e8-g8> first and support the knight <with d6:d7-d6>. Taking the pawn <with Qxe4:g6-e4> too early loses time, because <Nd2:b1-d2> chases the queen.' } },
      { name: 'King’s Gambit', key: { w: 'e5-kg~w', b: 'e5-kg' },
        moves: `e4 e5 f4 {<Black's e5 pawn:@e5> holds the centre. Can White pull it away? | The pawn <attacks e5:f4!e5>. If Black takes, White gets <the centre:@d4,@e4,@d5,@e5> and <an open f-file:@f3,@f4,@f5,@f6>. The price is that <White's king loses some of its cover:!f2>. The King's Gambit is one of the oldest and sharpest openings.}
        exf4 {<e5 is attacked:f4!e5>, and the attacker is a free pawn. | Black takes it, and now Black's queen can <give check on h4:d8-h4>. | Black can also decline with 2...Bc5. Then do not take on e5: 3.fxe5 loses to 3...Qh4+. Against 2...d5, take with 3.exd5.}
        Nf3 {Black threatens 3...Qh4+, and White's king would have to walk out <to e2:e1-e2>. | The knight <covers h4:f3+h4> and <d4:f3+d4>. It develops a piece and stops the check. | If White plays 3.Bc4 instead, strike back with 3...d5 as well.}
        d5 {Black is a pawn up but has no piece out yet. Give something back to free your pieces. | The pawn <attacks e4:d5!e4> and frees <the bishop:c8-g4>. Giving a pawn back to develop quickly is a reliable way to meet a gambit.}
        exd5 {<e4 is attacked:d5!e4>. | White takes. <The e-file opens:@e3,@e4,@e5,@e6>, so both kings have to be careful.}
        Nf6 {<The pawn on d5:!d5> is loose. But after 4...Qxd5, 5.Nc3 would chase the queen around the board. | The knight develops and <attacks d5:f6!d5>. A knight can take the pawn without being chased around like the queen.}
        Bc4 {<d5 is attacked twice:f6!d5,d8!d5> and nothing protects it. | The bishop <protects d5:c4+d5> and clears the way to <castle:e1-g1>.}
        Nxd5 {d5 has <two attackers:f6!d5,d8!d5> against <one protector:c4+d5>. | Black takes the d-pawn and is a pawn up again. The knight also <protects f4:d5+f4>, the gambit pawn White wants back.}
        O-O {The e-file is open and <the king:@e1> is standing on it. | <The king leaves the open file:@g1>, and <the rook lines up against the f4 pawn:f1^f4> behind <the knight:@f3>.}
        Be7 {Now <Black's king:@e8> is the one on the open file. | <The bishop closes the file:@e7>, and Black can <castle:e8-g8> next.}
        Bxd5 {One knight does a lot for Black: it <holds f4:d5+f4>. | <White trades the bishop:@d5> for it, and <f4 loses a protector:!f4>. Giving a bishop to remove a key defender is a fair trade.}
        Qxd5 {Take back, or Black is a piece down. | <The queen:@d5> is in the centre early, where she can be attacked. In return, Black keeps <both bishops:@c8,@e7>.}
        Nc3 {<Black's queen:@d5> is out early. Develop by attacking her. | The knight <attacks the queen:c3!d5>, so White develops and gains a move.}
        Qd8 {<The queen is attacked:c3!d5>. Is there anything for her to do out there? | She goes home. It loses a move, but Black has no weak spots, so the position stays solid.}
        d4 {White needs <the c1 bishop:@c1> in the game. | The pawn grabs <the centre:@d4,@e4,@d5,@e5>, and the bishop now <attacks f4:c1!f4>. White threatens to win the gambit pawn back with 10.Bxf4.}
        O-O {<f4 is going to fall:c1!f4>. Use the time for <the king:@e8>. | <The king is safe:@g8>. White will play 10.Bxf4, and material will be level. The position is balanced.}`,
        plan: { w: 'Take back <the f4 pawn:c1-f4>, then use the open e-file <with the rook:f1-e1>.', b: 'Let <f4:@f4> go. Develop <the bishop to g4:c8-g4> and <the knight to c6:b8-c6>, and put pressure on <d4:@d4>.' } },
      { name: 'Vienna Gambit', key: { w: 'e5-vienna~w', b: 'e5-vienna' },
        moves: `e4 e5 Nc3 {White wants to play <f4:@f4>, but first <the e4 pawn:!e4> should be safe. | The knight <protects e4:c3+e4> and <covers d5:c3+d5>. It gets f4 ready: a King's Gambit in which e4 is already protected.}
        Nf6 {Black wants to push <d5:@d5>, and needs support for it. | The knight <supports d5:f6+d5> and <attacks e4:f6!e4>. | If Black plays 2...Nc6 instead, simply develop with 3.Bc4.}
        f4 {<e4 is protected:c3+e4>, so White can afford to attack. | The pawn <attacks e5:f4!e5> and aims to open the f-file. | If White plays 3.Bc4 instead, a safe reply is 3...Nc6.}
        d5 {If 3...exf4, 4.e5 attacks <the knight:@f6>. Strike in <the centre:@d4,@e4,@d5,@e5> instead. | Now <e4 is attacked twice:d5!e4,f6!e4>, and <the c8 bishop is free:c8-g4>. The best answer to an attack on the side is to hit back in the centre.}
        fxe5 {<e5 can be taken:f4!e5>, and that hits something. | The pawn <attacks the knight:e5!f6>, and the knight has to move.}
        Nxe4 {<The knight is attacked:e5!f6>. Forward is better than back. | It lands in the centre, <protected by the pawn:d5+e4>, and <attacks c3:e4!c3>. It is now Black's best piece.}
        Nf3 {<White's f-pawn is gone:@f2>, so Black threatens 5...Qh4+. After 6.g3, 6...Nxg3 takes a pawn and attacks <the rook:@h1>. | The knight <protects e5:f3+e5> and <covers h4:f3+h4>. As in the King's Gambit, this stops the check: 5...Qh4+ would now lose the queen to 6.Nxh4.}
        Be7 {<Black's king:@e8> should leave <the centre:@d4,@e4,@d5,@e5>. | The last kingside piece comes out, and Black can <castle:e8-g8>.}
        d4 {<The e5 pawn:@e5> is White's most important pawn. Support it. | The pawn <protects e5:d4+e5> and frees <the bishop:c1-f4>.}
        O-O {One move makes <the king:@e8> safe. | <The king is safe:@g8> and <the knight on e4:@e4> is strong. Black has a good game.}`,
        plan: { w: 'Challenge the knight <with Bd3:f1-d3>, then <castle:e1~g1>.', b: 'Keep or trade <the e4 knight:@e4>, then attack White\'s centre <with c5:c7-c5> or <f6:f7-f6>.' } },
      { name: 'Stopping Scholar’s Mate', key: { b: 'e5-scholar' },
        moves: `e4 e5 Qh5 {White hopes for a fast checkmate on <f7:@f7>. | The queen <attacks e5:h5!e5> and <aims at f7:h5!f7>. But <a queen out this early:@h5> can be chased. | White may also start with 2.Bc4. Then 2...Nf6 stops the queen from coming to h5.}
        Nc6 {<Two pawns are attacked:h5!e5,h5!f7>. <The king protects f7:e8+f7>, but <nothing protects e5:!e5>. | The knight <protects e5:c6+e5> and develops. White's idea is a simple trap, not a strong attack.}
        Bc4 {White needs a second attacker on <f7:h5!f7>. | Now <two pieces attack f7:h5!f7,c4!f7>. The threat is 4.Qxf7, checkmate. That would end the game in four moves.}
        g6 {White threatens <mate on f7:h5!f7,c4!f7>. Block it, and gain time doing it. Careful: 3...Nf6 attacks the queen too, but it allows 4.Qxf7, checkmate. | The pawn closes the queen's line and <attacks her:g6!h5>. Black defends and gains time.}
        Qf3 {<The queen is attacked:g6!h5>. White looks for another way to <f7:@f7>. | The same mate threat from a new angle: <queen and bishop both attack f7:f3!f7,c4!f7>, so 5.Qxf7 would be checkmate.}
        Nf6 {<The mate threat is back:f3!f7,c4!f7>: White wants 5.Qxf7, checkmate. Block the line again, with a useful piece. | The knight <blocks the queen's line to f7:f3~f7> and develops. White has moved <the queen:@f3> twice and has nothing to show for it.}
        Ne2 {Black would like to play <Nd4:c6-d4> and attack <the queen:@f3>. | The knight <covers d4:e2+d4>. It stands awkwardly, because the queen is on <its natural square, f3:@f3>.}
        Bg7 {<The g-pawn moved:@g6>, so <the dark squares near the king:!f6,!h6> need a guard. | The bishop <guards f6 and h6:g7+f6,g7+h6> and lets Black <castle:e8-g8>. On the long diagonal it also protects the king.}
        d3 {White's <c1 bishop:@c1> has no way out. | The pawn frees it <toward g5:c1-g5> and <protects e4:d3+e4>.}
        d6 {<Black's c8 bishop:@c8> is the last piece shut in. | The pawn opens the bishop's line, and soon <Bg4 can attack the queen:c8-g4>.}`,
        plan: { b: 'Chase the queen <with Bg4:c8-g4> and the bishop <with Na5:c6-a5>. White moves the same two pieces again and again while Black develops.' } },
      { name: 'Petrov', key: { w: 'it-petrov', b: 'it-petrov~b' },
        moves: `e4 e5 Nf3 Nf6 {<e5 is attacked:f3!e5>. Instead of protecting it, can Black attack too? | The knight <attacks e4:f6!e4>. If White takes on e5, Black can win <the e4 pawn:f6-e4> in return. This defence is known for being very hard to beat.}
        Nxe5 {<Neither e-pawn is protected:!e4,!e5>, and it is White's turn. | White takes first, and the knight also <attacks f7:e5!f7>. | If White plays 3.d4 instead, take with 3...Nxe4. Against 3.Nc3, 3...Nc6 is solid.}
        d6 {Taking <e4:@e4> at once with 3...Nxe4 walks into a trap: 4.Qe2 attacks the knight, and if 4...Nf6, then 5.Nc6+ is check from the queen on e2 and wins <Black's queen:@d8>. | First the pawn <chases the knight away:d6!e5>. Once it has moved, Black can take <e4:@e4> safely.}
        Nf3 {<The knight is attacked:d6!e5>. The sacrifice 4.Nxf7 is a gamble. Find a safe square. | It goes back and <covers d4 and e5:f3+d4,f3+e5>, but <nothing protects e4:!e4>, so Black can now win the pawn back.}
        Nxe4 {<The e4 pawn:!e4> has no protector. The trap with <Qe2:d1-e2> is gone too, because White's knight has left <e5:@e5>. | Material is level again. <The knight:@e4> is active, but no other black piece is out to support it.}
        Nc3 {<The e4 knight:@e4> is Black's only developed piece. Challenge it. | The knight <attacks it:c3!e4>. White is happy to trade, because it opens lines for White's other pieces.}
        Nxc3 {<The knight is attacked:c3!e4>. Going back would lose time. | This is a fair trade, and Black keeps healthy pawns.}
        dxc3 {<Two pawns:@b2,@d2> can take back on <c3:@c3>. Which one frees more pieces? | Taking with the d-pawn opens lines for <the bishop:c1-g5> and <the queen:d1-d5> at once. White's c-pawns are doubled, but the pieces come out easily.}
        Be7 {The e-file is open, and <Black's king:@e8> is on it. | <The bishop shields the king:@e7,@e8>, <covers g5:e7+g5>, and lets Black <castle:e8-g8>.}
        Be3 {White is ahead in development. Keep it going, and get ready to <castle long:e1~c1>. | The bishop <controls d4 and c5:e3+d4,e3+c5> and leaves c1 free for the king.}
        O-O {Black is ready, so <the king:@e8> leaves <the centre:@d4,@e4,@d5,@e5>. | The king is safe for now. But White can castle the other way and push pawns at it.}
        Qd2 {One piece still stands between White's king and <castling long:e1~c1>: <the queen:@d1>. | She clears the back row and <supports the bishop:d2+e3>.}
        Nd7 {<Black's queenside pieces:@b8,@c8> are still at home. | The knight comes out. From d7 it can go to <f6 to guard the king:d7-f6>, or to <c5 to attack:d7-c5>.}
        O-O-O {<The d-file is open:@d3,@d4,@d5>. Can one move bring <the king:@e1> to safety and <a rook:@a1> to that file? | Yes. <The kings:@c1,@g8> are now on opposite sides, so both players push pawns at the other king. White's pieces are out sooner, so White's attack comes first.}`,
        plan: { w: 'You are ahead in development. Push <the h-pawn:h2-h4> toward Black\'s king.', b: 'Bring <the knight to f6:d7-f6>, trade pieces, and attack <the centre:@d4,@e4,@d5,@e5> <with c5:c7-c5>.' } },
      { name: 'Philidor', key: { w: 'it-philidor', b: 'it-philidor~b' },
        moves: `e4 e5 Nf3 d6 {<e5 is attacked:f3!e5>. The most solid protector is a pawn. | It <protects e5:d6+e5> and frees <one bishop:c8-g4>. The price is that <the other bishop:@f8> is shut in. Black's position is solid but has little space.}
        d4 {Black defended quietly. Use the time to grab <the centre:@d4,@e4,@d5,@e5>. | The pawn is a <second attacker of e5:d4!e5,f3!e5> and frees <the bishop:c1-g5>. | If White plays 3.Bc4 instead, reply 3...Be7.}
        exd4 {<e5 is attacked twice:d4!e5,f3!e5> and <protected once:d6+e5>. White threatens to win it: 4.dxe5 <dxe5:d6~e5>, 5.Nxe5. | Black takes before losing it. White gets more room, but Black has no weak spots.}
        Nxd4 {Take back with a piece that likes <the centre:@d4,@e4,@d5,@e5>. | The knight <controls b5 and f5:d4+b5,d4+f5>. White has more space, so Black will have to be patient.}
        Nf6 {<The e4 pawn:!e4> has no protector. | The knight develops and <attacks e4:f6!e4>.}
        Nc3 {<e4 is attacked:f6!e4>. Protect it with a developing move. | The knight <protects e4:c3+e4> and <covers d5:c3+d5>.}
        Be7 {<Black's king:@e8> wants to <castle:e8~g8>. | The bishop gets out of the way. e7 is a modest square, because <Black's own d6 pawn:@d6> closes the better diagonal.}
        Bf4 {<The d6 pawn:@d6> holds Black's position together. | The bishop <puts pressure on d6:f4!d6> and clears the way to <castle long:e1~c1>.}
        O-O {<The centre:@d4,@e4,@d5,@e5> is half open and <the king:@e8> is still in it. | <The king is safe:@g8>, and <the rook can come to e8:f8-e8>.}
        Qd2 {White wants to <castle long:e1~c1>. <The queen:@d1> is the last piece in the way. | She steps off the back row and <supports the bishop:d2+f4>.}
        c6 {White's knights could jump to <b5 and d5:d4-b5,c3-d5>. | One pawn <covers both squares:c6+b5,c6+d5>, and opens <a diagonal for the queen:d8-a5>.}
        O-O-O {Now <the king:@e1> and <a rook:@a1> can both move to useful places. | <The rook:@d1> lines up with <the d6 pawn:@d6>. <The kings:@c1,@g8> are on opposite sides, so both sides will push pawns at the other king.}`,
        plan: { w: 'Support <the centre:@d4,@e4,@d5,@e5> <with f3:f2-f3>, then push <the g-pawn:g2-g4> and <the h-pawn:h2-h4> at Black\'s king.', b: 'Push back on the other side <with b5:b7-b5> to chase <the c3 knight:@c3>, and open the centre <with d5:d6-d5>.' } },
    ],
  },
  {
    name: 'Sicilian Defence', first: '1.e4 c5 2.c3, the Alapin',
    white: 'White plays c3 to build a full centre with d4, and will take back with a pawn. It avoids most of the heavy Sicilian theory.',
    black: 'Black attacks the centre from the side, and strikes at e4 while White’s knight cannot use c3.',
    lines: [
      { name: 'Alapin with 2...d5', key: { w: 'sic-d5', b: 'sic-d5~b' },
        moves: `e4 c5 {White wants pawns on <e4 and d4:d2-d4>. Make the second one difficult, without copying. | The pawn <covers d4:c5+d4>. If 2.d4, Black plays 2...cxd4 and swaps <a side pawn:@c5> for <a centre pawn:@d4>, a good trade. This is the most popular answer to 1.e4.}
        c3 {White still wants <d4:@d4>, with a pawn ready to take back. | The pawn <supports d4:c3+d4>. The price is that it takes <c3:@c3>, the best square for <the b1 knight:b1~c3>, so a black queen in the centre cannot be chased from there. | White’s usual move is 2.Nf3. A good reply is 2...Nc6, and after 3.d4 cxd4 4.Nxd4, play 4...g6.}
        d5 {A queen in <the centre:@d4,@e4,@d5,@e5> usually gets chased by a knight from <c3:@c3>. But <a pawn is standing there:@c3>. | So Black can strike now. The pawn <attacks e4:d5!e4>, and when the queen takes back, no knight can chase her yet. | Against 2...e6 or 2...Nc6 instead, play 3.d4 and keep both centre pawns.}
        exd5 {<e4 is attacked:d5!e4>. | White takes, and <Black's queen:@d8> comes out to take back.}
        Qxd5 {Black is a pawn down until <d5:@d5> is taken. | <The queen:@d5> is strong in the centre, because <no knight can go to c3:b1~c3> to chase her. She also <presses on d4:d5+d4>.}
        d4 {White still wants a full <centre:@d4,@e4,@d5,@e5>. | The pawn <attacks c5:d4!c5> and frees <the bishop:c1-f4>.}
        Nf6 {Black needs to develop and <castle:e8~g8>. | The knight <supports the queen:f6+d5> and <covers e4:f6+e4>.}
        Nf3 {<d4 is under pressure:c5!d4,d5!d4>. Develop and support it. | Now <d4 is well protected:f3+d4,c3+d4,d1+d4>, and White is close to <castling:e1~g1>.}
        e6 {<The f8 bishop:@f8> has no way out. | The pawn opens its line and <supports the queen:e6+d5>.}
        Bd3 {<The f1 bishop:@f1> has to move before White can <castle:e1~g1>. Which diagonal is best? | From d3 it <aims at h7:d3!h7>, a pawn next to Black's king once it castles.}
        Nc6 {d4 is <attacked twice:c5!d4,d5!d4>. Add a third. | Now <d4 is attacked three times:c6!d4,c5!d4,d5!d4>.}
        O-O {<The centre:@d4,@e4,@d5,@e5> is about to open. First, <the king:@e1>. | <The king is safe:@g1>, so White is ready for the centre to open.}
        cxd4 {Black wants a clear target. | After the trade, White's pawn on <d4:@d4> has no pawns beside it. A lone pawn like this is called isolated. It gives space and open lines now, but it can become a weakness later.}
        cxd4 {<Black has a pawn on d4:!d4>. Take back and keep <the centre:@d4,@e4,@d5,@e5>. | Now <c3 is free for the knight:b1-c3>. And a trap is set: if 8...Nxd4, 9.Nxd4 <Qxd4:d5-d4>, then 10.Bb5+ is check, and <White's queen:d1~d4> takes Black's queen on d4.}
        Be7 {<d4:!d4> looks free, but 8...Nxd4, 9.Nxd4 <Qxd4:d5-d4> loses the queen: 10.Bb5+ is check, and <White's queen:d1~d4> takes on d4. So finish developing. | Black can <castle:e8-g8> next.}
        Nc3 {<The queen on d5:@d5> has stood in the centre for a long time. | Now the knight reaches c3 and <attacks her:c3!d5>. White gains a move.}`,
        plan: { w: 'The d4 pawn stands alone, so stay active: put <a rook on e1:f1-e1> and <a knight on e5:f3-e5>.', b: 'Move <the queen to d6:d5-d6> and <castle:e8-g8>. Put <a knight on d5:f6~d5> in front of the isolated pawn, then <attack it:c6!d4>.' } },
      { name: 'Alapin with 2...Nf6', key: { w: 'sic-nf6', b: 'sic-nf6~b' },
        moves: `e4 c5 c3 Nf6 {White's pawn is on <c3:@c3>, so <no knight can protect e4:b1~c3> from that square. | The knight <attacks e4:f6!e4>, and White has to answer right away. | Against 2...e6 or 2...Nc6 instead, play 3.d4 and keep both centre pawns.}
        e5 {<e4 is attacked:f6!e4>. Protecting it is passive. Push instead. | The pawn <attacks the knight:e5!f6> and gains space.}
        Nd5 {<The knight is attacked:e5!f6>. | It moves to <the centre:@d4,@e4,@d5,@e5>. If White chases it with 4.c4, the pawn leaves c3 and no longer <supports d4:c3+d4>.}
        d4 {Now build the full <centre:@d4,@e4,@d5,@e5>. | The pawn <attacks c5:d4!c5> and <supports e5:d4+e5>.}
        cxd4 {White's <centre:@d4,@e4,@d5,@e5> looks big. Challenge it before it is complete. | Black takes. White does not need to play 5.cxd4 right away: if 5...dxc3, White wins a free knight with 6.Qxd5.}
        Nf3 {<The d4 pawn:!d4> can be taken later. Which useful move can White make first? | White develops first. <d4 is attacked three times:c3!d4,f3!d4,d1!d4>, and 5...dxc3 still loses the knight to 6.Qxd5.}
        Nc6 {<e5:@e5> is the front pawn of White's centre. | The knight <attacks e5:c6!e5>.}
        cxd4 {Time to collect <d4:!d4>. | White has a broad centre, with <d4 protecting e5:d4+e5>. And <c3 is free:b1-c3> again for the knight.}
        d6 {A big <centre:@d4,@e4,@d5,@e5> needs constant support. Attack <its front pawn:@e5>. | Now <e5 is attacked twice:d6!e5,c6!e5>, and <the c8 bishop is free:c8-g4>.}
        Bc4 {Develop, and look for something to attack. | The bishop <attacks the d5 knight:c4!d5>, and White can <castle:e1-g1>.}
        Nb6 {<The knight is attacked:c4!d5>. | It moves and <attacks the bishop:b6!c4>.}
        Bb5 {<The bishop is attacked:b6!c4>, and <e5 is attacked twice:d6!e5,c6!e5>. Solve both at once. | The bishop pins <the c6 knight to the king:b5^e8>, so <that knight:@c6> cannot take on <e5:@e5>. One move solves both problems.}
        dxe5 {<The knight is pinned:b5^e8>, but the pawn can still take. | Black trades, and the queen now <attacks d4:d8!d4>.}
        Nxe5 {Take back with a piece that adds pressure. | The c6 knight is <attacked twice:e5!c6,b5!c6> and still <cannot move:b5^e8>. White threatens 10.Nxc6 <bxc6:b7~c6>, and 11.Bxc6+ attacks the king and <the a8 rook:@a8> at once.}`,
        plan: { w: '<Castle:e1-g1> and keep pressing on <c6:e5!c6,b5!c6>. White\'s pieces are more active.', b: 'Break the pin <with Bd7:c8-d7>, trade pieces, and then go after <the isolated d4 pawn:d8!d4>.' } },
    ],
  },
  {
    name: 'French, Scandinavian and Pirc', first: '1.e4 with 1...e6, 1...d5 or 1...d6',
    white: 'White takes the centre that Black offers, and then has to prove it can be held.',
    black: 'Black lets White have the centre for a moment, then attacks it with pawns and pieces.',
    lines: [
      { name: 'French, Advance', key: { w: 'french', b: 'french~b' },
        moves: `e4 e6 {Black wants to hit <e4:@e4> with <d5:@d5>, and be able to take back with a pawn. | The pawn <prepares d5:e6+d5>. The price is that <the c8 bishop:@c8> is locked in. It is the usual problem piece in the French.}
        d4 {Black left <the centre:@d4,@e4,@d5,@e5> open. Take it. | Two pawns <control four squares:d4+c5,d4+e5,e4+d5,e4+f5>, and <both bishops are free:@c1,@f1>.}
        d5 {White's <centre:@d4,@e4,@d5,@e5> is big. Attack it at once. | The pawn <attacks e4:d5!e4>. White has to decide what to do with it.}
        e5 {<e4 is attacked:d5!e4>. Trade, protect, or push past? | It pushes past, gains space and <takes f6 away from Black's knight:e5+f6>. <The c8 bishop:@c8> now sits behind <a wall of its own pawns:@e6,@d5>. | Against 3.Nc3, play 3...Nf6. Against 3.exd5, play 3...exd5. Your next move also answers 3.Nd2.}
        c5 {White's pawns form a chain: <d4 holds e5:d4+e5>. Where do you attack a chain? | At its base, the pawn that holds up the others. The pawn <attacks d4:c5!d4>: if <d4:@d4> falls, <e5:@e5> loses its support.}
        c3 {<d4, the base, is attacked:c5!d4>. | A pawn is the cheapest protector. <It holds d4:c3+d4>, so the pieces stay free for other jobs.}
        Nc6 {Keep piling up on <d4:@d4>. | The knight is a <second attacker:c6!d4,c5!d4>. Black's whole plan in this line is to attack <d4:@d4>.}
        Nf3 {<d4 is attacked twice:c6!d4,c5!d4>. | Now <knight, pawn and queen hold d4:f3+d4,c3+d4,d1+d4>. The knight also <guards e5:f3+e5>.}
        Qb6 {Can <the queen:@d8> help against <d4:@d4> and find a second target? | She adds pressure <on d4 from behind the c5 pawn:b6^d4> and <attacks b2:b6!b2>. That keeps <the c1 bishop:c1+b2> busy defending b2.}
        a3 {<The queen presses on b2:b6!b2>. White wants to push back <with b4:b2-b4>. | The pawn <supports b4:a3+b4>. Once a pawn stands <on b4:@b4>, White has more space on the queenside, and the queen can no longer see b2.}
        Nh6 {<The knight:@g8> cannot use <f6:e5+f6>. Find another road to <d4:@d4>. | It heads <for f5:h6-f5>. It looks odd, but it works. If 7.Bxh6, the bishop no longer protects b2, and 7...Qxb2 takes the pawn.}
        b4 {White is ready to close the queenside. | The pawn <attacks c5:b4!c5> and blocks <the queen's line to b2:b6~b2>.}
        cxd4 {<c5 is attacked:b4!c5>. Trade it before White takes. | The c-file opens, and <the queen now protects the pawn on d4:b6+d4>.}
        cxd4 {Take back and keep the chain. | <d4 protects e5:d4+e5> again. White still has more space.}
        Nf5 {Bring in the knight from <h6:@h6>. | Count on d4: <three attackers:f5!d4,c6!d4,b6!d4>. <The knight on f5:@f5> is Black's best piece.}
        Bb2 {<Three attackers:f5!d4,c6!d4,b6!d4> against <two protectors:f3+d4,d1+d4>. | The bishop is the <third protector:b2+d4,f3+d4,d1+d4>. Equal numbers, so <d4:@d4> holds.}`,
        plan: { w: '<d4:@d4> holds. Chase <the f5 knight:@f5> <with g4:g2-g4>, then develop <with Nc3:b1-c3>.', b: 'Bring out the locked-in bishop <with Bd7:c8-d7>, bring <a rook to c8:a8~c8>, and keep the pressure on <d4:f5!d4,c6!d4,b6!d4>.' } },
      { name: 'Scandinavian', key: { w: 'scandi', b: 'scandi~b' },
        moves: `e4 d5 {Black can attack <e4:@e4> on move one. | The pawn <attacks e4:d5!e4>, and White has to react at once.}
        exd5 {<e4 is attacked:d5!e4>. | White takes. If Black takes back with <the queen:@d8>, she comes out very early. | If White pushes 2.e5 instead, bring the bishop out with 2...Bf5.}
        Qxd5 {Take back <the pawn on d5:@d5>. | The queen is strong in <the centre:@d4,@e4,@d5,@e5>, but <a knight can chase her:b1-c3>. Black accepts that. | If Black plays 2...Nf6 instead, take space with 3.d4 and meet 3...Nxd5 with 4.c4.}
        Nc3 {<The black queen:@d5> is exposed. Develop by attacking her. | The knight <attacks the queen:c3!d5>. White develops and gains a move at the same time.}
        Qa5 {<The queen is attacked:c3!d5>. Where is she safe and still useful? | On a5 she <watches the c3 knight:a5!c3> and is hard to chase. | If Black plays 3...Qd6 or 3...Qd8 instead, White follows the same plan.}
        d4 {White is a move ahead. Take <the centre:@d4,@e4,@d5,@e5>. | It gains space and frees <the bishop:c1-f4>. Note that <the c3 knight is now pinned:a5^e1>: it stands between Black's queen and White's king.}
        Nf6 {Black has to catch up in development. | The knight <covers d5 and e4:f6+d5,f6+e4>.}
        Nf3 {Develop toward <castling:e1~g1>. | The knight <controls e5:f3+e5>, and White is nearly ready to <castle:e1~g1>.}
        c6 {<The queen on a5:@a5> needs a way back: after 6.Bd2, a move of the c3 knight such as 7.Nd5 would attack her. White may also push <to d5:d4-d5>. | The pawn opens <a way back to c7:a5-c7>, <covers d5:c6+d5>, and takes <b5 away from White's bishop:c6+b5>.}
        Bc4 {Which diagonal is most useful for <the f1 bishop:@f1>? | It <aims at f7:c4!f7>, and White can <castle:e1-g1>.}
        Bf5 {Black wants to play <e6:@e6>, but that would lock in <the c8 bishop:@c8>. | So the bishop comes out first. It <attacks c2:f5!c2>.}
        Bd2 {<The c3 knight is pinned:a5^e1>. | The bishop steps in between. Now the roles are reversed: if the knight moves, for example 8.Nd5, <the bishop hits the queen:d2^a5>.}
        e6 {<White's bishop aims at f7:c4!f7>, and <the f8 bishop:@f8> is still at home. | The pawn blocks White's bishop and lets Black's own bishop out, <for example to b4:f8-b4>.}
        Qe2 {White wants to <castle long:e1~c1>, and needs <d1:@d1> cleared. | The queen also <lines up with Black's king:e2^e8>. So White threatens 9.d5. After 9...cxd5, 10.Nxd5 attacks <the queen:d2^a5>, and <the e6 pawn:@e6> is pinned to the king and cannot take.}`,
        plan: { w: '<Castle long:e1-c1>, then open the centre <with d5:d4-d5> while Black\'s king is still in it.', b: 'Develop <with Bb4:f8-b4> and <Nbd7:b8-d7>, bring <the queen home to c7:a5-c7>, and <castle:e8~g8>.' } },
      { name: 'Pirc, with opposite castling', key: { w: 'pirc', b: 'pirc~b' },
        moves: `e4 d6 {Black's idea: let White build a big <centre:@d4,@e4,@d5,@e5>, then show it is a big target. | The pawn <covers e5:d6+e5>, so White's e-pawn cannot run forward freely. <The c8 bishop:c8-g4> can also come out.}
        d4 {Black leaves <the centre:@d4,@e4,@d5,@e5> to White. Take it. | The two pawns <control four squares:d4+c5,d4+e5,e4+d5,e4+f5>.}
        Nf6 {A big <centre:@d4,@e4,@d5,@e5> is also a big target. <e4:!e4> has no protector. | The knight <attacks e4:f6!e4>.}
        Nc3 {<e4 is attacked:f6!e4>. | The knight <protects it:c3+e4> and develops.}
        g6 {Where should <the f8 bishop:@f8> go to attack White's <centre:@d4,@e4,@d5,@e5>? | The pawn opens <g7 for it:f8-g7>. From there it will put pressure on <d4:@d4> from far away. | If Black plays 3...e5 instead, develop with 4.Nf3.}
        Be3 {Black's bishop is <coming to g7:f8-g7>, where it will look at <d4:@d4>. | The bishop <supports d4:e3+d4> and leaves room for <the queen to join it on d2:d1-d2>. This simple set-up is known as the 150 Attack. | White may also choose 4.f4 or 4.Nf3. Your plan stays the same.}
        Bg7 {Put <the bishop:@f8> on its diagonal. | It looks toward d4. Only <Black's own knight:@f6> is in the way, and when that knight moves, the bishop <attacks d4:g7^d4>.}
        Qd2 {<Black's king:@e8> will hide behind <the g7 bishop:@g7>. How can White remove it? | <The queen now stands behind the bishop on the same diagonal:@d2,@e3>, so White can later play <Bh6:e3-h6> and offer to trade the g7 bishop, Black's best defender.}
        O-O {Finish <the king's shelter:@e8>. | <The king:@g8> sits behind <its best protector, the bishop:@g7>. White will attack it there.}
        O-O-O {<Black's king:@g8> is on the kingside. If White's king goes the other way, <the g-pawn and h-pawn:@g2,@h2> are free to attack it. | The kings are on opposite sides. Both players will attack, and the faster attack wins.}
        c6 {Black needs to push <pawns:@a7,@b7,@c7> toward <White's king:@c1>. | The pawn <supports b5:c6+b5> and <covers d5:c6+d5>.}
        f3 {Black plans <b5:@b5> and <b4:@b4> to chase <the c3 knight:@c3>, which <protects e4:c3+e4>. | The pawn <gives e4 a second protector:f3+e4> and <covers g4:f3+g4>, so 7...Ng4 would now lose the knight to 8.fxg4.}
        b5 {Black starts the attack. | The threat is 8...b4, which attacks <the c3 knight:@c3>.}
        h4 {Now White starts too. Which file leads to <Black's king:@g8>? | <The h-file:@h4,@h5,@h6>. The pawn will go on <to h5:h4-h5>, with <the rook behind it:h1+h4>.}`,
        plan: { w: 'Trade off the defending bishop <with Bh6:e3-h6>, then open the h-file <with h5:h4-h5>.', b: 'Chase the knight <with b4:b5-b4> and bring <the queen to a5:d8-a5> to attack White\'s king. Usually the faster attack wins.' } },
    ],
  },
  {
    name: 'Caro-Kann', first: '1.e4 c6 2.d4 d5',
    white: 'White has a little more space and gets to choose: keep it closed with e5, or open it up and develop fast.',
    black: 'Black attacks e4 with pawn support, and gets the c8 bishop out before closing it in with e6. The position is very solid.',
    lines: [
      { name: 'Classical', key: { w: 'ck-class~w', b: 'ck-class' },
        moves: `e4 c6 {Black wants to play <d5:@d5> with support, but without locking in <the c8 bishop:@c8>. | The pawn <prepares d5:c6+d5>. Once d5 is played, <the bishop's diagonal opens:c8~f5>. That is the advantage over <e6:@e6>, which shuts the bishop in.}
        d4 {Black is getting ready to challenge the middle. Take <the centre:@d4,@e4,@d5,@e5> while you can. | The two pawns <control four squares:d4+c5,d4+e5,e4+d5,e4+f5>. | If White plays 2.c4 or 2.Nf3 instead, the plan against both is the same: strike with d5.}
        d5 {Challenge <the centre:@d4,@e4,@d5,@e5> as planned. | The pawn <attacks e4:d5!e4>, <backed up by c6:c6+d5>. If White takes, Black takes back with a pawn.}
        Nc3 {<e4 is attacked:d5!e4>. | The knight <protects e4:c3+e4>, so White can develop without trading yet.}
        dxe4 {<Black's bishop:@c8> wants <f5:@f5>, but <the e4 pawn covers it:e4+f5>. | The trade removes that pawn. Now <the way to f5 is open:c8-f5>.}
        Nxe4 {Take back with <the knight:c3!e4>. | The knight stands in <the centre:@d4,@e4,@d5,@e5>, but it can be attacked.}
        Bf5 {Now <the bishop:@c8> can come out, and something is waiting to be attacked. | The bishop gets out before the pawns close it in, and it <attacks the knight:f5!e4>. Getting this bishop out is the main idea of the opening. | Black often plays 4...Nd7 or 4...Nf6 instead. Answer 4...Nd7 with 5.Nf3, and 4...Nf6 with 5.Nxf6+.}
        Ng3 {<The knight is attacked:f5!e4>. Move it and gain time. | It <attacks the bishop:g3!f5>.}
        Bg6 {<The bishop is attacked:g3!f5>. Keep it on this good diagonal. | It still <aims at c2:g6!c2>.}
        h4 {<The bishop on g6:@g6> has very few squares. | The threat is <h5:h4-h5>. With <its own pawn on h7:@h7>, the bishop would have no safe square left.}
        h6 {White threatens <h5:h4-h5>. <The bishop:@g6> needs a retreat square. | The pawn clears h7, so the bishop can <retreat there:g6-h7>. It also <covers g5:h6+g5>, so 7.Bg5 would now lose the bishop to 7...hxg5.}
        Nf3 {Is there another way to attack <the g6 bishop:@g6>? | From f3 the knight can later go <to e5:f3-e5> and attack it.}
        Nd7 {White's knight wants <e5:f3-e5>. | The knight <covers e5:d7+e5>.}
        h5 {Gain space, ideally with an attack. | The pawn <attacks the bishop:h5!g6> and gains space near <Black's kingside:@g7,@h6>.}
        Bh7 {<The bishop is attacked:h5!g6>. | The retreat square is ready. It stays on the same long diagonal and <still aims at c2:h7!c2>.}
        Bd3 {<The h7 bishop:@h7> is Black's best piece. Offer to trade it. | The bishop <attacks it:d3!h7> and is happy to be traded for it.}
        Bxd3 {<The bishop is attacked:d3!h7>. Black has less space, so trades help. | With fewer pieces on the board, Black's lack of space matters less.}
        Qxd3 {Take back <on d3:@d3>. | The queen is developed, and White can soon <castle long:e1~c1>.}
        e6 {<The light bishop is gone:@c8>, so closing its diagonal costs nothing now. <The f8 bishop:@f8> needs a way out. | The pawn opens <its diagonal:f8-d6> and <covers d5 and f5:e6+d5,e6+f5>. Black got the other bishop out first and closed its diagonal afterwards.}`,
        plan: { w: 'Play <Bd2:c1-d2>, <castle long:e1~c1>, and use the extra space on the kingside.', b: 'Develop <with Ngf6:g8-f6> and <Be7:f8-e7>, <castle:e8~g8>, and free the game <with c5:c6-c5>.' } },
      { name: 'Advance', key: { w: 'caro-w', b: 'ck-adv' },
        moves: `e4 c6 d4 d5 e5 {<e4 is attacked:d5!e4>. Push past and gain space. | The pawn <takes f6 from Black's knight:e5+f6>. But unlike in the French, Black's <c8 bishop:@c8> can still get out.}
        Bf5 {Black will need <e6:@e6> soon. Which piece must get out before that? | The bishop. It is now outside the pawn chain and <attacks c2:f5!c2>. | If Black strikes at once with 3...c5 instead, take with 4.dxc5.}
        Nf3 {White has space. Now bring the pieces in behind it. | The knight <supports both centre pawns:f3+d4,f3+e5>.}
        e6 {<The bishop is out:@f5>, so its diagonal can now be closed. | The pawn <protects d5:e6+d5> and <f5:e6+f5>, and opens the way for the other bishop.}
        Be2 {<The king:@e1> needs to <castle:e1~g1>. | e2 is a quiet square, but the bishop gets there quickly. White can <castle:e1-g1> next.}
        c5 {White's chain is <d4 holding e5:d4+e5>. Attack the base. | The pawn <attacks d4:c5!d4>. This pawn has now moved twice, but <the centre:@d4,@e4,@d5,@e5> is closed, so there is time for that.}
        Be3 {<d4 is attacked:c5!d4>. | The bishop is one more <protector:e3+d4,f3+d4>.}
        cxd4 {Open lines while White is still finishing development. | Once <the d4 pawn:@d4> is gone, <the e5 pawn:@e5> has lost its support.}
        Nxd4 {Take back on <d4:@d4> in a way that attacks something. | The knight <hits the f5 bishop:d4!f5>.}
        Ne7 {<The bishop is attacked:d4!f5>, and <f6 is not available:e5+f6> for the knight. | From e7 it <protects the bishop:e7+f5>. If 8.Nxf5, 8...Nxf5 brings the knight to a good square.}
        O-O {Black is behind in development. Get <the king:@e1> safe before opening more lines. | Now White can open the centre with 9.c4.}
        Nbc6 {<e5:@e5> no longer has a pawn behind it. | The knight <attacks d4 and e5:c6!d4,c6!e5>. Black's pieces are coming out.}`,
        plan: { w: 'Black\'s king is still in <the centre:@d4,@e4,@d5,@e5>. Open the game <with c4:c2-c4>.', b: 'Play <a6:a7-a6>, so that <a white bishop:e2-b5> cannot pin <the c6 knight:@c6> from b5. Then trade <on d4:c6-d4> and move <the e7 knight:e7-g6> to free the last bishop.' } },
      { name: 'Exchange', key: { w: 'ck-exch~w', b: 'ck-exch' },
        moves: `e4 c6 d4 d5 exd5 {<e4 is attacked:d5!e4>. The simplest answer is to trade. | The pawns trade, and both sides get open lines.}
        cxd5 {Take back <on d5:@d5> with the pawn that lands in the centre. | The pawn <covers e4 and c4:d5+e4,d5+c4>.}
        Bd3 {Black's bishop wants <f5:c8-f5>. | The bishop <covers f5:d3+f5> and develops. It takes away the black bishop's best square.}
        Nc6 {<The d4 pawn:!d4> is a target. | The knight <attacks d4:c6!d4>.}
        c3 {<d4 is attacked:c6!d4>. | <A pawn protects it:c3+d4>, which leaves the pieces free for other jobs.}
        Nf6 {Develop, and keep an eye on <the centre:@d4,@e4,@d5,@e5>. | The knight <covers e4:f6+e4>.}
        Bf4 {<Nd2:b1-d2> would shut in <the c1 bishop:@c1>. What should go first? | From f4 it <controls e5:f4+e5>.}
        Bg4 {<f5 is covered:d3+f5>. Where else can <the c8 bishop:@c8> be active? | On g4 it <attacks the queen:g4!d1>.}
        Qb3 {<The queen is attacked:g4!d1>. And since <the bishop:@g4> left <c8:@c8>, <b7 has no protector:!b7>. | The queen moves out of the way and <attacks b7 and d5 at once:b3!b7,b3!d5>.}
        Qd7 {<b7 and d5 are both attacked:b3!b7,b3!d5>. One move must hold both. | The queen <protects b7, d5 and g4:d7+b7,d7+d5,d7+g4>.}
        Nd2 {White wants to play <Nf3:g1-f3>, and to take back with a knight if it is captured. | The knight <supports f3:d2+f3>, ready to take back there.}
        e6 {<The f8 bishop:@f8> needs a diagonal. <The other bishop is already outside:@g4>. | The pawn <supports d5:e6+d5> and <lets the bishop out:f8-d6>.}
        Ngf3 {Finish developing. | The knight <covers e5:f3+e5> and <protects d4:f3+d4>.}
        Bxf3 {<The g4 bishop:@g4> could soon be chased <by h3:h2-h3>, and <White's knight:@f3> wants <e5:@e5>. | Black trades the bishop for that knight before it can reach e5.}
        Nxf3 {Take back <on f3:@f3>. | The second knight takes over the same job: it <covers e5:f3+e5>.}
        Bd6 {<White's f4 bishop:@f4> is White's best piece. | The bishop <offers a trade:d6!f4>. Trading it makes Black's game much easier.}`,
        plan: { w: '<Castle:e1-g1> and put <a knight on e5:f3-e5>, with rooks on the e-file.', b: '<Castle:e8-g8>, then advance on the queenside: <a rook to b8:a8-b8> and <the pawn to b5:b7-b5>.' } },
      { name: 'Panov Attack', key: { w: 'ck-panov~w', b: 'ck-panov' },
        moves: `e4 c6 d4 d5 exd5 cxd5 c4 {White wants open lines, not a quiet game. | The pawn <attacks d5:c4!d5>. It turns a calm opening into a sharp fight.}
        Nf6 {<d5 is attacked:c4!d5>. Protect it and develop. | The knight <protects d5:f6+d5>.}
        Nc3 {Add another attacker to <d5:@d5>. | Now <d5 has two attackers:c3!d5,c4!d5>.}
        e6 {<d5 is attacked twice:c3!d5,c4!d5>. | The pawn is one more protector: <e6, f6 and the queen hold d5:e6+d5,f6+d5,d8+d5>, three against two.}
        Nf3 {Develop toward <castling:e1~g1>. | The knight <controls e5:f3+e5> and <protects d4:f3+d4>.}
        Be7 {<The king:@e8> should <castle:e8~g8> before <the centre:@d4,@e4,@d5,@e5> opens. | The bishop gets out of the way, so Black can castle next.}
        cxd5 {White prefers open lines for the pieces. | After this trade, White's <d4 pawn:@d4> has no pawns beside it (it is isolated), but White's pieces get plenty of room. The Alapin Sicilian leads to the same kind of pawn.}
        Nxd5 {Take back <on d5:@d5>. Why <the knight:@f6> and not <the pawn:@e6>? | A knight on d5 <blocks the isolated d4 pawn:@d4>, and no white pawn can chase it away. A knight is the best piece to block an isolated pawn.}
        Bd3 {<The f1 bishop:@f1> needs a square that helps an attack. | From d3 it <aims at h7:d3!h7>, next to where Black's king will go.}
        Nc6 {<The d4 pawn:@d4> is White's one weakness. | The knight <attacks it:c6!d4>.}
        O-O {The position is open, so <the king:@e1> comes first. | The king is safe, and <the rook can go to the open e-file:f1-e1>.}
        O-O {The same for <Black's king:@e8>. | Black is solid and has a clear long-term target: <the d4 pawn:c6!d4>.}`,
        plan: { w: 'Put <a rook on e1:f1-e1> and keep the bishop <aimed at h7:d3!h7>. Avoid trades: they leave your lone d-pawn weak.', b: 'Trade pieces: the fewer there are, the easier it is to attack <d4:!d4>. <Bf6:e7-f6> adds pressure on it.' } },
      { name: 'Two Knights', key: { w: 'ck-two~w', b: 'ck-two' },
        moves: `e4 c6 Nc3 {White can develop first and decide about <the d-pawn:@d2> later. | The knight <protects e4 in advance:c3+e4> and <covers d5:c3+d5>. White keeps the choice of where the d-pawn goes.}
        d5 {The plan has not changed: challenge <e4:@e4>. | The pawn <attacks e4:d5!e4>.}
        Nf3 {<e4 is protected:c3+e4>. Keep developing quickly. | The knight <controls e5 and d4:f3+e5,f3+d4>.}
        Bg4 {The usual plan is 3...dxe4, 4.Nxe4 <Bf5:c8-f5>. Here it is weaker, because <the f3 knight can jump to e5:f3-e5> and chase the bishop. | So the bishop pins <that knight:@f3> <to the queen:g4^d1>.}
        h3 {<The knight is pinned:g4^d1>. Make <the bishop:@g4> decide. | The pawn <attacks the bishop:h3!g4>.}
        Bxf3 {<The bishop is attacked:h3!g4>. If 4...Bh5, 5.g4 chases it again. | Black trades it, removing the knight that wanted <e5:@e5>.}
        Qxf3 {Take back <on f3:@f3>. | White has <both bishops:@c1,@f1>. Black has a solid pawn structure. The position is balanced.}
        e6 {<Black's light bishop is gone:@c8>. Which colour should the pawns stand on now? | On light squares, where the bishop used to work. The pawn <protects d5:e6+d5>.}
        d4 {White has <two bishops:@c1,@f1> and wants open lines. | The pawn takes space and frees <the bishop:c1-f4>.}
        Nf6 {Develop and add pressure on <e4:@e4>. | Now <e4 has two attackers:f6!e4,d5!e4>.}
        Bd3 {<e4 is attacked twice:f6!e4,d5!e4>. | The bishop is one more <protector:d3+e4,c3+e4,f3+e4>.}
        dxe4 {Black has less space. Trades make that matter less. | Black trades pawns in <the centre:@d4,@e4,@d5,@e5>.}
        Nxe4 {Take back <on e4:@e4>. | The knight stands in <the centre:@d4,@e4,@d5,@e5> and offers another trade.}
        Nxe4 {Trade again, for the same reason. | One pair of knights is gone, and Black has more room.}
        Qxe4 {Take back <on e4:@e4>. | The queen is active and <protects d4:e4+d4>. But out in the open, she can be chased.}
        Nd7 {<White's queen:@e4> stands in the open. | The knight heads <for f6:d7-f6> to attack her and gain a move.}`,
        plan: { w: 'Support <d4:@d4> <with c3:c2-c3>, <castle:e1-g1>, and open lines for the two bishops.', b: 'Chase the queen <with Nf6:d7-f6>, develop <with Bd6:f8-d6>, <castle:e8~g8>, and push <c5:c6-c5>.' } },
    ],
  },
  {
    name: 'London System', first: '1.d4 and 2.Bf4',
    white: 'White gets the c1 bishop out first, builds a solid triangle of pawns, and aims a knight at e5. The same set-up works against almost anything, so there is little to memorise.',
    black: 'Black attacks d4 with c5, targets the b2 pawn the bishop left behind, and challenges the f4 bishop.',
    lines: [
      { name: 'White’s main setup', key: { w: 'lon-main' },
        moves: `d4 {Which centre pawn is already protected before it even moves? | The d-pawn. <The queen protects it:d1+d4>. It <controls c5 and e5:d4+c5,d4+e5> and frees <the bishop:c1-f4>.}
        d5 {White wants to play <e4:@e4> as well. | The pawn <stops e4:d5+e4> and frees <the c8 bishop:c8-f5>.}
        Bf4 {White wants to play <e3:@e3>, but that would lock in <the c1 bishop:@c1>. So what comes first? | The bishop gets out before e3 closes its diagonal. It <controls e5:f4+e5>. This early bishop move is what makes it the London.}
        Nf6 {Develop and watch <the centre:@d4,@e4,@d5,@e5>. | The knight is a second guard on <e4:f6+e4>.}
        e3 {<The bishop is outside:@f4>. Now its diagonal can be closed behind it. | The pawn <supports d4:e3+d4> and opens the way for <the other bishop:f1-d3>.}
        c5 {<d4:@d4> is the key pawn of White's set-up. | The pawn <attacks it:c5!d4>.}
        c3 {<d4 is attacked:c5!d4>. White wants to keep <a pawn there:@d4> whatever happens. | If 4...cxd4, White takes back with 5.exd4, and <a pawn stays on d4:c3+d4,e3+d4>. This pawn triangle is very hard to break.}
        Nc6 {Add pressure to <d4:@d4>. | Now <d4 has two attackers:c6!d4,c5!d4>.}
        Nd2 {<Which knight:@b1,@g1> first? <The b2 pawn:@b2> may get attacked, so <the queen should be able to reach b3:d1-b3>. | The knight <covers e4:d2+e4> and leaves <the queen's road to b3:d1-b3> open.}
        e6 {<The f8 bishop:@f8> is shut in. | The pawn opens the bishop's diagonal, so the bishop <protects c5:f8+c5>. The pawn also <supports d5:e6+d5>.}
        Ngf3 {<e5:@e5> is the key square of White's set-up. | Now <knight and bishop both control it:f3+e5,f4+e5>.}
        Bd6 {<White's f4 bishop:@f4> is White's best piece in this set-up. | The bishop <offers a trade:d6!f4>.}
        Bg3 {<The f4 bishop is attacked:d6!f4>. Should White trade with 7.Bxd6? | It is better to let Black take. After 7...Bxg3, 8.hxg3 gives <the rook a half-open file:h1^h7>.}
        O-O {Black does not need to hurry with 7...Bxg3. <The king:@e8> comes first. | <The king is safe:@g8>, and the rook is connected.}
        Bd3 {<Black's king:@g8> has just castled. Where should <the last bishop:@f1> point? | At the king. It <aims at h7:d3!h7>.}
        b6 {<The c8 bishop:@c8> has no future behind <e6:@e6>. | The pawn opens <b7 for it:c8-b7> and <protects c5:b6+c5>.}
        Ne5 {Everything was prepared for one square: <e5:@e5>. | The knight goes there, <protected by a pawn and a bishop:d4+e5,g3+e5>, and <attacks c6:e5!c6>.}`,
        plan: { w: 'Support the knight <with f4:f2-f4>, then bring <the queen to f3:d1-f3> toward Black\'s king.' } },
      { name: 'Black’s main answer', key: { b: 'qd-london' },
        moves: `d4 d5 Bf4 c5 {White spent a move on <the bishop:@f4>. Hit <d4:@d4> before White settles in. | The pawn <attacks d4:c5!d4>. Against a fixed set-up, the best plan is to disturb it early.}
        e3 {<d4 is attacked:c5!d4>. | The pawn <protects it:e3+d4> and frees <the f1 bishop:f1-d3>.}
        Nc6 {One attacker is not enough. | Now <d4 has two attackers:c6!d4,c5!d4>.}
        c3 {<d4 is attacked twice:c6!d4,c5!d4>. | <Two pawns hold it:c3+d4,e3+d4>. White's pawn triangle is complete.}
        Nf6 {<d4:@d4> is solid for now. Finish developing. | The knight <covers e4:f6+e4>, so White cannot easily push there.}
        Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6`,
        plan: { b: 'Put the bishop <on b7:c8-b7>. When White puts <a knight on e5:f3-e5>, challenge it <with Qc7:d8-c7>.' } },
      { name: 'Black attacks b2 with 5...Qb6', key: { w: 'lon-qb6', b: 'lon-qb6~b' },
        moves: `d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6 {<White's bishop:@f4> left <c1:@c1>. What did it stop protecting? | <The b2 pawn:!b2>. The queen <attacks it:b6!b2>. This is the most common test of White's set-up.}
        Qb3 {<b2 is attacked:b6!b2>. | The queen blocks the file and <offers a trade:b3!b6>. If 6...Qxb3, 7.axb3 opens the a-file for <White's rook:@a1>.}
        c4 {<White's queen:@b3> can be hit by a pawn. | It <attacks her:c4!b3> and gains space. The price is that Black no longer attacks <d4:@d4>.}
        Qc2 {<The queen is attacked:c4!b3>. Where does she help <the centre:@d4,@e4,@d5,@e5>? | On c2 she <supports e4:c2+e4> together with <the knight:d2+e4>.}`,
        plan: { w: 'Nothing attacks <d4:@d4> any more, so push <e4:e3-e4>.', b: 'White wants <e4:@e4>. Fight for that square: play <g6:g7-g6> and then <the bishop to f5:c8-f5>.' } },
      { name: 'Against the King’s Indian setup', key: { w: 'lon-kid', b: 'lon-kid~b' },
        moves: `d4 Nf6 {White wants <e4:@e4> next. Stop it without showing the plan yet. | The knight <covers e4:f6+e4>, and Black can still choose where the pawns go.}
        Bf4 {The same logic as always: <the c1 bishop:@c1> goes out before <e3:@e3>. | From f4 it <controls e5:f4+e5>.}
        g6 {Where should <the f8 bishop:@f8> go? | The pawn opens <g7 for it:f8-g7>. From there it will put pressure on <d4:@d4>.}
        e3 {Black's bishop will <look down the long diagonal from g7:f8-g7>. | The pawn makes <d4 solid:e3+d4>, and the d4 pawn blocks that diagonal.}
        Bg7 {Put it on the long diagonal. | The bishop looks toward d4. Only <Black's own knight:@f6> is in the way, and when that knight moves, the bishop <attacks d4:g7^d4>.}
        Nf3 {Black wants to push <a pawn to e5:e7-e5> one day. | Now <e5 is covered three times:f3+e5,f4+e5,d4+e5>.}
        O-O {<The king:@e8> still stands in the middle. Where is it safest? | On the kingside, behind <the g7 bishop:@g7>.}
        Be2 {Usually <this bishop:@f1> goes to <d3:@d3>. But what would it attack there? Only <the g6 pawn:@g6>. | So it goes to the quiet e2 square, and White can <castle:e1-g1>.}
        d6 {Black needs control of <e5:@e5>. | The pawn <covers e5:d6+e5> and opens <the c8 bishop:c8-f5>.}
        h3 {Black can chase <the bishop:@f4> <with Nh5:f6-h5>. | The pawn gives it <a retreat square on h2:f4-h2>, and <covers g4:h3+g4>, so 6...Bg4 would now lose the bishop to 7.hxg4.}
        c5 {Attack <d4:@d4>, where <the g7 bishop:@g7> is already looking. | The pawn <attacks it:c5!d4>.}
        c3 {<d4 is attacked:c5!d4>. | The triangle again: <two pawns hold d4:c3+d4,e3+d4>.}
        Nc6 {Develop with pressure. | The knight is <one more attacker of d4:c6!d4,c5!d4>.}
        O-O {All pieces are out except <one knight:@b1>. Now <the king:@e1>. | White's king is safe, and White has no weak spot.}`,
        plan: { w: '<The centre:@d4,@e4,@d5,@e5> is solid, so take space on the queenside <with a4:a2-a4>.', b: 'Prepare a push to <e5:@e5>. <Nd7:f6-d7> supports it and also <opens the g7 bishop:g7^d4>.' } },
      { name: 'Punishing the copycat ...Bf5', key: { w: 'lon-bf5' },
        moves: `d4 d5 Bf4 Nf6 e3 Bf5 {Black copies White and brings <the bishop:@c8> out. | It <covers e4:f5+e4>. But it no longer protects <b7:!b7>.}
        c4 {<The c8 bishop left:@c8>, so <b7 has no protector:!b7>. How can <the queen:@d1> get there? | The pawn <attacks d5:c4!d5> and opens <the queen's road to b3:d1-b3>, where she will hit the b7 pawn.}
        c6 {<d5 is attacked:c4!d5>. | The pawn <supports d5:c6+d5>.}
        Nc3 {More pressure on <d5:@d5>. | Now <d5 has two attackers:c3!d5,c4!d5>.}
        e6 {<d5 is attacked twice:c3!d5,c4!d5>. | A second <pawn now protects it:e6+d5,c6+d5>.}
        Qb3 {Now attack <the unprotected pawn:!b7>. | The queen <attacks b7:b3!b7>.}
        Qb6 {<b7 is attacked:b3!b7>. | The queen <protects b7:b6+b7> and offers a trade.}
        c5 {<Black's queen on b6:@b6> can be hit by a pawn. | It <attacks her:c5!b6> and gains space.}
        Qxb3 {<The queen is attacked:c5!b6>. Stepping back costs something: 7...Qc7 loses her to 8.Bxc7, and 7...Qd8 loses a pawn to 8.Qxb7. | Black trades, and <the b7 pawn:@b7> is safe.}
        axb3 {Take back <on b3:@b3>. Are doubled pawns bad? | Not here. <The rook now has an open file aimed at a7:a1!a7>.}`,
        plan: { w: 'Push <b4:b3-b4> and then <b5:@b5> on the queenside, where <your rook:a1!a7> is already active.' } },
    ],
  },
  {
    name: 'Queen’s Gambit', first: '1.d4 d5 2.c4',
    white: 'White offers a side pawn to lure Black’s d-pawn away from the centre, then plays e4. It is not a true gambit: Black cannot keep the pawn.',
    black: 'Black keeps a pawn on d5, or takes and gives the pawn back in return for easy development.',
    lines: [
      { name: 'Declined, main line', key: { w: 'qd-main~w', b: 'qd-main' },
        moves: `d4 d5 c4 {<Black's d5 pawn stops e4:d5+e4>. Put it under pressure. | The pawn <attacks d5:c4!d5>. If 2...dxc4, White usually plays 3.e3 and takes the pawn back with 4.Bxc4, so it is not really a sacrifice. | If White plays 2.Nf3 instead, answer 2...Nf6.}
        e6 {<d5 is attacked:c4!d5>. Black wants <a pawn there:@d5> whatever happens. | The pawn <supports d5:e6+d5>. The price is that <the c8 bishop:@c8> is blocked, and it stays a problem for a long time.}
        Nc3 {Add pressure on <d5:@d5>. | Now <d5 has two attackers:c3!d5,c4!d5>.}
        Nf6 {<d5 is attacked twice:c3!d5,c4!d5>. | Black develops with <another protector:f6+d5,e6+d5,d8+d5>.}
        Bg5 {<The f6 knight protects d5:f6+d5>. Disturb the protector. | The bishop pins it <to the queen:g5^d8>. If the knight moves, for example 4...Ne4, 5.Bxd8 takes the queen.}
        Be7 {<The knight is pinned:g5^d8>. | The bishop steps in between. <The knight:@f6> is free again, and Black can <castle:e8-g8>.}
        e3 {<The f1 bishop:@f1> is waiting. The other one is already outside. | The pawn opens the bishop's diagonal and <supports d4:e3+d4>.}
        O-O {The pieces between <the king:@e8> and <the rook:@h8> have left. Where is <the king:@e8> safest? | Behind the pawns on the kingside: <the king is safe:@g8> before <the centre:@d4,@e4,@d5,@e5> opens.}
        Nf3 {Develop <the last kingside knight:@g1>. | It <controls e5:f3+e5> and <supports d4:f3+d4>.}
        h6 {<The g5 bishop:@g5> pins the knight. Make it choose. | The pawn <attacks it:h6!g5>. Even after the bishop leaves, the pawn still covers g5, so <the f3 knight:@f3> can never jump there to attack <h7:@h7>. It also gives Black's king an escape square on h7.}
        Bh4 {<The bishop is attacked:h6!g5>. Keep the pressure. | It stays on the same diagonal and <still aims at f6:h4!f6>.}
        b6 {<The c8 bishop:@c8> is Black's problem piece. Its diagonal is blocked by <e6:@e6>. | The pawn gives it another diagonal: <it will go to b7:c8-b7>, on the long diagonal.}
        cxd5 {The bishop is <heading for b7:c8-b7>. Fix a pawn on <d5:@d5> so that the diagonal is blocked. | White trades. If 8...exd5, the pawn on <d5:@d5> blocks the long diagonal.}
        Nxd5 {Take back <on d5:@d5> without blocking the long diagonal. | The knight takes, and the bishops now <face each other:e7!h4>. Trades help the side with less space.}
        Bxe7 {<The h4 bishop is attacked:e7!h4>. | White trades it for Black's bishop.}
        Qxe7 {Take back <on e7:@e7>. | The queen is developed, and only <one bishop and one knight are left at home:@c8,@b8>.}
        Nxd5 {White can still <force a pawn to d5:c3!d5>. | White takes the knight, and Black has to take back with the pawn.}
        exd5 {Take back <on d5:@d5>. | Now <the c8 bishop's diagonal is open again:c8-e6>.}`,
        plan: { w: 'Put <a rook on c1:a1-c1> and use the open c-file.', b: 'Play <Be6:c8-e6>, then challenge <the centre:@d4,@e4,@d5,@e5> <with c5:c7-c5>.' } },
      { name: 'Declined, White trades on d5', key: { w: 'qg-exch' },
        moves: `d4 d5 c4 e6 Nc3 Nf6 cxd5 {White can fix the pawns now and know the plan for the rest of the game. | The pawns trade, and how Black takes back decides their shape.}
        exd5 {Take back <on d5:@d5> and keep a pawn in the centre. | The pawn <covers e4 and c4:d5+e4,d5+c4>, and <the c8 bishop is free:c8-f5>.}
        Bg5 {<The f6 knight:f6+d5> guards d5. Pin it. | The bishop pins it <to the queen:g5^d8>.}
        Be7 {<The knight is pinned:g5^d8>. | The bishop steps in between and frees the knight.}
        e3 {<The f1 bishop:@f1> needs a diagonal. <The c1 bishop:@c1> is already outside. | The pawn opens it <to d3:f1-d3> and <supports d4:e3+d4>.}
        c6 {<d5:@d5> will be under pressure for the whole game. | The pawn <gives it a solid protector:c6+d5>.}
        Bd3 {<Black's bishop:@c8> wants <f5:c8-f5>. | The bishop <covers f5:d3+f5> and <aims at h7:d3!h7>.}
        O-O {<The king:@e8> is ready to go. | The king is safe, and <the rook can come to the e-file:f8-e8>.}
        Qc2 {Make the threat to <h7:d3!h7> stronger. | <The queen:@c2> <lines up behind the bishop toward h7:c2^h7>. Two pieces on one line like this are called a battery.}
        Nbd7 {<The f6 knight guards h7:f6+h7>. Support it. | The second knight <protects the first:d7+f6>.}
        Nge2 {White wants <e4:@e4>. Which square should <the knight:@g1> leave free? | <f3:@f3>. From e2 the knight lets <the f-pawn support e4:f2-f3>, a favourite plan of world champion Mikhail Botvinnik.}`,
        plan: { w: 'Build the centre: <f3:f2-f3> first, then <e4:e3-e4>.' } },
      { name: 'Declined, answering the trade', key: { b: 'qd-exch' },
        moves: `d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 {<The f6 knight is under pressure:g5!f6>. | The knight <supports it:d7+f6>, and Black can still <castle:e8-g8>.}
        Qc2 {<The d3 bishop aims at h7:d3!h7>. Add a second attacker behind it. | <The queen:@c2> <lines up behind the bishop toward h7:c2^h7>.}
        O-O {Is the kingside safe, with <White aiming at h7:c2^h7>? | Yes. <The knight and king both protect h7:f6+h7,g8+h7>.}
        Nf3 {Finish developing. | The knight <controls e5:f3+e5>, and White can <castle:e1-g1>.}
        Re8 {Black has <no e-pawn:@e7>. Which file belongs to <the rook:@f8>? | <The e-file:@e4,@e5,@e6,@e7>. The rook is useful there, and it leaves <f8 free for a knight:d7-f8>.}
        O-O {<White's king:@e1> is still in the middle. | The king is safe. White will now play on the queenside.}
        Nf8 {<h7 is under pressure:c2^h7>, and <the f6 knight:@f6> is tied to it. | The knight <protects h7 for good:f8+h7> and lets <the c8 bishop out:c8-e6>.}`,
        plan: { b: 'White attacks the queenside. Answer near the king: <a knight on e4:f6-e4> and <the bishop on e6:c8-e6>.' } },
      { name: 'Declined, Catalan', key: { w: 'qd-catalan~w', b: 'qd-catalan' },
        moves: `d4 d5 c4 e6 Nf3 {White can develop the kingside first and keep <c3:@c3> free. | The knight <controls e5:f3+e5> and <protects d4:f3+d4>.}
        Nf6 {Develop and hold <the centre:@d4,@e4,@d5,@e5>. | The knight <supports d5:f6+d5>.}
        g3 {<d5:@d5> is the target. Which long diagonal reaches it? | The one from <g2:@g2>. The pawn opens <that square for the bishop:f1-g2>. This opening is called the Catalan: it got its name at a tournament in Barcelona in 1929.}
        Be7 {White's bishop is going to <g2:f1-g2>. Get <the king:@e8> ready to leave the centre. | The bishop gets out of the way, and Black can <castle:e8-g8> next.}
        Bg2 {Put <the bishop:@f1> on its diagonal. | It looks toward d5 and on to <the a8 corner:@a8>. Only <White's own knight:@f3> is in the way, and when that knight moves, the bishop <attacks d5:g2^d5>.}
        O-O {First <the king:@e8>, then decisions in <the centre:@d4,@e4,@d5,@e5>. | Safe. Now Black can think about 6...dxc4, because White's bishop left f1 and nothing protects <c4:!c4>.}
        O-O {The same for <White's king:@e1>. | <Both kings are safe:@g1,@g8>, and <the centre:@d4,@e4,@d5,@e5> can open.}
        dxc4 {White has <castled:@g1> but <c4:!c4> has no protector. | Black takes. While White spends moves on winning the pawn back, Black gains space <with a6:a7-a6> and <b5:b7-b5>.}
        Qc2 {Nothing protects <the pawn on c4:!c4>. | The queen <attacks it:c2!c4>.}
        a6 {<c4 is attacked:c2!c4>. Black will not keep it. But can White's queen be chased after she <takes on c4:c2-c4>? | Yes. The pawn <prepares b5:a6+b5>.}
        Qxc4 {Collect <the pawn:c2!c4>. | Material is equal again, but <the queen:@c4> stands in the open.}
        b5 {<White's queen:@c4> stands where a pawn can attack her. | It <attacks her:b5!c4>, and <b7 is free for the bishop:c8-b7>.}
        Qc2 {<The queen is attacked:b5!c4>. | She steps back and <aims at c7:c2!c7>, a pawn that has been left behind.}
        Bb7 {<The c8 bishop:@c8> was Black's problem, and <White's g2 bishop:@g2> controls the long diagonal. | The bishop takes the same diagonal and <attacks the f3 knight:b7!f3>, which stands in front of White's bishop.}`,
        plan: { w: 'Make it hard for Black to push <c5:@c5>: put <the bishop on d2:c1-d2> and keep pressure on <c7:c2!c7>.', b: 'Play <Nbd7:b8-d7> and then <c5:c7-c5>. After that, Black has equal chances.' } },
      { name: 'Accepted', key: { w: 'qg-acc', b: 'qg-acc~b' },
        moves: `d4 d5 c4 dxc4 {<c4 is loose:d5!c4>. Black can take it, knowing White will win it back. | Black gives up <the centre:@d4,@e4,@d5,@e5> for easy development. The pawn on <c4:!c4> cannot be kept: if Black protects it <with b5:b7-b5>, <a4:a2-a4> attacks the protector.}
        e3 {<The c4 pawn:!c4> should come back. Which piece can take it? | The bishop. The pawn opens its diagonal, so the bishop now <attacks c4:f1!c4>. | If White plays 3.e4 instead, strike back with 3...e5.}
        Nf6 {Holding on to c4 with 3...b5 only causes trouble, because 4.a4 attacks the protector. Develop. | The knight <covers e4:f6+e4>, so White cannot build a full centre yet.}
        Bxc4 {Collect <the pawn:f1!c4>. | Material is equal, and the bishop <aims at f7:c4!f7>.}
        e6 {<The bishop aims at f7:c4!f7>, and <the f8 bishop:@f8> is shut in. | The pawn blocks White's bishop and opens the way for Black's own.}
        Nf3 {Develop toward <castling:e1~g1>. | The knight <supports d4:f3+d4> and <controls e5:f3+e5>.}
        c5 {White has <the centre:@d4,@e4,@d5,@e5>. Black must attack it. | The pawn <attacks d4:c5!d4>.}
        O-O {<The centre:@d4,@e4,@d5,@e5> is about to open. <The king:@e1> first. | The king is safe, so an open <centre:@d4,@e4,@d5,@e5> now suits White.}
        a6 {<The c4 bishop:@c4> can be chased. | The pawn <backs up b5:a6+b5>. Black now wants 7...b5, which would attack the bishop and gain space.}
        Bb3 {<b5 is coming:b7-b5>. | The bishop moves first, so <b5:b7-b5> will not gain time.}`,
        plan: { w: 'Play <Qe2:d1-e2>, bring a rook to d1, and push <e4:e3-e4>.', b: 'Take space <with b5:b7-b5>, put the bishop <on b7:c8~b7>, and develop <the knight to c6:b8-c6>.' } },
      { name: 'Accepted, the greedy ...b5', key: { w: 'qg-trap' },
        moves: `d4 d5 c4 dxc4 e3 b5 {Black wants to keep <the extra pawn:@c4>. | The pawn <protects c4:b5+c4>. But <the long diagonal to a8:!a8> is now weak.}
        a4 {<The b5 pawn protects c4:b5+c4>. Attack the protector. | The pawn <attacks b5:a4!b5>.}
        c6 {<b5 is attacked:a4!b5>. | The pawn <protects b5:c6+b5>. It looks solid, but if this pawn ever <takes on b5:c6~b5>, it opens <the long diagonal:!a8>.}
        axb5 {Open the position while <the long diagonal:!a8> is weak. | White takes, and Black will want to take back.}
        cxb5 {Take back <on b5:@b5>. | Now the diagonal from <f3:@f3> to <a8:@a8> is empty.}
        Qf3 {<The a8 rook:!a8> has nothing in front of it. | The queen <attacks it:f3!a8>. After 6...Nc6, 7.Qxc6+ wins a knight. After 6...Bb7, 7.Qxb7 wins a bishop.}`,
        plan: { w: 'Win a piece: if 6...Nc6, play 7.Qxc6+. Then finish development calmly. White is winning.' } },
      { name: 'Slav Defence', key: { w: 'qg-slav', b: 'qg-slav~b' },
        moves: `d4 d5 c4 c6 {<d5 is attacked:c4!d5>. Support it without blocking <the c8 bishop:@c8>. | The pawn <supports d5:c6+d5>, and <the bishop's diagonal stays open:c8-f5>. It is the same idea as the Caro-Kann.}
        Nf3 {Develop and keep options open. | The knight <controls e5:f3+e5>.}
        Nf6 {Develop and watch <e4:@e4>. | The knight <covers e4:f6+e4> and <supports d5:f6+d5>.}
        Nc3 {Add pressure to <d5:@d5>. | Now <d5 has two attackers:c3!d5,c4!d5>.}
        dxc4 {White has not protected <c4:!c4>. | Black takes, and now threatens to keep it <with b5:b7-b5>.}
        a4 {Black wants to hold the pawn <with b5:b7-b5>. | The pawn <covers b5:a4+b5>. Now White can win c4 back <with e3:e2-e3> and <Bxc4:f1~c4>.}
        Bf5 {Black will play <e6:@e6> soon. <The c8 bishop:@c8> goes out first. | From f5 it <covers e4:f5+e4>, the square White wants most.}
        e3 {Collect <c4:!c4>. Which piece? | The pawn opens the way, and the bishop now <attacks c4:f1!c4>.}
        e6 {<The light bishop is outside:@f5>, so its diagonal can now be closed. | The pawn opens the way for <the f8 bishop:f8-b4>.}
        Bxc4 {Take <the pawn:f1!c4>. | Equal material, and the bishop is developed.}
        Bb4 {<The c3 knight fights for e4:c3+e4>. | The bishop pins it <to the king:b4^e1>, so it is harder for White to play <e4:@e4>.}
        O-O {<The knight is pinned to the king:b4^e1>. | The king leaves e1, and the pin is gone.}`,
        plan: { w: 'Prepare <e4:@e4> <with Qe2:d1-e2>. Once <the pawn reaches e4:e3-e4>, it attacks <the f5 bishop:@f5>, and that bishop must move.', b: '<Castle:e8-g8> and <hold e4 with bishop and knight:f5+e4,f6+e4>. Later, break <with c5:c6-c5>.' } },
    ],
  },
];
