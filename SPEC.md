# Chess opening trainer: specification

This file says what the app does and how it must behave. It describes the app as it is now.
Every change follows it, and every change that affects it updates it (see [AGENTS.md](AGENTS.md)).

## Purpose

Teach chess openings by their reasons, not by memory. The player learns why each move is played and
what the position is like after it, in words, drawings and voice. Then the player practices the moves
until they stay. The app is also a chess board for two people on one phone, the Mobile Chess Board.

Words used here:

- **Opening**: a named group, such as the Italian Game.
- **Line**: one sequence of moves in an opening. There are 41.
- **Lesson**: a line from one side: White, Black, or both sides. There are 89. Progress is kept for each.
- **Learn** and **Practice**: the two modes. Learn explains each move. Practice asks for the moves.

## Platform

- The app is plain HTML, CSS and JavaScript, with no build step and no libraries. Fonts come from Google Fonts.
- Open to anyone, with no account needed.
- Published by GitHub Pages from `main`: https://posener.github.io/chessopenings/
- Can be installed as an app, and works offline. Files come from the network when it answers within
  3 seconds, else from the offline copy.
- Made for phones first, and works on desktop.
- My journey and the opening list follow the device's light or dark setting. Animations are off when the
  device asks for reduced motion.

## My journey (the home screen)

- The app opens here, at the top of the page, and does not scroll by itself. A reload or a link to a
  lesson or to the Mobile Chess Board opens that instead.
- The top bar has the menu button, the app name, "X of Y mastered" and, when lessons are due,
  "N to go back to". A lesson is mastered once it was practiced with no mistakes. Bonus lessons are not
  counted in "X of Y".
- The **Next** card says what to do now and why, with one button. **I'm feeling lucky** shows once
  something was learned. It starts practice of a random learned lesson, avoiding the latest ones
  where there is a choice.
- Below are eight levels. Each is one path of lessons, with White and Black mixed. The level title shows
  "X of Y" of the path mastered on the right.
- Under some paths are the level's **bonus** lessons, practice of both sides, on a path of their own.
- The top bar, the Next card and the level title stay on screen while scrolling.
- Each stop on a path has a short name, a small pawn icon for the side (White, Black or both) and a state:
  - The new lesson recommended next: highlighted and labelled "Next".
  - Due, or recommended to go back to: a round arrow.
  - Mastered: the number of clean runs, such as "3×".
  - Started but not mastered: "Almost there".
  - New: its number on the path.
- The path is solid after mastered lessons.
- A mastered lesson opens in Practice, any other in Learn. Practice of both sides always opens in Practice.
- Coming back from a lesson scrolls smoothly to its stop and makes it pulse.

## Lesson screen

- A bar with the menu button, the lesson name (with level, side and the variation reached) and the
  My journey button. Then the board, the text card and the buttons.
- The buttons:
  - **Back** and **Forward**.
  - **Auto play**, in Learn only. It is remembered.
  - **Hint**, in Practice only.
  - **Start this line again**.
  - **Turn the board**: plays the other side of the same opening, in the same line where there is one,
    else the closest one. In practice of both sides it only turns the board.
  - **Lichess**: opens its analysis board with the same moves, side and move number.
- On wide screens the title bar stays at the top. It takes the menu button (left of the title) and the
  My journey button, and has a button for the recommended next step. The moves so far, with the variation
  names, are listed under the buttons and can be tapped.

### Start of a lesson

- Learn starts with a first page: the line's idea for that side, under the lesson's name and side. The board
  shows the position the idea is about, not the start: it plays the moves up to there, "After 3.Bb5", and then
  each sentence draws what it says. The player's record follows.
- Its buttons are "Start" and "Skip to practice". Once heard, they are "Skip to practice" and "Learn it again".
  A tap on the board starts the lesson too. The lesson begins from the first move.
- Small icons open the same line from the other side, or for both sides.
- Learn buttons that replay a line go straight to the first move.
- Practice shows the record until the player's first move, with the side icons and a "Learn it" or
  "Learn it again" button (not for both sides).
