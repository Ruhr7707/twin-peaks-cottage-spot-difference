// Screenshot helper: drives headless Chrome over CDP, clicks real
// difference spots so markers/counters show, saves 4 screenshots.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const chrome = process.env.HOME + "/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome";
const url = "file://" + process.cwd() + "/game/index.html";
const proc = spawn(chrome, ["--headless","--no-sandbox","--disable-gpu",
  "--remote-debugging-port=9333","--window-size=1600,880","about:blank"], {stdio:"ignore"});
const sleep = ms => new Promise(r=>setTimeout(r,ms));
await sleep(1500);
const targets = await (await fetch("http://127.0.0.1:9333/json")).json();
const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
await new Promise(r=>ws.onopen=r);
let id=0; const pending=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data); if(pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};
const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}))});
await send("Page.enable"); await send("Runtime.enable");
await send("Page.navigate",{url}); await sleep(900);
async function ev(expr){const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});
  if(r.result.exceptionDetails) console.error(JSON.stringify(r.result.exceptionDetails).slice(0,400)); return r.result.result?.value}
async function shot(name){const r=await send("Page.captureScreenshot",{format:"png"});
  writeFileSync("screenshots/"+name, Buffer.from(r.result.data,"base64")); console.log(name)}
const clickSpot=(x,y)=>ev(`(()=>{const s=document.querySelectorAll('svg.scene')[1],r=s.getBoundingClientRect();
  s.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+${x}/800*r.width,clientY:r.top+${y}/600*r.height}));return document.getElementById('found').textContent})()`);
// Level 1: find sun + cat, leave 5 unfound
console.log("found:", await clickSpot(682,92), await clickSpot(610,512)); await sleep(300);
await shot("01-level1-found2.png");
// finish level 1, screenshot win dialog
for(const [x,y] of [[150,88],[392,318],[492,420],[128,330],[300,120]]) await clickSpot(x,y);
await sleep(800); await shot("02-level1-complete.png");
await ev(`document.getElementById('winNext').click()`); await sleep(400);
// Level 2: find smoke + window
await clickSpot(548,196); await clickSpot(392,318); await sleep(300);
await shot("03-level2.png");
// jump to final level via next after solving quickly is long; instead reload and use hint shot
await send("Page.navigate",{url}); await sleep(800);
await ev(`document.getElementById('hintBtn').click()`); await sleep(300);
await shot("04-hint.png");
ws.close(); proc.kill();
