'use strict';
/* Bước qua Cổng Ánh Sáng
   Khi cổng đã mở và người chơi đến gần (hoặc bấm E ở cổng):
   nhân vật tự bước vào cổng, máy quay xoay ra sau lưng nhìn về cổng,
   cột sáng mọc lên, hạt sáng xoáy quanh, vòng sáng loang trên mặt đất,
   màn hình bừng trắng rồi sang chương mới (chương cuối: mở thử thách ghép Lời Chúa). */
const WARP={walk:70,enter:125,white:110,end:155};   // mốc thời gian, tính bằng khung hình (60 khung ≈ 1 giây)
let warp=null,warpArmed=true,warpFx=null,fadeCol='0,0,0';

function gateEnt(){return ents.find(e=>e.kind==='gate')}
function startWarp(){
  const g=gateEnt();if(!g||warp)return;
  const rot=typeof gateFacing==='function'?gateFacing(g):0,ox=Math.sin(rot),oy=Math.cos(rot);
  warp={t:0,g,from:{x:player.x,y:player.y},front:{x:g.x+ox*TILE*.95,y:g.y+oy*TILE*.95},dist:camDist,pitch:camPitch,done:false};
  warpArmed=false;keys={};focus=null;
  [523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>tone(f,.4),i*170));
  if(HAS3D&&scene)warpFxStart(g);
}
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function stepWarp(dt){
  const w=warp;w.t+=dt;const t=w.t;
  if(t<WARP.walk){const k=ease(t/WARP.walk);player.x=w.from.x+(w.front.x-w.from.x)*k;player.y=w.from.y+(w.front.y-w.from.y)*k}
  else{const k=ease((t-WARP.walk)/(WARP.enter-WARP.walk))*.85;player.x=w.front.x+(w.g.x-w.front.x)*k;player.y=w.front.y+(w.g.y-w.front.y)*k}
  const fx=w.g.x-player.x,fy=w.g.y-player.y;
  if(Math.hypot(fx,fy)>4)camYaw=angLerp(camYaw,Math.atan2(-fx,-fy),.05);
  camPitch+=(.2-camPitch)*.03;camDist+=(Math.min(w.dist,3.6)-camDist)*.03;
  if(t>=WARP.end&&!w.done){w.done=true;finishWarp()}
}
function finishWarp(){
  const w=warp;camDist=w.dist;camPitch=w.pitch;fadeCol='255,246,220';warpFx=null;warp=null;
  if(S.chapter<6){loadChapter(S.chapter+1,false);fade=1;setTimeout(()=>{if(!ST().seen&&!paused())chapterIntro()},1100);return}
  player.x=w.front.x;player.y=w.front.y;fade=1;
  if(flamesCount()<7)toast('Cổng Ánh Sáng cần đủ bảy ngọn lửa chân lý.');else gateFinal();
}
/* tự bước vào khi đến gần cổng đã mở (gọi từ update.js) */
function checkGateAuto(){
  const g=gateEnt();if(!g)return;const d=Math.hypot(g.x-player.x,g.y-player.y);
  if(d>95)warpArmed=true;
  if(warpArmed&&d<62&&S.flames[S.chapter]&&(S.chapter<6||(flamesCount()===7&&!S.finished)))startWarp();
}

