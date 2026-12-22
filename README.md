# Chess opening trainer

Learn chess openings by understanding them, not by memorising them.

**Open it:** https://posener.github.io/chessopenings/

- **Learn** gives the problem in each position, the move that solves it, and the reason. Everything is drawn on the board and can be read aloud.
- **Practice** explains nothing: you find the moves. Every lesson can skip straight to practice. Stuck? The hint button gives one hint at a time: the opponent's last move, what the position asks for, which piece to move, and where.
- 33 opening lines, as White, as Black, or both: 81 lessons on one path of seven levels. In practice of both sides you find every move in the game. The trainer suggests what to learn next and when to go back to a line.
- Lines you practice without a mistake come back after 1, 3, 7, 16, 35 and 90 days.
- Every position opens on Lichess for analysis.

Progress is kept in your browser. Sign in with Google (in the menu) to sync it across your devices: the small sync server in `sync/` is a Cloudflare Worker with a D1 database, and it stores only Google's account number and your lesson records. Reading aloud uses your device's own voice. On devices with WebGPU, the menu also offers a natural voice (Kokoro), which runs on the device after a one-time download of about 350 MB, if the device turns out fast enough.

## Install it on your phone

It installs as an app: it opens full screen from your home screen and works offline.

- **Android (Chrome):** open the menu (the ☰ button above the board) and tap **Install as an app**. Or use Chrome's menu, **Add to Home screen**.
- **iPhone and iPad:** in Safari, tap **Share**, then **Add to Home Screen**.

It is plain HTML, CSS and JavaScript with no build step. The only library, for the natural voice, loads only when that voice is switched on. `node check.js` checks the rules engine, every line and every arrow drawn in the lessons.
