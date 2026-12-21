'use strict';
let safeTick=0;
/* ================= CẬP NHẬT ================= */
function update(dt){
  T+=dt;if(flash>0)flash-=dt;if(paused())return;
  if(warp){stepWarp(dt);return}
  /* W/S tiến lùi, A/D bước ngang — tính theo hướng máy quay đang nhìn */
  let fw=0,st=0;
  if(keys.ArrowUp||keys.KeyW)fw++;if(keys.ArrowDown||keys.KeyS)fw--;if(keys.KeyA)st--;if(keys.KeyD)st++;
  const sn=Math.sin(camYaw),cs=Math.cos(camYaw),dx=-fw*sn+st*cs,dy=-fw*cs-st*sn;
  if(fw||st){const l=Math.hypot(dx,dy),sp=player.speed*dt;const nx=player.x+dx/l*sp,ny=player.y+dy/l*sp;
    if(!blocked(nx,player.y,player.r))player.x=nx;if(!blocked(player.x,ny,player.r))player.y=ny;
    if(dx)player.dir=dx>0?1:-1;player.step+=dt}
  // nhặt đồ
  for(const e of ents.slice()){if(!['orb','item','scroll'].includes(e.kind))continue;if(Math.hypot(e.x-player.x,e.y-player.y)<24)pickup(e)}
  // chướng ngại
  if(hitCool>0)hitCool-=dt;
  if(hazards.length&&(safeTick+=dt)>=15&&!(safeTick=0)&&hazards.every(z=>Math.hypot(z.x-player.x,z.y-player.y)>130)){const l=safeTrail[safeTrail.length-1];if(!l||Math.hypot(l.x-player.x,l.y-player.y)>30){safeTrail.push({x:player.x,y:player.y});if(safeTrail.length>40)safeTrail.shift()}}
  for(const h of hazards){const sp=(h.kind==='wave'?1.7:1.25)*dt,nx=h.x+h.vx*sp,edge=nx+h.vx*15;
    if(tileAt(edge,h.y)!==h.base)h.vx*=-1;else h.x=nx;
    if(hitCool<=0&&Math.hypot(h.x-player.x,h.y-player.y)<25)hurt(h)}
  // mục tiêu gần nhất
  checkGateAuto();if(warp)return;
  focus=null;let best=60;for(const e of ents){if(!['npc','station','marker','altar','gate'].includes(e.kind))continue;const d=Math.hypot(e.x-player.x,e.y-player.y);if(d<best){best=d;focus=e}}
}
function hurt(h){
  hitCool=70;flash=20;S.light=Math.max(15,S.light-6);keys={};
  /* lùi về chỗ an toàn gần nhất đã đi qua (không phải về tận điểm xuất phát) */
  let back=start;for(let i=safeTrail.length-1;i>=0;i--){const p=safeTrail[i];if(hazards.every(z=>Math.hypot(z.x-p.x,z.y-p.y)>130)){back=p;break}}
  player.x=back.x;player.y=back.y;
  toast({lion:'🦁 Sư tử gầm lên! Con lùi lại mấy bước. Ngọn đèn yếu đi một chút.',wave:'🌊 Một con sóng lớn đánh dạt con lùi lại! Ngọn đèn yếu đi một chút.',soldier:'⚔️ Lính Philitinh chặn đường! Hãy lùi lại và can đảm thử lần nữa.'}[h.kind]);tone(160,.25);save();updateUI();
}
function pickup(e){
  const st=ST(),c=C();st.taken[e.k]=true;ents.splice(ents.indexOf(e),1);
  if(e.kind==='orb'){S.light=Math.min(100,S.light+8);toast('✨ Ngọn đèn sáng thêm!');tone(880,.12)}
  else if(e.kind==='item'){const it=c.items[e.ch];S.inv[it.id]=(S.inv[it.id]||0)+1;toast(`Nhặt được ${it.icon} ${it.name}${S.inv[it.id]>1?' ('+S.inv[it.id]+')':''}`);tone(660,.12)}
  else if(e.kind==='scroll'){S.frags[S.chapter]=true;tone(990,.3);
    openModal(`<div class="eyebrow">📜 Mảnh cuộn sách ${S.chapter+1} / 7</div><h2>Con tìm thấy một mảnh Lời</h2><p class="verse">“… ${VERSE[S.chapter]} …”</p><p>Hãy giữ kỹ. Ở Cổng Ánh Sáng cuối hành trình, con sẽ ghép bảy mảnh lại thành một câu Lời Chúa.</p><div class="row"><button class="primary" data-close>Tiếp tục</button></div>`)}
  save();updateUI();
}
