# The Lantern Keeper — Escape Room

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/mrrrph00/lantern-keeper-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/mrrrph00/lantern-keeper-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

A complete, original escape room game in a single frame: the lighthouse
keeper's room at dusk, drawn as hand-built SVG art. A storm has locked you
in behind three locks — brass, silver, and iron.

- **Brass key** — hidden under the keeper's logbook on the desk.
- **Iron key** — behind the harbour keypad; the tide chart on the wall
  circles the low-tide hour in plain sight.
- **Silver key** — inside the dial safe; the painting's three beams carry
  the combination.

Clues in plain sight, a keypad, a dial safe, a hint button, an escape
timer, and an inventory bar that fills as you find each key. Collect all
three, tap the door, and walk out into the dawn.

## Play

Open `game/index.html` in a desktop or mobile browser. No network, no
build step, no dependencies — one static file, mouse or touch.

## Layout

- `game/index.html` — the whole game (SVG scene, CSS, JS inline).
- `main.ts` — Node 22 entrypoint; copies `game/` to `out/` for the harness.
- `vendor/makefun-game.ts` — copied unchanged from the official kit.
- `screenshots/` — real renders of the game.

Bounty: https://make.fun/bounty/best-escape-room-game-20261221-1600

MIT licensed. Original art, names, and code.
