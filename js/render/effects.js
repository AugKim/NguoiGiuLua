'use strict';
/* Hiệu ứng hạt: đom đóm, bụi, cát, mưa, tàn lửa */
/* ---------- hiệu ứng hạt ---------- */
function points(n,size){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));
  const p=new THREE.Points(geo,new THREE.PointsMaterial({size,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));p.frustumCulled=false;scene.add(p);return{p,n,d:Array.from({length:n},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,ph:Math.random()*6}))}}
function makeFX(cfg){const f={},k=cfg.parts;
  if(k!=='rain'){f.amb=points(Math.round({fly:55,dust:60,spark:90,sand:80}[k]*Q.fx),{fly:.22,dust:.12,spark:.16,sand:.09}[k]);f.kind=k;f.col=new THREE.Color({fly:'#c8ff70',dust:'#d8cbb0',spark:'#fff2b0',sand:'#f6dca4'}[k]);if(C().theme==='night')f.col.set('#bfe0ff')}
  else{const n=Math.round(700*Q.fx),geo=new THREE.BufferGeometry(),a=new Float32Array(n*6);geo.setAttribute('position',new THREE.BufferAttribute(a,3));f.rain=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:'#a8c8ff',transparent:true,opacity:.35}));f.rain.frustumCulled=false;scene.add(f.rain);f.rd=Array.from({length:n},()=>({x:Math.random()*30-5,y:Math.random()*8,z:Math.random()*20-4}))}
  f.ember=points(50,.14);f.mote=points(40,.16);return f}
function stepFX(){
  const th=C().theme,lit=S.flames[S.chapter],R0=Math.random;
  if(fx.amb){const{p,d}=fx.amb,pos=p.geometry.attributes.position.array,col=p.geometry.attributes.color.array;
    d.forEach((q,i)=>{if(q.life<=0){q.x=-3+R0()*(COLS+6);q.z=-3+R0()*(ROWS+6);q.y=fx.kind==='spark'?R0()*.5:.3+R0()*1.8;q.vx=fx.kind==='sand'?.03+R0()*.03:(R0()-.5)*.01;q.vz=(R0()-.5)*.01;q.vy=fx.kind==='spark'?.006+R0()*.01:fx.kind==='dust'?-.002:0;q.life=300+R0()*400}
      if(fx.kind==='fly'){q.vx=Math.max(-.015,Math.min(.015,q.vx+(R0()-.5)*.003));q.vz=Math.max(-.015,Math.min(.015,q.vz+(R0()-.5)*.003));q.vy=Math.max(-.006,Math.min(.006,q.vy+(R0()-.5)*.001))}
      q.x+=q.vx;q.y+=q.vy;q.z+=q.vz;q.life--;if(q.x>COLS+5)q.life=0;
      const b=(fx.kind==='fly'?Math.max(0,Math.sin(T*.08+q.ph)):fx.kind==='spark'?.8:.5)*Math.min(1,q.life/60);
      pos[i*3]=q.x;pos[i*3+1]=q.y;pos[i*3+2]=q.z;col[i*3]=fx.col.r*b;col[i*3+1]=fx.col.g*b;col[i*3+2]=fx.col.b*b});
    p.geometry.attributes.position.needsUpdate=true;p.geometry.attributes.color.needsUpdate=true}
  if(fx.rain){const a=fx.rain.geometry.attributes.position.array,cx=player.x/TILE,cz=player.y/TILE;fx.rd.forEach((q,i)=>{q.y-=.32;q.x-=.06;if(q.y<0){q.y=7+R0()*2;q.x=cx-10+R0()*20;q.z=cz-8+R0()*14}a.set([q.x,q.y,q.z,q.x+.1,q.y+.55,q.z],i*6)});fx.rain.geometry.attributes.position.needsUpdate=true;
    if(lightning<=0&&R0()<.003)lightning=1}
  const emit=(sys,src,on,fn)=>{const{p,d}=sys,pos=p.geometry.attributes.position.array,col=p.geometry.attributes.color.array;d.forEach((q,i)=>{if(q.life<=0&&on&&src&&R0()<.08)fn(q,src);if(q.life>0){q.x+=q.vx;q.y+=q.vy;q.z+=q.vz;q.life--}const b=q.life>0?Math.min(1,q.life/30):0;pos[i*3]=q.x;pos[i*3+1]=q.life>0?q.y:-99;pos[i*3+2]=q.z;col[i*3]=b;col[i*3+1]=b*(sys===fx.ember?.6:.92);col[i*3+2]=b*(sys===fx.ember?.25:.6)});p.geometry.attributes.position.needsUpdate=true;p.geometry.attributes.color.needsUpdate=true};
  const altar=ents.find(e=>e.kind==='altar'),gate=ents.find(e=>e.kind==='gate');
  emit(fx.ember,altar,lit,(q,s)=>{q.x=s.x/TILE+(R0()-.5)*.25;q.z=s.y/TILE+(R0()-.5)*.2;q.y=.9;q.vx=(R0()-.5)*.006;q.vz=(R0()-.5)*.006;q.vy=.012+R0()*.012;q.life=60+R0()*50});
  emit(fx.mote,gate,lit,(q,s)=>{q.x=s.x/TILE+(R0()-.5)*.8;q.z=s.y/TILE+.2;q.y=.1;q.vx=(R0()-.5)*.004;q.vz=.004;q.vy=.01+R0()*.01;q.life=120})
}