- A lesson with bonus lines offers each for practice there, above the record.
- The record shows the history of practice runs (a green ✓ for a clean one, else the number of mistakes
  in red), when the lesson was last played, the next review, and each missed move with how often and
  when. Tapping a missed move shows its position and an arrow.

## Learn

### One screen for each move, in two steps

1. **Title.** "Your move: pawn to e4" or "White: pawn to e4" is shown and read. The explanation is
   already on the card, greyed out, and nothing of it is drawn yet.
2. **Explanation.** It lights up, is read and is drawn.

A piece that moves by itself does so while its title is read. With the voice off, it moves after the title has
shown for a moment.

Both sides work the same way, except for who moves the piece:

- The other side's piece always moves by itself, as its title is read.
- For the player's move, an arrow shows it. The player makes it, or presses Forward. With auto play on,
  it is made for them, as the title is read.

After the explanation, Forward goes to the next move. With auto play on, this happens by itself once the
explanation was read, or after the time reading takes when the voice is off.

### What a comment says

1. Why the move was played.
2. On a new line, what the position is like after it, where there is something to say that the board does
   not already show.

Then, in a box of its own, where it applies:

- The variation the line is now in, such as "From now on it is the Two Knights Defence, a branch of the
  Italian Game."
- Moves that other lessons play here: "So far it is the X. Other option is: 3...Nf6 for the Y." The move
  can be shown on the board, the name opens that lesson, and grey arrows carry each name. Left out when
  there are more than four, or more than two on the first move.
- For the other side's moves, what else is often played instead, and the usual answer.
- **Bonus** lines, such as a trap: a deeper line is left out of the comment and offered by its name, with a ▶.

Until a lesson has been finished once, a comment on the player's own move that was already heard in
another finished lesson (same side, same position) is shown but not read again. "Say it again" reads it.

### Wrong moves, Back and the end

- A wrong move is not made. The card says why: it loses material (and the board shows how), it belongs to
  another lesson, or it does not solve the problem. It does not count as a miss. Auto play waits.
- Back goes back through the moves. The player's own move opens at its first step, so it can be made
  again. The other side's move shows already made, with its explanation.
- Moves of a well-known opening that an earlier lesson on the journey taught, such as 1.e4, 1.e4 e5
  2.Nf3 Nc6 or the Italian Game, are not explained again. They are on one page, "Start from the X",
  which plays them on the board, and the name opens that earlier lesson (in the same colour where there
  is one). The longest such opening counts, and the lesson teaches from there. Practice still asks for
  every move.
- A lesson ends with "Your plan from here" and the buttons "Learn again" and "Practice".

## Practice

- The player finds every move of their side. The other side answers by itself. Nothing is explained
  ahead, unless the player asks for a hint.
- The card names the other side's last move and reads it.
- In practice of both sides every move is the player's. Whose turn it is shows, but is not read aloud.
- Back and Forward step through the moves played, and there each move shows its comment.

### Wrong moves

The piece does not move, and the card says why:

- A move from another variation: "You are playing the X, but here you need the Y."
- A move from another lesson: it names the lesson.
- Anything else: it is not this line's move, with a pointer to Hint.

A wrong move counts as a miss, unless a lesson for the same side plays it after the same moves.

### Hints

Each press of Hint gives one more:

1. What the other side's last move did.
2. What the position asks for.
3. Which piece to move. It is highlighted.
4. Where to. An arrow shows the move.

Hints 3 and 4 count as a miss. A hint with nothing to say is left out, such as hint 1 before the other
side has moved. The button shows how many were used. After the last one it reads them again.

### Premoves

- While the reply is coming, the player can make the next moves ahead, as many as the line still has.
  They are marked in blue and played one by one after each reply.
- A premove that turns out wrong drops the rest. A tap away from the player's pieces takes them back.
- Not in practice of both sides.

### Summary

One screen, with no second screen after it, and the same layout for every result:

- The title: "Perfect", "N moves with a hint" or "N moves missed", with the next review date.
- The moves that were missed (✗) or found with a hint (✓✗), with "used N hints". Tapping one shows its
  position and an arrow.
- "Retry?" with "Learn", "Practice" and the icons that play the line from the other side or for both sides.
- The lesson's bonus lines, where it has any.
- An orange box, "Continue to: X", with its own "Learn" and "Practice". It is left out when there is no
  other line to go to.
