'use strict';
/* Lõi đồ họa 3D: bảng màu từng vùng, vật liệu, khởi tạo trình vẽ */
const HAS3D=typeof THREE!=='undefined';
const glc=document.getElementById('gl');
/* Điện thoại cầm dọc: khung game đứng (3:4), chữ trên màn hình to hơn, bản đồ nhỏ gọn hơn */
const PORTRAIT_MQ=window.matchMedia?matchMedia('(max-width:820px) and (orientation:portrait)'):null,PORTRAIT=!!(PORTRAIT_MQ&&PORTRAIT_MQ.matches);
const DW=PORTRAIT?480:960,DH=PORTRAIT?640:576,MS=PORTRAIT?4:5;
glc.width=DW;glc.height=DH;canvas.width=DW*2;canvas.height=DH*2;glc.style.aspectRatio=DW+'/'+DH;document.body.classList.toggle('portrait',PORTRAIT);
ctx.setTransform(2,0,0,2,0,0);
/* xoay máy giữa dọc và ngang thì nạp lại trang cho khung game đúng tỷ lệ (tiến trình đã được lưu) */
if(PORTRAIT_MQ){const re=()=>{try{save()}catch(e){}location.reload()};PORTRAIT_MQ.addEventListener?PORTRAIT_MQ.addEventListener('change',re):PORTRAIT_MQ.addListener(re)}
const rng=seed=>{let s=seed|0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function R(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const EMO='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const glow2=(()=>{const c=mk(64,64),g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return c})();
const tint2={};
function glowAt(x,y,r,col,al){if(!tint2[col]){const c=mk(64,64),g=c.getContext('2d');g.drawImage(glow2,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,64,64);tint2[col]=c}ctx.globalAlpha=Math.max(0,Math.min(1,al));ctx.drawImage(tint2[col],x-r,y-r,r*2,r*2);ctx.globalAlpha=1}
const vign=(()=>{const c=mk(DW,DH),g=c.getContext('2d'),gr=g.createRadialGradient(DW/2,DH/2,DH*.38,DW/2,DH/2,DW*.62);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=gr;g.fillRect(0,0,DW,DH);return c})();

const TH={
 garden:{bg:'#08171b',skyTop:'#081130',fog:0.052,fogLit:0.02,sky:'#7090c0',gnd:'#1c2a18',hemi:.16,hemiLit:0.55,moon:'#9db8ff',moonI:.28,ground:['#2c5629','#356630','#244a23','#4a7e3c'],path:['#a39d80','#8a8468','#4f4c3e'],tree:'round',leaves:['#1f4f28','#2a6230','#36763a','#1a4222','#3e8040'],trunk:'#4a2e1c',fruit:1,grass:['#3f7a36','#4f8c3e','#2f6a2c','#5a9a44'],flowers:['#f0cf4f','#ec87ad','#ffffff','#a7beff'],parts:'fly'},
 desert:{bg:'#171214',skyTop:'#160f2c',fog:0.042,fogLit:0.016,sky:'#8a7aa8',gnd:'#3a2a1a',hemi:.22,hemiLit:0.62,moon:'#c0c8ff',moonI:.35,ground:['#c29858','#caa262','#b48a4e','#d6b072'],path:['#e0c690','#c9ab76','#9c7e52'],rock:['#8a6038','#a3733f','#7a5232','#b88450'],cliff:['#b07a42','#9a6a3a','#c48a4e'],shrub:['#6a7a3a','#7d6a3a'],parts:'sand'},
 valley:{bg:'#0c1617',skyTop:'#0a1630',fog:0.046,fogLit:0.018,sky:'#7a90b0',gnd:'#2a2a1a',hemi:.18,hemiLit:0.58,moon:'#a8c0ff',moonI:.3,ground:['#77823f','#828d48','#6a743a','#949c58'],path:['#ad8f5e','#957a52','#6a563a'],tree:'olive',leaves:['#5a7444','#6a844e','#7a9458','#4a6438'],trunk:'#5a4430',rock:['#5a5f5a','#6c716a','#4a4e4a','#80857c'],grass:['#8a9a4a','#a0a85a','#6f7d3c'],flowers:['#f0e8c0','#d8b0d8'],parts:'fly'},
 cave:{bg:'#040405',skyTop:'#000000',fog:0.06,fogLit:0.026,sky:'#4a4a6a',gnd:'#100c0a',hemi:.16,hemiLit:0.47,moon:'#7080b0',moonI:.12,ground:['#4a4339','#524a3e','#403a31','#5c5346'],path:['#5e574a','#524b40','#2e2924'],block:['#4a4350','#3c3642','#56505c'],crystal:['#6ad0ff','#9a8aff','#7affd8'],parts:'dust'},
 night:{bg:'#060b15',skyTop:'#040824',fog:0.05,fogLit:0.02,sky:'#5a6aa0',gnd:'#141a10',hemi:.16,hemiLit:0.55,moon:'#a8b8ff',moonI:.32,ground:['#343e2c','#3c4632','#2e3727','#465038'],path:['#7a735f','#676050','#46423a'],tree:'cypress',leaves:['#1f3a26','#28442c','#1a3020','#2e4a30'],trunk:'#3a2a1d',house:['#d0b88c','#bea478','#dcc49a'],grass:['#3c4a30','#4a5a38','#55663e'],flowers:['#e0d8b0','#b8b0e0'],parts:'fly'},
 sea:{bg:'#09101a',skyTop:'#0e1520',fog:0.05,fogLit:0.02,sky:'#607098',gnd:'#1a1a14',hemi:.18,hemiLit:0.58,moon:'#b0c4ff',moonI:.28,ground:['#bea26c','#c6ab76','#b09562','#d2b984'],path:['#d8c290','#c5ae7e','#a38c64'],rock:['#55524f','#6c6762','#4a4744'],cliff:['#6c6762','#5a5652','#807a72'],reed:['#5a7a3a','#6a8a44'],parts:'rain'},
 city:{bg:'#b8975a',skyTop:'#fff3c8',fog:0.03,fogLit:0.01,sky:'#fff0c0',gnd:'#806030',hemi:.45,hemiLit:0.82,moon:'#fff4d0',moonI:.5,ground:['#e0c46e','#e8d088','#d6b964','#f0da98'],path:['#faf3de','#ece1c2','#cbbb8e'],block:['#e0b85c','#d0a64c','#ecc870'],gems:['#4fd0c0','#7f96ff','#ff7aa0','#9fe070','#ffb050','#c08cff'],parts:'spark'}
};
const NPCS=[
 {robe:'#4f7d3a',shade:'#35592a',trim:'#a07e3c',hair:'#5a3a22',beard:'#5a3a22'},
 {robe:'#e6dfcf',shade:'#b4aa98',trim:'#3a5ab0',hair:'#a0a0a0',beard:'#cfcfcf',hood:'#efe8d6'},
 {robe:'#a86a38',shade:'#7a4a26',trim:'#5a3a1e',hair:'#c0602e'},
 {robe:'#6c3c8e',shade:'#4a2868',trim:'#e0b44a',hair:'#2a1e16',beard:'#2a1e16'},
 {robe:'#8a7254',shade:'#665238',trim:'#4a3a28',hair:'#3a2a1a',beard:'#3a2a1a',hood:'#a08a66',staff:1},
 {robe:'#4a6c8e',shade:'#34506c',trim:'#d0b888',hair:'#6a6260',beard:'#8a8480'},
 {robe:'#f2eee2',shade:'#c8c0ae',trim:'#e0b44a',hair:'#eeeeee',beard:'#f6f6f6'}
];

let skyG=null,stoneTex=null,renderer=null,scene=null,camera=null,hemi=null,moon=null,altarL=null,gateL=null,starL=null,heroO=null,fx={},entObjs=new Map(),hazObjs=[],groundTex=null,waterMat=null,camT=null,zoom=1,pathSet=new Set(),mini=null,banner=0,fade=0,lightning=0,lastP={x:0,y:0},walkT=0,moving=false,yaw=0,_v=null,glowTex=null,runeTex=null,brickTex=null,plasterTex=null,waterTex=null;
const MAT={};
function mat(col,o={}){const k=col+JSON.stringify(o);return MAT[k]||(MAT[k]=new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:.85,flatShading:false},o)))}
function basic(col,o={}){return new THREE.MeshBasicMaterial(Object.assign({color:col},o))}
function add(g,geo,m,x,y,z,cast=true){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;g.add(o);return o}
const box=(a,b,c)=>new THREE.BoxGeometry(a,b,c),cyl=(a,b,h,n=10,open=false)=>new THREE.CylinderGeometry(a,b,h,n,1,open),sph=(r,a=12,b=10)=>new THREE.SphereGeometry(r,a,b);
function canvasTex(w,h,fn,wrap){const c=mk(w,h);fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(wrap){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
function glowSprite(col,size,op=1){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:col,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(size,size,1);return s}
const emoT={};
function emojiSprite(e,size){if(!emoT[e])emoT[e]=canvasTex(128,128,(g)=>{g.font='96px '+EMO;g.textAlign='center';g.textBaseline='middle';g.fillText(e,64,72)});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:emoT[e],transparent:true,alphaTest:.25}));s.scale.set(size,size,1);return s}

