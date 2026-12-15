"use strict";
// Twin Peaks Cottage — an original spot-the-difference game.
// Six hand-drawn SVG cottage scenes; each copy hides 7 differences.
const LEVELS=[
 {name:"Morning Cottage",sky:["#8ecae6","#fef3c7"],hill:"#7fb069",hill2:"#588157",roof:"#bc4749",wall:"#fff3d6",sun:"#ffd166",tree:"#386641",diffs:["sun","cloud","window","door","apples","cat","kite"]},
 {name:"Golden Afternoon",sky:["#f4a261","#ffe8c2"],hill:"#90a955",hill2:"#606c38",roof:"#9d4edd",wall:"#fff1d6",sun:"#ff8500",tree:"#31572c",diffs:["smoke","bird","flower","fence","window","sun","cat"]},
 {name:"Berry Dusk",sky:["#5e548e","#f2c6de"],hill:"#40916c",hill2:"#1b4332",roof:"#e63946",wall:"#ffeedd",sun:"#ffb703",tree:"#14532d",diffs:["kite","apples","cloud","door","bird","flower","smoke"]},
 {name:"Mint Meadow",sky:["#90e0c0","#f1fa8c"],hill:"#74c69d",hill2:"#2d6a4f",roof:"#4361ee",wall:"#ffffff",sun:"#ffee32",tree:"#1b4332",diffs:["window","cat","fence","sun","kite","apples","cloud"]},
 {name:"Rose Sunset",sky:["#ff8fa3","#ffe5d9"],hill:"#95d5b2",hill2:"#40916c",roof:"#6a4c93",wall:"#fff8ec",sun:"#ff595e",tree:"#2d6a4f",diffs:["flower","smoke","door","bird","cat","window","fence"]},
 {name:"Starlight Lane",sky:["#14213d","#4361ee"],hill:"#2d6a4f",hill2:"#081c15",roof:"#fca311",wall:"#e5e5e5",sun:"#f1fa8c",tree:"#0b3d2e",diffs:["sun","kite","apples","smoke","cloud","flower","door"]},
];
const SPOTS={sun:[682,92,58],cloud:[150,88,66],window:[392,318,52],door:[492,420,58],apples:[128,330,70],cat:[610,512,58],kite:[300,120,62],smoke:[548,196,54],bird:[452,96,52],flower:[238,522,62],fence:[88,452,66]};
let level=0,found=new Set(),score=0,hints=3,seconds=0,timer=null,wrong=0;
const $=id=>document.getElementById(id);
function snd(f,d=.15,type="sine",g=.12){try{const a=snd.ctx||(snd.ctx=new(window.AudioContext||webkitAudioContext)());const o=a.createOscillator(),v=a.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,a.currentTime);v.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.connect(v).connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}}
function scene(L,copy){
 const d=id=>copy&&L.diffs.includes(id);
 const apples=[[92,300],[140,272],[168,322],[112,352],[156,368]].filter((_,i)=>!(d("apples")&&i%2===0))
   .map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#e63946"/><path d="M${p[0]} ${p[1]-12} q6-10 14-8" stroke="#386641" stroke-width="4" fill="none"/>`).join("");
 const flowers=[180,238,300,660,720].map((x,i)=>{const c=d("flower")&&i===1?"#4361ee":["#ef476f","#ffd166","#f78c6b","#c77dff","#ff8fa3"][i];
   return `<g><path d="M${x} 560 V512" stroke="#2d6a4f" stroke-width="6"/>${[0,72,144,216,288].map(a=>`<circle cx="${x+16*Math.cos(a*Math.PI/180)}" cy="${500+16*Math.sin(a*Math.PI/180)}" r="13" fill="${c}"/>`).join("")}<circle cx="${x}" cy="500" r="10" fill="#fff3b0"/></g>`}).join("");
 const fence=[30,80,130,180].map((x,i)=>`<rect x="${x}" y="${d("fence")&&i===1?452:428}" width="18" height="${d("fence")&&i===1?66:90}" rx="6" fill="#b08968"/>`).join("");
 const kiteY=d("kite")?168:120;
 return `<svg class="scene" viewBox="0 0 800 600" role="img" aria-label="${L.name}">
 <defs><linearGradient id="sky${copy?'R':'L'}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.sky[0]}"/><stop offset="1" stop-color="${L.sky[1]}"/></linearGradient></defs>
 <rect width="800" height="600" fill="url(#sky${copy?'R':'L'})"/>
 ${level===5?Array.from({length:42},(_,i)=>`<circle cx="${(i*173)%800}" cy="${(i*97)%240+18}" r="${2+(i%3)}" fill="#fff" opacity=".9"/>`).join(""):""}
 <circle cx="682" cy="92" r="${d("sun")?38:52}" fill="${d("sun")?"#e0e1dd":L.sun}"/>
 <g fill="#ffffff" opacity=".95">${d("cloud")?"":`<ellipse cx="150" cy="88" rx="74" ry="30"/><ellipse cx="196" cy="70" rx="48" ry="26"/>`}
 <ellipse cx="520" cy="70" rx="58" ry="22"/><ellipse cx="556" cy="56" rx="36" ry="18"/></g>
 ${d("bird")?"":`<g stroke="#343a40" stroke-width="5" fill="none" stroke-linecap="round"><path d="M428 100 q12-14 24 0 q12-14 24 0"/><path d="M478 128 q9-11 18 0 q9-11 18 0"/></g>`}
 <g><path d="M300 ${kiteY} l34 42 l-34 42 l-34-42 Z" fill="${d("kite")?"#118ab2":"#ef476f"}"/><path d="M300 ${kiteY} v84 M266 ${kiteY+42} h68" stroke="#fff" stroke-width="4"/><path d="M300 ${kiteY+84} q-26 60 8 104" stroke="#343a40" stroke-width="3" fill="none" stroke-dasharray="7 6"/></g>
 <path d="M0 380 Q200 280 420 368 T800 350 V600 H0Z" fill="${L.hill}"/>
 <path d="M0 470 Q260 400 520 462 T800 448 V600 H0Z" fill="${L.hill2}"/>
 <g>${fence}<rect x="18" y="452" width="220" height="12" fill="#8a5a3b"/></g>
 <g><rect x="118" y="352" width="26" height="118" rx="10" fill="#7f4f24"/><circle cx="132" cy="316" r="86" fill="${L.tree}"/><circle cx="82" cy="352" r="52" fill="${L.tree}"/><circle cx="186" cy="350" r="54" fill="${L.tree}"/>${apples}</g>
 <g><rect x="322" y="300" width="238" height="196" rx="12" fill="${L.wall}"/>
 <path d="M300 308 L441 196 L582 308Z" fill="${L.roof}"/><rect x="520" y="196" width="42" height="84" fill="#9c6644"/>
 ${d("smoke")?"":`<g fill="#e9ecef" opacity=".9"><circle cx="548" cy="176" r="17"/><circle cx="566" cy="146" r="23"/><circle cx="592" cy="112" r="29"/></g>`}
 <rect x="356" y="336" width="72" height="72" rx="10" fill="${d("window")?"#343a40":"#ffd60a"}" stroke="#7f4f24" stroke-width="8"/><path d="M392 336v72M356 372h72" stroke="#7f4f24" stroke-width="6"/>
 <rect x="466" y="366" width="62" height="130" rx="28" fill="${d("door")?"#118ab2":"#bc4749"}"/><circle cx="514" cy="434" r="7" fill="#ffd166"/>
 <path d="M322 496 h238 l26 34 H296Z" fill="#adb5bd"/></g>
 <path d="M430 600 Q470 540 452 500 L512 500 Q540 548 586 600Z" fill="#e9c46a"/>
 ${flowers}
 ${d("cat")?"":`<g><ellipse cx="614" cy="528" rx="44" ry="27" fill="#343a40"/><circle cx="652" cy="506" r="24" fill="#343a40"/><path d="M636 490 l-6-22 20 12M662 488 l8-20 12 20" fill="#343a40"/><circle cx="645" cy="504" r="4" fill="#ffd166"/><circle cx="660" cy="504" r="4" fill="#ffd166"/><path d="M574 522 q-42-8-38-48" stroke="#343a40" stroke-width="13" fill="none" stroke-linecap="round"/></g>`}
 <g class="marks"></g></svg>`;
}
function render(){
 const L=LEVELS[level];
 $("leftPic").innerHTML=scene(L,false);$("rightPic").innerHTML=scene(L,true);
 document.querySelectorAll("svg.scene").forEach(s=>s.addEventListener("click",onClick));
 $("lvl").textContent=(level+1)+" / "+LEVELS.length;
 $("found").textContent=found.size;$("left").textContent=L.diffs.length-found.size;
 $("score").textContent=score;$("hints").textContent=hints;
 $("dots").innerHTML=L.diffs.map(d=>`<span class="dot ${found.has(d)?"on":""}"></span>`).join("");
 $("nextBtn").disabled=found.size<L.diffs.length;
}
function mark(id,cls="marker"){
 const[x,y,r]=SPOTS[id];
 document.querySelectorAll(".marks").forEach(g=>{g.innerHTML+=`<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`});
}
function markAll(){found.forEach(id=>mark(id))}
function onClick(e){
 const L=LEVELS[level],rect=e.currentTarget.getBoundingClientRect();
 const x=(e.clientX-rect.left)/rect.width*800,y=(e.clientY-rect.top)/rect.height*600;
 const hit=L.diffs.find(id=>!found.has(id)&&Math.hypot(x-SPOTS[id][0],y-SPOTS[id][1])<=SPOTS[id][2]+14);
 if(hit){found.add(hit);score+=100;snd(880,.18);setTimeout(()=>snd(1320,.22),90);render();markAll();
   $("msg").textContent=found.size===L.diffs.length?"All found — brilliant eyes! 🎉":`Found one! ${L.diffs.length-found.size} to go.`;
   if(found.size===L.diffs.length){clearInterval(timer);score+=Math.max(0,300-seconds*2);render();markAll();
     $("winText").textContent=`${L.name} solved in ${fmt(seconds)} with ${wrong} wrong clicks. Score: ${score}`;
     setTimeout(()=>$("win").showModal(),450);snd(1046,.3);setTimeout(()=>snd(1568,.4),160);}
 }else{wrong++;score=Math.max(0,score-25);snd(160,.2,"sawtooth",.06);
   const b=e.currentTarget.closest(".board");b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");
   $("msg").textContent="Nope — nothing different there. −25";render();markAll();
   document.querySelectorAll(".marks").forEach(g=>{g.innerHTML+=`<path class="wrong" d="M${x-16} ${y-16} L${x+16} ${y+16} M${x+16} ${y-16} L${x-16} ${y+16}"/>`});}
}
function fmt(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function start(lv){level=lv;found=new Set();hints=3;seconds=0;wrong=0;$("time").textContent="0:00";
 $("msg").textContent=LEVELS[lv].name+": click a difference on either picture.";
 clearInterval(timer);timer=setInterval(()=>{seconds++;$("time").textContent=fmt(seconds)},1000);render()}
$("hintBtn").onclick=()=>{const left=LEVELS[level].diffs.filter(d=>!found.has(d));
 if(!left.length||hints<=0)return;hints--;score=Math.max(0,score-50);render();markAll();mark(left[0],"hintring");
 $("msg").textContent="Hint: look inside the blue ring. −50";snd(660,.2)};
$("restartBtn").onclick=()=>start(level);
function next(){if(level<LEVELS.length-1)start(level+1);else{$("msg").textContent="🏆 You finished every cottage! Final score: "+score;score=0;start(0)}}
$("nextBtn").onclick=next;$("winNext").onclick=()=>{$("win").close();next()};
document.addEventListener("keydown",e=>{if(e.key==="h")$("hintBtn").click();if(e.key==="r")start(level);if(e.key==="Enter"&&!$("nextBtn").disabled)next()});
start(0);
