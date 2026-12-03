# Mindfield — Plan

A classroom review-game platform. The teacher hosts a game on the classroom TV;
students join on their own phones, tablets, or computers and answer questions
the teacher loads. Correct answers power their progress in the game; wrong
answers show feedback. Mindfield is the umbrella; it will hold several games.

## Architecture

| Piece | Where | Role |
|---|---|---|
| Website (TV page, student page, art) | GitHub Pages (https://fractalated.github.io/mindfield/), deployed from `site/` | Static files only |
| Room relay | Cloudflare Worker `mindfield` (https://mindfield.fractalated.workers.dev) + Durable Object (one per game room), in `worker/` | Holds WebSocket connections for TV and devices; join codes; short-lived backup snapshot so a refresh doesn't end a game |
| Game logic ("referee") | Teacher's browser on the TV | Holds questions and answer key, judges answers, runs the game |
| Student device | Browser | Thin controller: question, choices, feedback, movement controls |

- The answer key never leaves the teacher's browser.
- Question sets are **never** committed to this repo (it is public). The
  teacher loads a spreadsheet file at game start.

## Decisions so far

- **Players:** real name (private, teacher only) + nickname (shown on screen).
  Real names travel through the relay but are not kept; the room backup is
  deleted when the game ends. Optional class roster upload to flag name typos.
- **Teacher report:** CSV download at end of game.
  By student: name, nickname, score, % correct, each answer, time taken.
  By question: % correct, most common wrong answer.
- **Student report:** end-of-game summary on the device (score, rank, missed
  questions with correct answer and explanation). Share button uses the
  device's share menu (Web Share API) with copy/email fallback.
  Teacher toggle: include or hide correct answers in student reports.
- **Pacing:** both, chosen per game — self-paced or teacher-paced.
  In teacher-paced tag, rounds alternate: answer a question, then a short
  chase burst powered by how you did.
- **Question types:** multiple choice and true/false.
- **Games (first two):**
  - **Recall Rally** (race) — timer-based end; furthest ahead wins.
    Correct = forward, streak = boost, wrong = feedback (acts as a stall).
  - **Brain Freeze** (team tag) — two auto-balanced teams in an arena;
    correct answers charge energy for steering/dashing; tagged players are
    "frozen" and answer questions to thaw out and re-enter.
- **Future game name ideas:** Capture the Fact, Mind the Gap, Memory Lane.
- **Defaults (not yet confirmed by Scott):** auto-balanced teams; reports are
  per game only; question sets via spreadsheet template; sized for ~35 players.

## Phases

1. School network test — join a code on school Wi-Fi from Chromebooks, iPads,
   and phones; confirm WebSockets and the domain aren't blocked.
2. Quiz core — join, private names + nicknames, questions, feedback,
   leaderboard, both pacing modes.
3. Reports — teacher CSV, student share, optional roster.
4. Recall Rally (race).
5. Brain Freeze (team tag).
6. Polish — question editor, reconnects, removing players, sound.

## Cost

Expected $0/month: GitHub Pages (public repo) + Cloudflare Workers Free plan
(Durable Objects on the Free plan use SQLite storage). Upgrade path: Workers
Paid, $5/month minimum, if ever needed.