function initGL(){
  renderer=new THREE.WebGLRenderer({canvas:glc,antialias:true});
  renderer.setPixelRatio(Math.min(Q.pr,window.devicePixelRatio||1));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  camera=new THREE.PerspectiveCamera(PORTRAIT?66:55,DW/DH,.08,200);camT=new THREE.Vector3();_v=new THREE.Vector3();
  const fit=()=>{const w=glc.clientWidth||960;renderer.setSize(w,w*DH/DW,false)};fit();
  if(window.ResizeObserver)new ResizeObserver(fit).observe(glc);else addEventListener('resize',fit);
  glowTex=canvasTex(128,128,(g)=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.2,'rgba(255,255,255,.6)');gr.addColorStop(.5,'rgba(255,255,255,.15)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});
  runeTex=canvasTex(64,96,(g)=>{g.shadowColor='#fff';g.shadowBlur=10;g.fillStyle='#fff';g.font='bold 64px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('✦',32,50)});
  brickTex=canvasTex(128,128,(g)=>{g.fillStyle='#d8d4cc';g.fillRect(0,0,128,128);const r=rng(5);for(let i=0;i<500;i++){g.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},.06)`;g.fillRect(r()*128,r()*128,3,3)}g.strokeStyle='rgba(60,45,25,.32)';g.lineWidth=2;for(let y=0;y<128;y+=21){g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke();for(let x=(y/21%2)*21;x<128;x+=42){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+21);g.stroke()}}g.fillStyle='rgba(255,255,255,.12)';for(let y=0;y<128;y+=21)g.fillRect(0,y+2,128,2)},true);
  stoneTex=canvasTex(128,128,(g)=>{g.fillStyle='#cdc8c0';g.fillRect(0,0,128,128);const r=rng(11);for(let i=0;i<260;i++){g.fillStyle=r()<.5?`rgba(60,50,40,${r()*.18})`:`rgba(255,255,255,${r()*.14})`;g.beginPath();g.ellipse(r()*128,r()*128,3+r()*12,2+r()*8,r()*3,0,7);g.fill()}g.strokeStyle='rgba(40,32,24,.35)';g.lineWidth=1.2;for(let i=0;i<14;i++){let x=r()*128,y=r()*128;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=r()*20-10;y+=r()*14;g.lineTo(x,y)}g.stroke()}},true);
  plasterTex=canvasTex(64,64,(g)=>{g.fillStyle='#e8e0d0';g.fillRect(0,0,64,64);const r=rng(9);for(let i=0;i<220;i++){g.fillStyle=`rgba(90,70,40,${r()*.12})`;g.fillRect(r()*64,r()*64,2+r()*4,2)}},true);
  waterTex=canvasTex(128,128,(g)=>{g.fillStyle='#808080';g.fillRect(0,0,128,128);const r=rng(3);for(let i=0;i<120;i++){g.strokeStyle=`rgba(255,255,255,${.15+r()*.35})`;g.lineWidth=1+r()*1.5;const x=r()*128,y=r()*128;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8,y-4,x+16,y);g.stroke()}},true);
  waterTex.repeat.set(1,1);
  addEventListener('keydown',e=>{if(e.code==='Equal'||e.code==='NumpadAdd')camZoom(.9);if(e.code==='Minus'||e.code==='NumpadSubtract')camZoom(1.1)});
  glc.parentElement.addEventListener('wheel',e=>{if(overlay.classList.contains('show'))return;e.preventDefault();camZoom(1+e.deltaY*.0012)},{passive:false});
  document.getElementById('zin').onclick=()=>camZoom(.85);document.getElementById('zout').onclick=()=>camZoom(1.18);
}
