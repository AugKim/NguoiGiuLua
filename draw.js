'use strict';
/* Vòng vẽ mỗi khung hình: hoạt cảnh, ánh sáng, máy quay */
/* ---------- vòng vẽ ---------- */
const angLerp=(a,b,t)=>{let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*t};
function draw(){
  ctx.clearRect(0,0,DW,DH);
  if(!HAS3D||!scene){ctx.fillStyle='#fff0c4';ctx.font='600 18px "Be Vietnam Pro",sans-serif';ctx.textAlign='center';ctx.fillText(HAS3D?'':'Không tải được thư viện đồ họa 3D — hãy kiểm tra kết nối mạng rồi tải lại trang.',DW/2,DH/2);return}
  const c=C(),cfg=TH[c.theme],lit=S.flames[S.chapter],st=ST();
  // nhân vật chính
  const mdx=player.x-lastP.x,mdy=player.y-lastP.y,sp=Math.hypot(mdx,mdy);moving=sp>.15;lastP={x:player.x,y:player.y};
  if(moving){yaw=Math.atan2(mdx,mdy);walkT+=sp*.11}
  const H=heroO,hx=player.x/TILE,hz=player.y/TILE;H.g.position.set(hx,moving?Math.abs(Math.sin(walkT))*.04:0,hz);H.g.rotation.y=angLerp(H.g.rotation.y,yaw,.2);
  const sw=moving?Math.sin(walkT)*.75:0;H.legL.rotation.x+= (sw-H.legL.rotation.x)*.3;H.legR.rotation.x+=(-sw-H.legR.rotation.x)*.3;H.armL.rotation.x+=(-sw*.7-H.armL.rotation.x)*.3;H.armR.rotation.x+=((moving?sw*.35:0)-.25-H.armR.rotation.x)*.3;
  H.capeP.rotation.x=.12+(moving?.35:0)+Math.sin(T*.09)*.05;H.lan.rotation.x=-H.armR.rotation.x+Math.sin(T*.12)*.12;
  H.ghost.position.copy(H.g.position);H.ghost.rotation.y=H.g.rotation.y;
  const fl=1+Math.sin(T*.31)*.05+Math.sin(T*.13)*.04;H.light.intensity=(1.6+S.light/100*2.6)*fl;H.light.distance=4.5+S.light*.07;H.lg.scale.setScalar(.7+S.light/250);
  // đối tượng
  for(const[e,o]of entObjs){if(!ents.includes(e)){scene.remove(o);entObjs.delete(e);continue}const u=o.userData,bob=Math.sin(T*.06+e.x)*.06;
    if(e.kind==='npc'){const dx=player.x-e.x,dz=player.y-e.y;if(Math.hypot(dx,dz)<130)o.rotation.y=angLerp(o.rotation.y,Math.atan2(dx,dz),.08);o.position.y=Math.max(0,Math.sin(T*.05))*.015}
    else if(e.kind==='station'){const ok=st.solved[e.key];u.cr.visible=u.cg.visible=ok;u.cr.rotation.y+=.03;u.cr.position.y=1.38+Math.sin(T*.05)*.06;u.cg.position.y=u.cr.position.y;u.rune.material.color.set(ok?'#a8ffe0':'#ffd760');u.rune.material.opacity=ok?1:.6+Math.sin(T*.12)*.4;u.gl.material.color.set(ok?'#8ff0c8':'#ffc94a');u.gl.material.opacity=ok?.5:.45+Math.sin(T*.12)*.3}
    else if(e.kind==='marker'){u.spr.position.y=.62+bob;u.spr.material.opacity=st.tried[e.pk+e.ch]?.4:1;u.gl.material.opacity=(st.solved[e.pk]&&C().puzzles[e.pk].correct===e.ch)?.8:(st.active===e.pk&&!st.solved[e.pk]?.25+Math.sin(T*.1)*.15:0)}
    else if(e.kind==='altar'){u.flame.visible=lit;if(lit){u.fl.forEach((f,i)=>{f.scale.set(1+Math.sin(T*.4+i)*.12,1+Math.sin(T*.55+i*2)*.22,1)});altarL.position.set(o.position.x,1.2,o.position.z);altarL.intensity=2.2*fl}else altarL.intensity=0}
    else if(e.kind==='gate'){u.door.visible=!lit;u.portal.visible=lit;if(lit){u.gl.material.opacity=.7+Math.sin(T*.08)*.15;gateL.position.set(o.position.x+Math.sin(o.rotation.y)*.6,1.2,o.position.z+Math.cos(o.rotation.y)*.6);gateL.intensity=2.4}else gateL.intensity=0}
    else if(e.kind==='item'){u.spr.position.y=.45+bob;u.gl.position.y=u.spr.position.y}
    else if(e.kind==='scroll'){u.inner.position.y=.4+bob;u.inner.rotation.y+=.02}
    else if(e.kind==='orb'){u.c.position.y=.55+bob*1.5;u.gl.position.y=u.c.position.y;u.gl.material.opacity=.75+Math.sin(T*.1+e.x)*.25}}
  hazards.forEach((h,i)=>{const o=hazObjs[i];if(!o)return;o.position.set(h.x/TILE,0,h.y/TILE);o.rotation.y=h.vx>0?0:Math.PI;const L=o.userData.legs||[];L.forEach((p,j)=>p.rotation.z=Math.sin(T*.25+j*Math.PI)*.5);if(o.userData.parts)o.userData.parts.forEach((p,j)=>p.position.y=(j<3?.2:.44)+Math.sin(T*.2+j)*.05)});
  // ánh sáng & sương
  const fc=flamesCount();hemi.intensity=(lit?cfg.hemiLit:cfg.hemi)+fc*.015+lightning*1.6;moon.intensity=cfg.moonI*(lit?1.6:1)+lightning*1.2;
  const fd=lit?cfg.fogLit:cfg.fog*(1-fc*.03);scene.fog.density+=(fd-scene.fog.density)*.04;
  if(starL)starL.intensity=1.4+Math.sin(T*.07)*.2;
  windU.value=T/60;{const sh=!!Q.extraShadow&&lit;if(altarL&&altarL.castShadow!==sh){altarL.castShadow=sh;gateL.castShadow=sh}}if(waterMat&&waterMat.map){waterMat.map.offset.x=(T*.0015)%1;waterMat.map.offset.y=(T*.0009)%1}
  stepFX();if(lightning>0)lightning-=.04;if(warp)warpFx3D();
  // máy quay
  updateCamera(hx,hz);if(skyG)skyG.position.copy(camera.position);
  moon.position.set(hx-5,14,hz+6);moon.target.position.set(hx,0,hz);moon.target.updateMatrixWorld();
  renderer.render(scene,camera);
  // lớp phủ
  ctx.drawImage(vign,0,0);
  if(lightning>0){ctx.fillStyle=`rgba(220,235,255,${lightning*.25})`;ctx.fillRect(0,0,DW,DH)}
  drawLabels();drawHUD();if(warp)warpOverlay();
  if(flash>0){ctx.fillStyle=`rgba(255,50,40,${flash/50})`;ctx.fillRect(0,0,DW,DH)}
  if(fade>0){ctx.fillStyle=`rgba(${fadeCol},${fade})`;ctx.fillRect(0,0,DW,DH);fade-=fadeCol==='0,0,0'?.03:.016;if(fade<=0)fadeCol='0,0,0'}
}
if(HAS3D)initGL();
