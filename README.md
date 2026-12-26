# Chess opening trainer

Learn chess openings by understanding them, not by memorising them.

**Open it:** https://posener.github.io/chessopenings/

- **Learn** tells every move, yours and your opponent's, in one comment: the move, why it was played, and what the position is like after it. Yours is named and shown with an arrow; once you make it (auto play does it for you), it is explained. Your opponent’s is named, played by itself, then explained. The explanation stays greyed out until the piece has moved. Everything is drawn on the board and can be read aloud. Tap a move named in the text to see its arrow, or ▶ after a series of moves to see them played. Well-known opening moves that an earlier lesson taught, such as 1.e4, the Italian Game or the Queen’s Gambit, are not taught again: they play on the first page, which links to that lesson.
- Where opponents often play something the lessons do not cover, a short note says how to answer it.
- **Practice** explains nothing: you find the moves, and the replies come by themselves. Every lesson can skip straight to practice. Stuck? The hint button gives one hint at a time: the opponent's last move, what the position asks for, which piece to move, and where.
- 41 opening lines, as White, as Black, or both: 89 lessons in eight levels, starting with the Italian as White and the main defences as Black, with practice of both sides as a bonus. In practice of both sides you find every move in the game. The trainer suggests what to learn next and when to go back to a line.
- Lines you practice without a mistake come back after 1, 3, 7, 16, 35 and 90 days.
- Every position opens on Lichess for analysis.
- **Mobile Chess Board** (in the menu): play a friend on one phone. A series with a time control, a running score, clocks, and every game kept for review.

Progress is kept in your browser. Sign in with Google (in the menu) to sync it across your devices: the small sync server in `sync/` is a Cloudflare Worker with a D1 database, and it stores only Google's account number and your records: lessons, and the series and games of the Mobile Chess Board, with any player names typed for them. Reading aloud uses your device's own voice.

## Install it on your phone

It installs as an app: it opens full screen from your home screen and works offline.

- **Android (Chrome):** open the menu (the ☰ button above the board) and tap **Install as an app**. Or use Chrome's menu, **Add to Home screen**.
- **iPhone and iPad:** in Safari, tap **Share**, then **Add to Home Screen**.

It is plain HTML, CSS and JavaScript with no build step. `node check.js` checks the rules engine, every line, every arrow and named move in the lessons, and the rules of a game between two players.
