# Twin Peaks Cottage — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Ruhr7707/twin-peaks-cottage-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Ruhr7707/twin-peaks-cottage-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original, complete spot-the-difference game that plays offline in a
desktop browser from its own files. No network requests, no dependencies.

## Play

Open `game/index.html` in a desktop browser.

- Two near-identical cottage pictures side by side; the copy hides
  7 differences per level.
- Click a difference on either picture: red markers appear on both,
  the Found/Left counter and progress dots update.
- 6 levels (Morning Cottage → Starlight Lane), each with its own
  palette and difference set: sun, cloud, kite, window light, door
  colour, apples, cat, chimney smoke, birds, flower, fence.
- Timer, score (+100 per find, −25 wrong click, −50 hint, time bonus),
  3 hints per level, restart, next level, win dialog, sound effects
  (WebAudio, generated — no audio files).
- Keyboard: `h` hint, `r` restart, `Enter` next level.

## Hand in / build

Node.js 22.18 or later. `main.ts` is the make.fun hand-in program: it
copies `game/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library in
`vendor/makefun-game.ts`. Outside the grader, point it at a local
directory instead:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The playable game itself needs no build step: `game/index.html` is a
single static page with the styles from `style.css` and the logic from
`game.js` inlined.

## Files

- `main.ts` — make.fun hand-in program (Node 22, runs TypeScript as-is)
- `vendor/makefun-game.ts` — vendored make.fun game library, unmodified
- `game/index.html` — the playable game (static, offline)
- `game.js` — game logic and hand-drawn SVG scenes (inlined into the page)
- `style.css` — page styling (inlined into the page)
- `screenshots/` — real renders: level 1 with 2 found / 5 left,
  level complete, level 2, hint ring
- `shots.mjs` — screenshot helper (headless Chrome over CDP)

## License

MIT