- After a miss the recommended button of "Retry?" is highlighted, after a hint its "Practice", and after a
  perfect run the one in the orange box. Forward does the same.
- After practice of both sides, Learn opens the side that missed more.

### Bonus lines

- A lesson's bonus lines can each be practiced, from its first screen or the screen after a run. Practice of
  both sides has none.
- It plays from the first move of the game to where the line leaves it, then the line's own moves.
- What is practiced is what is worth playing: the side that meets a trap practices the right answer, a line
  that punishes a mistake is practiced by the side that punishes, and a threat is practiced after the other
  side misses it with a quiet move.
- The lesson's usual move, played where the bonus line leaves it, is not a miss.
- It ends with the same summary. "Retry?" has "Practice" and "Main line", and the other bonus lines are listed.
- A run without mistakes or hints marks the line with ✓. It has no review dates and does not count toward a level.

## Progress and review

### What is kept

- One record for each lesson, under the lesson's key, in the browser's local storage.
- A run is clean with no miss and no hint. A run with hints and no miss is partly a success: it shows as
  ✓✗ in the record, keeps the level, and does not count as mastered. A line that was due comes back after
  the gap of its level.
- A record has a review level from 0 to 6, a due date, the last 20 runs, the moves that were missed and the
  clean runs of each bonus line.
- Each series and each game on the Mobile Chess Board is a record too, under `match.<series>` and
  `match.<series>.<game>`. A game keeps its moves, result and clocks, and is saved after every move.
- A deleted series or game leaves only a mark that it was deleted, `{deleted: true}`, so that syncing deletes
  it on the player's other devices too.
- Keys never change, and new code must still read old records.

### Review dates

- The gaps are 1, 3, 7, 16, 35 and 90 days.
- A clean run of a new or due lesson moves it up a level. A clean run of a lesson that is not due keeps
  its level and date.
- A run with one miss moves it down a level, with more misses two, never below 1.
- A clean run also counts for other lessons with the same move in the same position.

### What is recommended next

The first of these that applies:

1. Right after a lesson: practice it. Right after a run with hints and no miss: practice it again.
2. Right after a run with misses: the same line. As a lesson if more than two moves were missed or one
   keeps being missed, else as practice.
3. A due lesson. Weak ones first (more than two misses last time, or a move missed again and again), then
   the lowest level, then the longest due. It is offered as a lesson if it was never heard or is weak,
   else as practice. Practice of both sides stays practice.
4. The next new lesson on a level's path, with the reason to learn it. A bonus lesson is never suggested as
   new, but once practiced it comes back for review like any other.
5. Practice of the lesson that is due soonest.

## Read aloud

- The device's own voice. Inside Claude, the menu also offers a choice of Claude's voice, which shows
  Claude's own reading bar. No voices are downloaded.
- On by default, and switched in the menu. Speeds x1, x1.2 and x1.5.
- Sound starts after the first tap, as phones require, and stops when the page is hidden.
- On an iPhone it is heard with the phone on silent too, like a video. Read aloud in the menu turns it off.
- The sentence being read is highlighted, and only its drawings are on the board.
- "Say it again" on the card reads the text again.
- A sentence that does not start is tried once more with the device's default voice, on Android also in the
  other English (British or American). If that is silent too, the menu says so, what to try and what happened.
- When the phone's voice fails on Android, the menu says to force-stop Chrome: Chrome does not reconnect to
  a voice service by itself.
- On Android the voice can take many seconds to get ready. The sentence is left waiting for it and the
  lesson goes on.
- Silence does not switch Read aloud off. Later sentences are still tried, without waiting for them, and
  the message goes once one is heard.

## Board and drawings

- Pieces move by tapping or dragging. Possible squares and the last move are marked.
- Colours:
  - Red arrow: attacks. Dotted red arrow: looks through a piece. Red box: a weak square.
  - Blue arrow: protects or controls.
  - Green dashed arrow: where a piece can go, and moves named in the text.
  - Grey dashed arrow: other options, with the opening's name, and what else is played.
  - Dark box: an important square.
  - Big yellow arrow: the move to make, a missed move, or a move being shown from the text.