/* ---- phần 3D: cột sáng, vòng sáng, hạt sáng xoáy ---- */
function warpFxStart(g){
  const x=g.x/TILE,z=g.y/TILE,add=o=>{o.frustumCulled=false;scene.add(o);return o};
  const glow=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const pillar=add(new THREE.Mesh(new THREE.CylinderGeometry(.55,.95,9,40,1,true),glow('#ffe7a0')));pillar.position.set(x,4.5,z);
  const core=add(new THREE.Mesh(new THREE.CylinderGeometry(.18,.32,9,24,1,true),glow('#fffbe8')));core.position.set(x,4.5,z);
  const rings=[0,1,2].map(i=>{const r=add(new THREE.Mesh(new THREE.RingGeometry(.3,.42,64),glow('#ffd870')));r.rotation.x=-Math.PI/2;r.position.set(x,.06,z);r.userData.ph=i/3;return r});
  const n=Math.round(240*(Q.fx||1)),geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));
  const pts=add(new THREE.Points(geo,new THREE.PointsMaterial({size:.16,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));
  const d=Array.from({length:n},()=>({a:Math.random()*6.28,r:1+Math.random()*2.2,y:Math.random()*.4,sp:.02+Math.random()*.03,vy:.01+Math.random()*.025,delay:Math.random()*70,c:Math.random()}));
  warpFx={pillar,core,rings,pts,d,x,z};
}
function warpFx3D(){
  if(!warpFx||!warp)return;const f=warpFx,t=warp.t,a=Math.min(1,t/45),pulse=Math.sin(t*.18);
  f.pillar.material.opacity=(.22+.08*pulse)*a;f.pillar.scale.set(1+.08*pulse,Math.min(1,t/35),1+.08*pulse);f.pillar.rotation.y+=.03;
  f.core.material.opacity=(.35+.15*pulse)*a;f.core.scale.y=Math.min(1,t/30);
  f.rings.forEach(r=>{const p=((t/90)+r.userData.ph)%1,s=1+p*9;r.scale.set(s,s,s);r.material.opacity=a*(1-p)*.7});
  const pos=f.pts.geometry.attributes.position.array,col=f.pts.geometry.attributes.color.array;
  f.d.forEach((q,i)=>{let b=0;
    if(t>q.delay){q.a+=q.sp*(1+t/50);q.r=Math.max(.12,q.r-.014);q.y+=q.vy*(1+t/80);if(q.y>5.5||q.r<=.12){q.y=0;q.r=1+Math.random()*2.2}b=Math.min(1,(t-q.delay)/20)}
    pos[i*3]=f.x+Math.cos(q.a)*q.r;pos[i*3+1]=b?q.y:-99;pos[i*3+2]=f.z+Math.sin(q.a)*q.r;
    col[i*3]=b;col[i*3+1]=b*(.82+q.c*.15);col[i*3+2]=b*(.45+q.c*.45)});
  f.pts.geometry.attributes.position.needsUpdate=true;f.pts.geometry.attributes.color.needsUpdate=true;
  if(gateL){gateL.intensity=2.4+a*7+pulse*a;gateL.distance=8+a*8}
  if(hemi)hemi.intensity+=a*.35;
  const go=entObjs.get(warp.g);if(go&&go.userData.gl)go.userData.gl.scale.setScalar(3.4*(1+a*1.2+.15*pulse));
  if(heroO)heroO.light.intensity*=1+a;
}
/* ---- lớp phủ 2D: quầng sáng, tia sáng, bừng trắng, tên chương kế ---- */
function warpOverlay(){
  const w=warp,t=w.t,a=Math.min(1,t/50);if(!camera)return;
  const[X,Y]=proj(w.g.x/TILE,1.2,w.g.y/TILE);
  ctx.globalCompositeOperation='lighter';
  glowAt(X,Y,140+t*4,'#ffd870',.35*a);glowAt(X,Y,60+t*1.8,'#fff6d0',.55*a);
  ctx.globalAlpha=.1*a;ctx.fillStyle='#fff2c0';
  for(let i=0;i<14;i++){const an=i/14*Math.PI*2+t*.01,L=DW*1.2;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(an-.035)*L,Y+Math.sin(an-.035)*L);ctx.lineTo(X+Math.cos(an+.035)*L,Y+Math.sin(an+.035)*L);ctx.fill()}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  const wh=ease((t-WARP.white)/(WARP.end-WARP.white));
  if(wh>0){ctx.fillStyle=`rgba(255,246,220,${wh})`;ctx.fillRect(0,0,DW,DH);
    const name=S.chapter<6?CHAPTERS[S.chapter+1].name:'Cổng Ánh Sáng',sub=S.chapter<6?`✦  Chương ${S.chapter+2} · ${CHAPTERS[S.chapter+1].book}  ✦`:'✦  Thử thách cuối  ✦';
    ctx.globalAlpha=wh;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='#a07a28';ctx.font='600 15px "Be Vietnam Pro",sans-serif';ctx.fillText(sub,DW/2,DH*.44);
    ctx.fillStyle='#5a3e10';ctx.font=`700 ${PORTRAIT?28:40}px Lora,Georgia,serif`;ctx.fillText(name,DW/2,DH*.52);ctx.globalAlpha=1}
}
