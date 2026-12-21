'use strict';
/* Lớp chữ trên màn hình: nhãn tên, nhắc phím E, bản đồ nhỏ, thanh ánh sáng, biểu ngữ chương */
/* ---------- lớp chữ và HUD ---------- */
function proj(x,y,z){_v.set(x,y,z).project(camera);return[(_v.x+1)/2*DW,(1-_v.y)/2*DH,_v.z<1&&_v.x>-1.1&&_v.x<1.1&&_v.y>-1.1&&_v.y<1.1]}
function plate(t,x,y,col='#f6ecd2',size=13){ctx.font=`600 ${size}px "Be Vietnam Pro",system-ui,sans-serif`;const w=ctx.measureText(t).width+16,h=size+10;ctx.fillStyle='rgba(5,12,15,.8)';rrect(ctx,x-w/2,y-h/2,w,h,7);ctx.fill();ctx.strokeStyle='rgba(214,174,82,.55)';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y+1);return w}
function focusText(f){const c=C();if(f.kind==='npc')return'Nói chuyện với '+c.npc.name;if(f.kind==='station')return'Câu đố: '+c.puzzles[f.key].title;if(f.kind==='marker')return c.puzzles[f.pk].targets[f.ch][0];if(f.kind==='altar')return'Bàn thờ ngọn lửa';return S.flames[S.chapter]?(S.chapter===6?'Mở Cổng Ánh Sáng':'Đi tiếp'):'Cổng (đang khóa)'}
function drawLabels(){
  const c=C(),st=ST(),lit=S.flames[S.chapter];
  for(const e of ents){if(e===focus)continue;const near=Math.hypot(e.x-player.x,e.y-player.y)<260||lit,x=e.x/TILE,z=e.y/TILE;
    if(e.kind==='npc'&&(near||!st.talked)){const[X,Y,ok]=proj(x,1.5,z);if(!ok)continue;plate(c.npc.name,X,Y-8,'#ffe9a8');if(!st.talked){ctx.font='20px '+EMO;ctx.textAlign='center';ctx.fillText('💬',X+44,Y-12+Math.sin(T*.1)*3)}}
    else if(e.kind==='station'&&near){const[X,Y,ok]=proj(x,1.78,z);if(ok)plate((st.solved[e.key]?'✧ ':'✦ ')+c.puzzles[e.key].title,X,Y-6,st.solved[e.key]?'#a8f0cf':'#ffe08a',12)}
    else if(e.kind==='marker'&&near){const[X,Y,ok]=proj(x,1.22,z);if(ok)plate(c.puzzles[e.pk].targets[e.ch][0],X,Y-6,'#f6ecd2',12)}}
  if(focus&&!paused()){const f=focus,top={npc:1.55,station:1.7,marker:1.2,altar:1.4,gate:2.4}[f.kind]||1.4,[X,Y]=proj(f.x/TILE,top,f.y/TILE),yy=Y-18+Math.sin(T*.12)*3;
    ctx.font='600 14px "Be Vietnam Pro",system-ui,sans-serif';const t=focusText(f),w=ctx.measureText(t).width+50;
    ctx.fillStyle='rgba(5,12,15,.9)';rrect(ctx,X-w/2,yy-16,w,32,9);ctx.fill();ctx.strokeStyle='#e8c06a';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#e8c06a';rrect(ctx,X-w/2+6,yy-11,22,22,5);ctx.fill();ctx.fillStyle='#2a1a06';ctx.font='800 14px "Be Vietnam Pro",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('E',X-w/2+17,yy+1);
    ctx.fillStyle='#fff0c4';ctx.font='600 14px "Be Vietnam Pro",system-ui,sans-serif';ctx.textAlign='left';ctx.fillText(t,X-w/2+36,yy+1)}
}
function drawLantern2(g,x,y){R(g,x-2,y-3,5,6,'#4a2e10');R(g,x-1,y-2,3,4,'#ffd860');R(g,x,y-1,1,2,'#fffbe0');R(g,x-1,y-4,3,1,'#4a2e10');R(g,x,y-5,1,1,'#4a2e10');R(g,x-2,y+3,5,1,'#2e1c0a')}
function drawHUD(){
  const c=C(),st=ST();
  ctx.font=PORTRAIT?'700 18px Lora,Georgia,serif':'700 21px Lora,Georgia,serif';const w=Math.max(ctx.measureText(c.name).width,90)+40;
  const gr=ctx.createLinearGradient(14,0,14+w,0);gr.addColorStop(0,'rgba(5,12,15,.88)');gr.addColorStop(1,'rgba(5,12,15,.55)');ctx.fillStyle=gr;rrect(ctx,14,14,w,56,10);ctx.fill();ctx.strokeStyle='rgba(214,174,82,.7)';ctx.lineWidth=1.2;ctx.stroke();
  ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#e0b85a';ctx.font='600 12px "Be Vietnam Pro",sans-serif';ctx.fillText(`✦ Chương ${S.chapter+1} · ${c.book}`,30,31);
  ctx.fillStyle='#fff0c4';ctx.font=PORTRAIT?'700 18px Lora,Georgia,serif':'700 21px Lora,Georgia,serif';ctx.fillText(c.name,30,53);
  if(mini){const s=MS,mx=DW-14-mini.width,my=14;ctx.fillStyle='rgba(5,12,15,.82)';rrect(ctx,mx-7,my-7,mini.width+14,mini.height+14,9);ctx.fill();ctx.strokeStyle='rgba(214,174,82,.7)';ctx.stroke();
    ctx.globalAlpha=.9;ctx.drawImage(mini,mx,my);ctx.globalAlpha=1;const blink=Math.sin(T*.15)>0;
    for(const e of ents){const X=mx+e.x/TILE*s,Y=my+e.y/TILE*s;let col=null;
      if(e.kind==='station')col=st.solved[e.key]?'#8fe3bd':(blink?'#ffd760':'#b88a2a');else if(e.kind==='npc')col='#f0e0ff';else if(e.kind==='altar')col=S.flames[S.chapter]?'#ff8a2a':'#8a8278';else if(e.kind==='gate')col=S.flames[S.chapter]?'#fff0a0':'#6a4a2a';else if(e.kind==='marker'&&st.active===e.pk)col='#9fd6ff';
      if(col){ctx.fillStyle=col;ctx.fillRect(X-2,Y-2,4,4)}}
    const px=mx+player.x/TILE*s,py=my+player.y/TILE*s,fx3=-Math.sin(camYaw),fz3=-Math.cos(camYaw);ctx.fillStyle='rgba(255,240,180,.35)';ctx.beginPath();ctx.moveTo(px,py);ctx.arc(px,py,16,Math.atan2(fz3,fx3)-.5,Math.atan2(fz3,fx3)+.5);ctx.closePath();ctx.fill();
    ctx.fillStyle=blink?'#ffffff':'#ffd760';ctx.beginPath();ctx.arc(px,py,2.6,0,7);ctx.fill()}
  const bx=14,by=DH-62;ctx.fillStyle='rgba(5,12,15,.82)';rrect(ctx,bx,by,300,48,10);ctx.fill();ctx.strokeStyle='rgba(214,174,82,.7)';ctx.stroke();
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(bx+22,by+30);ctx.scale(3,3);drawLantern2(ctx,0,0);ctx.restore();
  glowAt(bx+22,by+28,22,'#ffb040',.25+S.light/300);
  ctx.fillStyle='#e0b85a';ctx.font='600 11px "Be Vietnam Pro",sans-serif';ctx.textAlign='left';ctx.fillText('Ánh sáng',bx+44,by+15);
  ctx.fillStyle='#1b2b30';rrect(ctx,bx+44,by+24,120,10,5);ctx.fill();const lg=ctx.createLinearGradient(bx+44,0,bx+164,0);lg.addColorStop(0,'#d9822a');lg.addColorStop(.6,'#ffd36a');lg.addColorStop(1,'#fff4c0');ctx.fillStyle=lg;rrect(ctx,bx+44,by+24,Math.max(10,120*S.light/100),10,5);ctx.fill();
  for(let i=0;i<7;i++){const fx2=bx+180+i*16,fy=by+29,on=S.flames[i];ctx.fillStyle=on?'#ff8a2a':'#3a4448';ctx.beginPath();ctx.moveTo(fx2,fy-9);ctx.quadraticCurveTo(fx2+6,fy-2,fx2+4,fy+4);ctx.lineTo(fx2-4,fy+4);ctx.quadraticCurveTo(fx2-6,fy-2,fx2,fy-9);ctx.fill();if(on){ctx.fillStyle='#ffe066';ctx.beginPath();ctx.arc(fx2,fy+1,2.4,0,7);ctx.fill()}}
  if(banner>0){if(!paused())banner--;const t=210-banner,al=Math.min(1,t/30,banner/40);if(al>0){ctx.globalAlpha=al;const yy=DH*.4;const bgg=ctx.createLinearGradient(0,yy-60,0,yy+60);bgg.addColorStop(0,'rgba(0,0,0,0)');bgg.addColorStop(.5,'rgba(3,8,10,.78)');bgg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=bgg;ctx.fillRect(0,yy-60,DW,120);
    ctx.textAlign='center';ctx.fillStyle='#e0b85a';ctx.font='600 15px "Be Vietnam Pro",sans-serif';ctx.fillText(`✦  Chương ${S.chapter+1}  ·  ${c.book}  ✦`,DW/2,yy-24);
    ctx.fillStyle='#fff0c4';ctx.font=`700 ${PORTRAIT?28:42}px Lora,Georgia,serif`;ctx.fillText(c.name,DW/2,yy+14);ctx.strokeStyle='rgba(224,184,90,.7)';ctx.beginPath();ctx.moveTo(DW/2-170,yy+44);ctx.lineTo(DW/2+170,yy+44);ctx.stroke();ctx.globalAlpha=1}}
}