- Arrows of named moves carry their move number in the game, at the middle of the arrow, dark for Black.
  Numbers show when there is more than one.
- A drawing appears when its words are read, not before. With nothing being read, all of them show.
- Tapping coloured words or a named move shows only their drawings for three seconds, then all of them
  again. A second tap brings them back at once.
- A move that follows from other named moves, such as 7.Qxd5 after 6.dxc3, has a ▶ after it, one for each
  series. ▶ plays the series on the board, and the card keeps only that line: the sentences about it. Back
  and Forward step through it, and a tap on one of its moves goes there. There is a pause between the moves. ✕, a tap on the board or a second
  tap on ▶ brings the whole comment back.
- A bonus line is closed until tapped. Then the card shows all of it and nothing else, it is read aloud, and
  the board plays its first series. What its words say about the position after a move, such as a queen
  attacking two pieces, is drawn once the board gets there.
- Arrows are above the squares and pieces. The board does not move or resize when things appear around it.

## Mobile Chess Board

Two people play a series of games on one phone. It lies between them, one player at each narrow side. It is
opened from the menu.

### Series

- The first screen has "New series" and the stored series, the latest played first, each with its time, number
  of games and score.
- A new series asks for each player's time: 1+0, 3+2, 5+0, 5+3, 10+0 (preselected), 10+5, 15+10, 30+0, no
  clock, or custom minutes and added seconds. Names are optional. Player 1 sits at this end, Player 2 at the other.
- A series shows the score (1 for a win, a half for a draw), "New game", "Continue game N" when one is not
  finished, who plays White next, and its games, newest first.
- Who plays White in the first game is drawn by lot. After that White goes to whoever had Black in the latest
  game played, so the colours change with every game. A game without a move does not count.
- A finished game can be reviewed move by move, and on Lichess. The review is for one reader, with the player
  from this end at the bottom.
- Each game has a delete button, and the series has "Delete series", which removes its games too. Both ask
  first, with "Cancel" or a tap beside the question as the way out. There is no undo. The score and the game
  numbers follow the games that are left.

### A game

- The board takes the whole screen, seen from above, and everything is the same from both ends. Each player has
  a side turned to face them: name, their own time large, the other time small, and their buttons.
- Each player's pieces face them. Letters and numbers are on all four sides, those on the far side turned.
- The screen does not rotate. Where the browser can, the game goes full screen and locks upright. Where it
  cannot, as on an iPhone, the game turns itself back when the phone is sideways.
- The screen stays on during a game. Nothing is read aloud.
- Pieces move by tapping or dragging, only those of the side to move. The last move, the possible squares and a
  king in check are marked. A pawn reaching the end offers queen, rook, bishop or knight, facing its player.
- The clocks start with White's first move. Added seconds come after each move. Below 20 seconds tenths show.
- **Offer draw**: the other player accepts or declines, and moving instead declines. After a refusal, the next
  offer waits until after one's own move.
- **Resign** asks to be confirmed.
- **Pause** stops the clocks and offers "Resume" and "Save and exit". A paused game is always kept, even
  before the first move, and is continued from its series. Leaving the app or reloading pauses a game that
  has moves. A game left without a pause and without a move is not kept.
- A game ends by checkmate, resignation, agreement, time, stalemate, a position seen three times, fifty moves
  each without a capture or pawn move, or too few pieces to mate. No draw needs to be claimed. Running out of
  time is a draw when the other side cannot mate (a lone king, or one minor piece against a lone king).
- At the end each side shows its result and the score, with "Next game", "Review on Lichess" and "Series".

## Menu and dialogs

- The menu button is at the top left. The menu shows the app name and a close button, and pauses the lesson.
- In the menu: Google sign-in (at the top), My journey, Mobile Chess Board, Browse openings, Instructions,
  Read aloud, Voice speed, Screen always on and Install. Once signed in, the account and Sign out are at the bottom.
- **Browse openings**: each opening with its first moves and both sides' ideas, and each line with buttons
  for White, Black and both, showing the level or due date. A line with missed moves names one. There is
  a search box.
- **Instructions** ("How to think in the opening"): a short guide. It must stay true when behaviour changes.
- **Screen always on** is off by default. It keeps the screen awake only while a board is showing. A game on
  the Mobile Chess Board keeps it awake either way.
