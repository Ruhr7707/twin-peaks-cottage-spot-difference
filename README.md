# Twin Peaks Cottage — Spot the Difference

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

## Build

Node.js 22.18 or later:

```sh
node main.ts   # inlines style.css + game.js into game/index.html
```

## Files

- `main.ts` — build script (Node 22, runs TypeScript as-is)
- `game.js` — game logic and hand-drawn SVG scenes
- `style.css` — page styling
- `game/index.html` — built, playable game (static, offline)
- `screenshots/` — real renders: level 1 with 2 found / 5 left,
  level complete, level 2, hint ring
- `shots.mjs` — screenshot helper (headless Chrome over CDP)

## License

MIT
