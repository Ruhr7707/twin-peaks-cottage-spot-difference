// Twin Peaks Cottage — build script.
// Run with Node 22.18+:  node main.ts
// Writes the playable, fully offline game to game/index.html
// by inlining style.css and game.js into one static page.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(root, "style.css"), "utf8");
const js = readFileSync(join(root, "game.js"), "utf8");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Twin Peaks Cottage — Spot the Difference</title>
<style>${css}</style></head><body>
<header>
 <div><h1>Twin Peaks <span>Cottage</span></h1>
 <div class="sub">Two pictures, one sneaky cottage. Find every difference!</div></div>
 <div class="hud">
  <div class="pill">Level <b id="lvl">1 / 6</b></div>
  <div class="pill">Found <b id="found">0</b> · Left <b id="left">7</b></div>
  <div class="pill">Time <b id="time">0:00</b></div>
  <div class="pill">Score <b id="score">0</b></div>
 </div>
</header>
<main>
 <div class="boards">
  <section class="board"><h2>Original <em>look closely…</em></h2><div id="leftPic"></div></section>
  <section class="board"><h2>The Copy <em>something's off!</em></h2><div id="rightPic"></div></section>
 </div>
 <div class="controls">
  <button id="hintBtn">💡 Hint (<span id="hints">3</span>)</button>
  <button id="restartBtn" class="ghost">↺ Restart level</button>
  <button id="nextBtn" disabled>Next level →</button>
  <div id="msg">Click a difference on either picture.</div>
  <div class="dots" id="dots"></div>
 </div>
</main>
<dialog id="win"><h2>🎉 Level complete!</h2><p id="winText"></p>
<button id="winNext">Keep going →</button></dialog>
<script>${js}</script>
</body></html>
`;

mkdirSync(join(root, "game"), { recursive: true });
writeFileSync(join(root, "game", "index.html"), html);
console.log("Wrote game/index.html (" + html.length + " bytes)");