- **Install**: where the device allows it, offered once in a sheet from the bottom, and kept in the menu.
  iPhone and iPad get the steps (Share, then Add to Home Screen).

## Layout, keys and address

- On a phone the board, the text card and the buttons fit one screen without scrolling the page.
- A long comment gets smaller text (down to 14px), then loses the other options. What else is played is
  never cut. After that the card scrolls.
- Left and Right are Back and Forward, and never leave a finished line. Tab reaches the board, where arrows
  move between squares and Enter picks up and puts down. Escape closes a shown move.
- The address holds the lesson, the mode and the move, such as `?line=it-quiet&mode=learn&move=3`, and the
  bonus line being practiced.
- A reload goes on from the same place, with the mistakes and hints of the run. A link opened fresh goes
  to that move in Learn, and to the start in Practice.
- Browser back returns to My journey.
- The Mobile Chess Board's address is `?board`, then the series and the game. There, Back goes up one level.

## Sign in and sync

- Optional. Without it everything works and progress stays in the browser.
- Sign in with Google goes to Google's page and back, so Google names this site, and it works in the
  installed app. No client secret is used.
- The server in `sync/` is a Cloudflare Worker with a D1 database. It stores Google's account number,
  hashed session tokens and the records of lessons, series and games. A series record holds the player
  names typed for it. It stores no account name and no email.
- For each record the newer one wins. A change is always newer than the record it replaces, even one from a
  device whose clock is ahead. Syncing runs on start, after a change, when the page is shown
  again and when the network returns. A game in progress is sent when it ends or is left.
- Signing out keeps the progress in the browser.
- Nothing is said while syncing works. Only problems are reported.
- The server takes records of up to 4 KB, under keys of up to 60 letters, digits, `.`, `~`, `-` and `_`,
  and up to about 800 records for a player. Lessons are sent first, 50 records at a time, and a longer record
  stays on the device.
- Browsers may call the server only from the live site, or from port 8766 on the local machine.

## Lesson text (`openings.js`)

Each move has a note: `{problem | why | after | also}`.

| Part | What it says | Where it is used | Drawings are checked on |
|---|---|---|---|
| problem | What the position asks for | Practice, hint 2 | the position before |
| why | Why the move was played | Learn, hint 1 | the position after |
| after (optional) | What the position is like now | Learn, hint 1 | the position after |
| also (optional) | What else is often played instead, and the answer | Learn, other side's moves | the position before |

- Every note has a problem and a why. It is written once for each position and move.
- **Say nothing obvious.** A sentence earns its place by telling what the board and the words before it do
  not already show. No filler, such as that a piece had to come out anyway. Leave the after out when
  there is nothing to add.
- A line's `idea` is its first page: two or three sentences for each side, and `at`, the move of the line after
  which they are shown, such as `3.Bb5`. Their drawings are checked on that position, and the rules below
  for wording and drawings apply to them.
- `++ Title [sides moves]: text` at the end of a part is a bonus line, for a deeper line that would crowd
  the board. Coloured words after a named move in it are about the position after that move. Written in the
  also part it is for the other side's moves, like that part.
- The brackets give the moves the bonus line is practiced with, from where it leaves the game, and who
  practices them: `w`, `b` or `wb`, as in `[w 3...Nd4 4.Nxd4]`. One in the also part is for the side that
  replies.
- Notes are shared by all lines and both sides, so why and after speak of White and Black, never "you".
  Only one side sees the problem and what else is played, so those may say "you".
- The problem must not name or draw the move.
- Plain, clear English. No jokes, no contractions, nothing that sounds lame.
- A claim names the actual moves and draws them. "Wins the pawn back" is not enough without the moves
  that do it. A piece that is stopped or pointed at is named with its square.
- A line of three moves or more that the game does not play goes in a bonus line. The comment keeps a
  few words on what it shows, and the moves may stand in the bonus line only.
- To show that a piece cannot go to a square, name its move and the capture without numbers, as in
  "Ng5 would lose the knight to hxg5". The way there is drawn green and the guard blue.
