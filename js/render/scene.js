'use strict';
/* Dựng cảnh 3D cho từng chương */
/* ---------- dựng cảnh cho từng chương ---------- */
/* bầu trời: vòm màu chuyển, sao, trăng — luôn đi theo máy quay */
function makeSky(cfg,th){
  skyG=new THREE.Group();scene.add(skyG);
  const tex=canvasTex(4,256,(g)=>{const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,cfg.skyTop);gr.addColorStop(.42,cfg.skyTop);gr.addColorStop(.5,cfg.bg);gr.addColorStop(1,cfg.bg);g.fillStyle=gr;g.fillRect(0,0,4,256)});
  const dome=new THREE.Mesh(new THREE.SphereGeometry(150,32,16),new THREE.MeshBasicMaterial({map:tex,side:THREE.BackSide,fog:false,depthWrite:false}));dome.renderOrder=-10;skyG.add(dome);
  if(th!=='cave'&&th!=='city'){
    const n=th==='sea'?120:900,pos=new Float32Array(n*3),r=rng(77);
    for(let i=0;i<n;i++){const a=r()*Math.PI*2,el=.08+Math.pow(r(),.7)*1.4;pos.set([Math.cos(a)*Math.cos(el)*140,Math.sin(el)*140,Math.sin(a)*Math.cos(el)*140],i*3)}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
    skyG.add(new THREE.Points(geo,new THREE.PointsMaterial({color:'#ffffff',size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.85,depthWrite:false})));
    if(th!=='sea'){const mt=canvasTex(128,128,(g)=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,252,235,1)');gr.addColorStop(.28,'rgba(255,250,225,1)');gr.addColorStop(.32,'rgba(220,230,255,.35)');gr.addColorStop(1,'rgba(200,215,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);g.fillStyle='rgba(200,200,190,.35)';g.beginPath();g.arc(54,58,7,0,7);g.arc(72,70,5,0,7);g.arc(66,50,4,0,7);g.fill()});
      const moonS=new THREE.Sprite(new THREE.SpriteMaterial({map:mt,fog:false,transparent:true,depthWrite:false}));moonS.scale.set(26,26,1);moonS.position.set(-55,70,-95);skyG.add(moonS)}
  }
  if(th==='city'){const g=glowSprite('#fff6d0',120,.8);g.material.fog=false;g.position.set(0,60,-110);skyG.add(g)}
}
/* cổng quay mặt về phía có lối đi */
function gateFacing(e){const r=Math.floor(e.y/TILE),c=Math.floor(e.x/TILE),open=(rr,cc)=>grid[rr]&&grid[rr][cc]!==undefined&&grid[rr][cc]!=='#';
  for(const[dr,dc]of[[0,-1],[0,1],[1,0],[-1,0]])if(open(r+dr,c+dc))return Math.atan2(dc,dr);return 0}
function paintBg(quiet){
  if(!HAS3D)return;if(!renderer)initGL();
  const c=C(),th=c.theme,cfg=TH[th],rnd=rng(S.chapter*977+3);
  pathSet=computePath();
  if(groundTex)groundTex.dispose();
  scene=new THREE.Scene();scene.background=new THREE.Color(cfg.bg);scene.fog=new THREE.FogExp2(cfg.bg,cfg.fog);
  hemi=new THREE.HemisphereLight(cfg.sky,cfg.gnd,cfg.hemi);scene.add(hemi);
  moon=new THREE.DirectionalLight(cfg.moon,cfg.moonI);moon.castShadow=Q.moonShadow>0;moon.shadow.mapSize.set(Q.moonShadow||1024,Q.moonShadow||1024);const sc=moon.shadow.camera;sc.left=-11;sc.right=11;sc.top=11;sc.bottom=-11;sc.near=1;sc.far=60;moon.shadow.bias=-.0006;moon.shadow.normalBias=.02;scene.add(moon);scene.add(moon.target);
  groundTex=paintGround(cfg,th);
  const far=new THREE.Mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshStandardMaterial({color:cfg.ground[0],roughness:1}));far.rotation.x=-Math.PI/2;far.position.set(COLS/2,-.02,ROWS/2);scene.add(far);
  makeSky(cfg,th);
  const gp=new THREE.Mesh(new THREE.PlaneGeometry(COLS+GM*2,ROWS+GM*2),new THREE.MeshStandardMaterial({map:groundTex,roughness:1}));gp.rotation.x=-Math.PI/2;gp.position.set(COLS/2,0,ROWS/2);gp.receiveShadow=true;scene.add(gp);
  OCC=[];buildWalls(th,cfg,rnd);buildWaterAndDecor(th,cfg,rnd);
  entObjs=new Map();
  for(const e of ents){let o;const p=c.puzzles;
    if(e.kind==='npc'){o=figure(NPCS[S.chapter]);o.traverse(m=>{if(m.isMesh)m.castShadow=true})}
    else if(e.kind==='station')o=makeStation();else if(e.kind==='marker')o=makeMarker(p[e.pk].targets[e.ch][1]);
    else if(e.kind==='altar')o=makeAltar();else if(e.kind==='gate')o=makeGate();else if(e.kind==='item')o=makeItem(c.items[e.ch].icon);
    else if(e.kind==='scroll')o=makeScroll();else o=makeOrb();
    o.position.set(e.x/TILE,0,e.y/TILE);if(e.kind==='gate')o.rotation.y=gateFacing(e);scene.add(o);entObjs.set(e,o)}
  hazObjs=hazards.map(h=>{const o=h.kind==='lion'?makeLion():h.kind==='wave'?makeWave():makeSoldier();o.traverse(m=>{if(m.isMesh)m.castShadow=true});scene.add(o);return o});
  if(!heroO){heroO=makeHero();applyLanternShadow()}scene.add(heroO.g);scene.add(heroO.ghost);
  altarL=new THREE.PointLight('#ff8a30',0,7,2);gateL=new THREE.PointLight('#ffd870',0,8,2);if(Q.extraShadow)for(const L of[altarL,gateL]){L.castShadow=false;L.shadow.mapSize.set(512,512);L.shadow.bias=-.004;L.shadow.camera.far=8}scene.add(altarL);scene.add(gateL);
  starL=null;if(c.star){const sm=ents.find(e=>e.kind==='marker'&&e.ch===c.starOver),sx=sm?sm.x/TILE:COLS/2,sz=sm?sm.y/TILE:ROWS/2;const s=glowSprite('#fff8c8',7,1);s.material.fog=false;s.position.set(sx,11,sz-4);scene.add(s);const s2=emojiSprite('⭐',1.6);s2.material.fog=false;s2.position.copy(s.position);scene.add(s2);starL=new THREE.PointLight('#fff0c0',1.4,12,2);starL.position.set(sx,4.5,sz);scene.add(starL)}
  fx=makeFX(cfg);
  mini=mk(COLS*MS,ROWS*MS);const m=mini.getContext('2d');
  for(let r=0;r<ROWS;r++)for(let cc=0;cc<COLS;cc++){const t=grid[r][cc];m.fillStyle=t==='#'?'#081014':t==='~'?(th==='city'?'#3b98c4':'#1d5584'):t==='='?'#7a5232':pathSet.has(r+','+cc)?cfg.path[0]:cfg.ground[0];m.fillRect(cc*MS,r*MS,MS,MS)}
  camT.set(player.x/TILE,CAM.height,player.y/TILE);if(!quiet){camFaceCenter();camCur=camDist}lastP={x:player.x,y:player.y};if(!quiet){banner=210;fade=1}
}
