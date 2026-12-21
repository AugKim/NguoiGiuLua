'use strict';
/* ================= TRẠNG THÁI ================= */
const TILE=40,COLS=32,ROWS=20,W=COLS*TILE,H=ROWS*TILE,SAVE_KEY='nguoiGiuAnhSang.v3';
const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const overlay=document.getElementById('overlay'),toastEl=document.getElementById('toast'),tipEl=document.getElementById('tip');

function fresh(){return{chapter:0,light:60,flames:Array(7).fill(false),frags:Array(7).fill(false),inv:{},stats:{right:0,wrong:0},finished:false,started:false,
  ch:CHAPTERS.map(()=>({solved:{},taken:{},talked:false,seen:false,active:null,tried:{}}))}}
let S=fresh();
function load(data){if(data&&Array.isArray(data.ch)&&data.ch.length===7)S=Object.assign(fresh(),data)}
try{load(JSON.parse(localStorage.getItem(SAVE_KEY)||'null'))}catch(e){}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
window.claude?.hot?.snapshot?.(()=>S);

let grid=[],ents=[],hazards=[],safeTrail=[],start={x:60,y:60},T=0,keys={},focus=null,hitCool=0,flash=0,sound=false,audio=null;
const player={x:60,y:60,r:12,dir:1,step:0,speed:2.7};
const C=()=>CHAPTERS[S.chapter], ST=()=>S.ch[S.chapter];
const lightR=()=>55+S.light*1.7;
const flamesCount=()=>S.flames.filter(Boolean).length;
const unlocked=i=>i===0||S.flames[i-1];
const hash=(a,b)=>{let h=(a*374761393+b*668265263)^0x5bd1e995;h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967295};


/* ================= TẢI CHƯƠNG ================= */
function loadChapter(i,intro=true){
  S.chapter=i;const c=CHAPTERS[i],st=S.ch[i];grid=[];ents=[];hazards=[];
  c.map.forEach((row,r)=>{grid[r]=[];for(let col=0;col<COLS;col++){
    const ch=row[col]||'#',x=col*TILE+TILE/2,y=r*TILE+TILE/2,k=r+','+col;let base='.';
    if('#~='.includes(ch))base=ch;
    else if(ch==='P')start={x,y};
    else if(ch==='N'){ents.push({kind:'npc',x,y});base='E'}
    else if(ch==='A'){ents.push({kind:'altar',x,y});base='E'}
    else if(ch==='G'){ents.push({kind:'gate',x,y});base='E'}
    else if(ch==='S'){if(!st.taken[k])ents.push({kind:'scroll',x,y,k})}
    else if(ch==='o'){if(!st.taken[k])ents.push({kind:'orb',x,y,k})}
    else if(c.puzzles[ch]){ents.push({kind:'station',x,y,key:ch});base='E'}
    else if(/[a-z]/.test(ch)&&Object.values(c.puzzles).some(p=>p.targets&&p.targets[ch])){const pk=Object.keys(c.puzzles).find(p=>c.puzzles[p].targets&&c.puzzles[p].targets[ch]);ents.push({kind:'marker',x,y,ch,pk});base='E'}
    else if(ch==='L'){base=c.hazardOn||'.';hazards.push({x,y,ox:x,vx:hash(r,col)>.5?1:-1,base,kind:c.hazard})}
    else if(c.items[ch]){if(!st.taken[k])ents.push({kind:'item',x,y,k,ch})}
    grid[r][col]=base;}});
  player.x=start.x;player.y=start.y;keys={};safeTrail=[];
  paintBg();save();updateUI();
  if(intro&&!st.seen)chapterIntro();
}
const tileAt=(px,py)=>{const c=Math.floor(px/TILE),r=Math.floor(py/TILE);if(r<0||c<0||r>=ROWS||c>=COLS)return'#';return grid[r][c]};
const solid=(px,py)=>'#~E'.includes(tileAt(px,py));
function blocked(x,y,r){return solid(x-r,y-r)||solid(x+r,y-r)||solid(x-r,y+r)||solid(x+r,y+r)}