- Every square, piece or move the text points at is marked, so it can be seen on the board.
- Attacks, protection and control are arrows from the piece, also to empty squares. A box only marks a
  square itself.
- **Every claim is drawn.** A sentence that says something protects, covers, attacks, threatens or pins
  has the arrow for it. `node check.js` flags one that has none, and a square that is named but not marked.
  Where what is claimed is that nothing does, a marked square is enough. The check goes by a list of words,
  so a claim worded another way still needs reading for.
- Named moves are numbered as in the game, such as `8...Nxd4`. A pawn move that follows another move
  needs its own number.
- The text is read aloud, so it must make sense when heard.
- No `;`, `[`, `]`, `{`, `}`, `|` or backticks inside a part, apart from a bonus line's brackets.
- When one unclear comment is reported, fix the similar ones too.

`<words:marks>` ties words to drawings. Separate marks with commas.

| Mark | Meaning |
|---|---|
| `f3!e5` | the piece on f3 attacks e5 |
| `c6+e5` | the piece on c6 protects or controls e5 |
| `b5^e8` | b5 looks at e8 through one piece |
| `f1-c4` | a piece could go there (`f1-c4-b3` for a route) |
| `c8~f5` | the same, with something in the way for now |
| `@d4` | an important square |
| `!f7` | a weak or loose square |

An arrow may start where a move in its sentence ends, to show what the piece will do from there.

## Lines and the journey (`openings.js`, `course.js`)

- An opening has its first moves and its idea for White and for Black, both shown in Browse openings.
- A line has a name, a key for each side it is offered from, its moves with notes, and for each side the idea
  on its first page and a plan.
- A key is where progress is stored. Never change or reuse one.
- Every lesson stands on the journey exactly once, with a short label and one sentence on why to learn it.
- White and Black take turns where they can.
- Level 1 gives the Italian as White, with Black's usual replies, and as Black 1...e5 against 1.e4 and
  1...d5 against 1.d4. Each later level adds lines as White and defences as Black.
- Practice of both sides is a bonus, in the level where both of its colours are done. It does not count
  toward the level.
- Every line has a variation name, and every variation name belongs to a line. A name shown while
  practicing must not give the move away.
- The well-known openings, and the line that teaches each, are listed in `course.js`. A new line that
  teaches one is added there.

## Left out on purpose

These were removed. Do not bring them back unless asked.

- A downloadable "natural" voice, and a slow voice speed.
- Adding your own lines.
- "Play White" and "Play Black" buttons. Turn the board does this.
- A My journey button inside the text card.
- Auto play in Practice, and Hint in Learn.
- A "You play Black" screen, and a second screen after a lesson or a run.
- A button that forgets all progress.
- Messages about syncing while it works.
- A visible "Go back here" label on the journey.
- Scrolling My journey by itself when the app opens.

## Files

| File | What it holds |
|---|---|
| `index.html` | the page, all styles, the menu, the dialogs and the Instructions text |
| `app.js` | screens, Learn and Practice, progress, recommendations, sync, install |
| `openings.js` | the lines and the notes on their moves |
| `course.js` | the levels, the variation names and the well-known openings |
| `lessons.js` | turns notes into sentences, drawings and spoken words |
| `rules.js` | chess rules and notation |
| `voice.js` | reading aloud |
| `match.js` | how a game between two people ends, its score and its clocks |
| `board.js` | the Mobile Chess Board's screens |
| `sw.js` | the offline copy. A new file of the app goes into its list |
| `manifest.webmanifest`, `icons/` | installing |
| `check.js` | checks of the rules, lines, notes, drawings, journey and match rules |
| `sync/` | the sync server |

## Checking and publishing

- Run `node check.js` after any change. It must print only its summary, ending in `bad: 0`.
  `--lines` lists every named move, and `--turns` every variation message.
- Try a change of behaviour in a browser, at phone and desktop width. Serve this folder with any static
  server, such as `python3 -m http.server 8765`.
- Do not try things on the live site while signed in. It changes the synced progress.
- The repository is public. Keep secrets and personal data out of it.
- A push to `main` updates the live site. Then check that the live files are the new ones.
- The sync server is published on its own, from `sync/`, with `npx cf deploy`.
