'use strict';
/* Mô hình 3D: nhân vật, sư tử, lính, sóng, trạm câu đố, bàn thờ, cổng, vật phẩm */
/* ---------- nhân vật ---------- */
/* ---- hình người mềm mại: thân xoay (lathe), tay chân dạng viên nhộng ---- */
function lathe(pts,seg=18){return new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg)}
function capsule(r,len,seg=12){const pts=[];for(let i=0;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI/2;pts.push([Math.max(.0001,Math.cos(a)*r),-len/2+Math.sin(a)*r])}for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;pts.push([Math.max(.0001,Math.cos(a)*r),len/2+Math.sin(a)*r])}return lathe(pts,seg)}
function limb(parent,r,len,m,x,y,z){const p=new THREE.Group();p.position.set(x,y,z);parent.add(p);add(p,capsule(r,len),m,0,-len/2-r*.3,0);return p}
const SKIN='#eec39a';
function makeHead(g,y,hairCol,o={}){const sk=mat(o.skin||SKIN,{roughness:.7});
  add(g,cyl(.045,.05,.08,10),sk,0,y-.13,0);
  const h=add(g,sph(.12,24,18),sk,0,y,0);h.scale.set(1,1.08,1);
  add(g,sph(.018,8,6),sk,0,y-.01,.118);
  for(const sx of[-1,1]){add(g,sph(.016,8,6),basic('#1a1214'),sx*.042,y+.012,.105,false);add(g,sph(.025,8,6),sk,sx*.118,y,0)}
  const hm=mat(hairCol,{roughness:.9});const hc=add(g,new THREE.SphereGeometry(.132,24,14,0,Math.PI*2,0,Math.PI*.52),hm,0,y+.02,-.008);hc.rotation.x=-.32;
  if(o.long){const b=add(g,sph(.12,16,12),hm,0,y-.06,-.06);b.scale.set(1,1.1,.7)}
  if(o.beard){const b=add(g,sph(.09,16,12),mat(o.beard,{roughness:.9}),0,y-.085,.055);b.scale.set(1,1.25,.75)}
  if(o.hood){const hd=add(g,new THREE.SphereGeometry(.158,24,14,0,Math.PI*2,0,Math.PI*.6),mat(o.hood),0,y+.01,-.02);hd.rotation.x=-.3}
  if(o.band){const t=add(g,new THREE.TorusGeometry(.128,.018,8,24),mat(o.band,{metalness:.4,roughness:.4}),0,y+.06,0);t.rotation.x=Math.PI/2-.25}
}
function figure(s){const g=new THREE.Group(),robe=mat(s.robe),shade=mat(s.shade),sk=mat(SKIN,{roughness:.7});
  add(g,lathe([[0,0],[.29,0],[.28,.06],[.23,.3],[.18,.55],[.165,.68],[.18,.8],[.16,.88],[.1,.92],[0,.93]]),robe,0,0,0);
  add(g,new THREE.TorusGeometry(.172,.022,8,24),mat(s.trim),0,.62,0).rotation.x=Math.PI/2;
  const sash=add(g,box(.07,.5,.02),mat(s.trim),0,.68,.15);sash.rotation.z=.5;sash.scale.y=.9;
  for(const sx of[-1,1]){const a=limb(g,.055,.34,shade,sx*.205,.86,0);a.rotation.z=sx*.12;a.rotation.x=-.15;add(a,sph(.045,12,10),sk,0,-.44,.01);
    const cuff=add(a,cyl(.07,.06,.08,14),shade,0,-.38,0)}
  makeHead(g,1.06,s.hair,{beard:s.beard,hood:s.hood,band:s.band,long:!!s.beard});
  if(s.staff){add(g,cyl(.022,.022,1.5,8),mat('#6a4a28'),.32,.75,.08);add(g,new THREE.TorusGeometry(.08,.02,8,14,Math.PI),mat('#6a4a28'),.4,1.5,.08)}
  return g}
function makeHero(){const g=new THREE.Group(),tun=mat('#2f5d8a'),tunD=mat('#22476c'),pants=mat('#2c3048'),boot=mat('#5a3420',{roughness:.6}),cape=mat('#a3322b',{side:THREE.DoubleSide}),gold=mat('#e0b44a',{metalness:.6,roughness:.35}),sk=mat('#f0c49a',{roughness:.7}),leather=mat('#5a3a20');
  const leg=x=>{const p=limb(g,.06,.34,pants,x,.47,0);const b=add(p,sph(.075,14,10),boot,0,-.44,.03);b.scale.set(1,.75,1.45);add(p,cyl(.068,.072,.14,14),boot,0,-.36,0);return p};
  const legL=leg(-.085),legR=leg(.085);
  add(g,lathe([[0,.38],[.22,.38],[.2,.46],[.16,.58],[.165,.7],[.19,.8],[.17,.86],[.1,.9],[0,.9]]),tun,0,0,0);
  add(g,new THREE.TorusGeometry(.168,.026,8,24),leather,0,.6,0).rotation.x=Math.PI/2;add(g,box(.06,.05,.03),gold,0,.6,.17);
  add(g,box(.03,.32,.02),leather,.06,.75,.16).rotation.z=.6;
  const armL=limb(g,.05,.32,tunD,-.215,.85,0),armR=limb(g,.05,.32,tunD,.215,.85,0);
  for(const a of[armL,armR]){add(a,sph(.045,12,10),sk,0,-.42,.01);add(a,cyl(.062,.055,.07,14),leather,0,-.35,0)}
  makeHead(g,1.04,'#7a3b1d',{skin:'#f0c49a'});
  add(g,new THREE.TorusGeometry(.12,.035,10,24),mat('#a3322b'),0,.9,-.01).rotation.x=Math.PI/2;add(g,sph(.03,10,8),gold,0,.9,.125);
  const capeP=new THREE.Group();capeP.position.set(0,.9,-.02);g.add(capeP);
  const cg=new THREE.CylinderGeometry(.16,.3,.72,20,4,true,Math.PI-1.25,2.5);add(capeP,cg,cape,0,-.36,0);
  const lan=new THREE.Group();lan.position.set(0,-.44,.07);armR.add(lan);
  add(lan,new THREE.TorusGeometry(.04,.008,6,12,Math.PI),mat('#3a2a10'),0,.03,0,false);
  add(lan,cyl(.065,.065,.025,8),mat('#3a2a10',{metalness:.5}),0,-.03,0,false);add(lan,cyl(.065,.065,.025,8),mat('#3a2a10',{metalness:.5}),0,-.19,0,false);
  add(lan,cyl(.048,.048,.14,8),basic('#ffd772'),0,-.11,0,false);add(lan,new THREE.ConeGeometry(.07,.06,8),mat('#3a2a10'),0,0,0,false);
  const light=new THREE.PointLight('#ffb35a',3,9,1.4);light.position.set(0,-.11,0);light.castShadow=true;light.shadow.mapSize.set(512,512);light.shadow.bias=-.004;light.shadow.camera.near=.1;light.shadow.camera.far=9;lan.add(light);
  const lg=glowSprite('#ffc870',.9,.9);lg.position.set(0,-.11,0);lan.add(lg);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});lan.traverse(o=>{if(o.isMesh)o.castShadow=false});armR.traverse(o=>{if(o.isMesh)o.castShadow=false});
  const gm=new THREE.MeshBasicMaterial({color:'#ffe2a0',transparent:true,opacity:.32,depthWrite:false,depthFunc:THREE.GreaterDepth});
  const ghost=new THREE.Group();add(ghost,cyl(.24,.27,.9,12),gm,0,.47,0,false);add(ghost,sph(.2,12,10),gm,0,1.05,0,false);ghost.children.forEach(o=>o.renderOrder=10);
  return{g,legL,legR,armL,armR,capeP,lan,light,lg,ghost}}
function makeLion(){const g=new THREE.Group(),b=mat('#c8913e'),m=mat('#7a3f16'),l=mat('#a8752e');
  const body=add(g,sph(1,12,10),b,0,.42,0);body.scale.set(.44,.22,.2);
  const mane=add(g,sph(1,12,10),m,.34,.56,0);mane.scale.set(.2,.25,.26);
  add(g,sph(.13,12,10),mat('#e0aa55'),.5,.54,0);add(g,box(.08,.06,.1),mat('#3a2010'),.62,.52,0);
  for(const z of[-.08,.08])add(g,box(.02,.03,.02),basic('#1a1010'),.6,.6,z,false);
  const legs=[];for(const[x,z]of[[.26,.1],[.26,-.1],[-.26,.1],[-.26,-.1]]){const p=new THREE.Group();p.position.set(x,.34,z);g.add(p);add(p,cyl(.05,.045,.32,6),l,0,-.16,0);legs.push(p)}
  const tail=add(g,cyl(.02,.02,.4,5),b,-.56,.5,0);tail.rotation.z=1;add(g,sph(.06,6,5),m,-.72,.6,0);
  g.userData.legs=legs;return g}
function makeSoldier(){const outer=new THREE.Group(),g=figure({robe:'#8a2a22',shade:'#6a1e18',trim:'#c89a40',hair:'#3a2a1a',beard:'#3a2a1a'});g.rotation.y=Math.PI/2;outer.add(g);
  const hel=add(g,new THREE.SphereGeometry(.15,20,12,0,Math.PI*2,0,Math.PI*.55),mat('#c89a40',{metalness:.6,roughness:.35}),0,1.09,0);add(g,box(.035,.14,.3),mat('#a02020'),0,1.28,0);
  const sh=add(g,cyl(.24,.24,.04,24),mat('#7a5a2a',{metalness:.3}),-.3,.7,.05);sh.rotation.z=Math.PI/2;add(g,sph(.05,12,10),mat('#e0c060',{metalness:.7}),-.33,.7,.05);
  add(g,cyl(.018,.018,2,8),mat('#8a8a8a',{metalness:.5}),.3,.95,.12);add(g,new THREE.ConeGeometry(.04,.16,8),mat('#e8e8e8',{metalness:.8}),.3,2,.12);
  outer.userData.legs=[];return outer}
function makeWave(){const g=new THREE.Group(),wm=new THREE.MeshStandardMaterial({color:'#2f78b0',transparent:true,opacity:.85,roughness:.15,metalness:.2,emissive:'#0a3050'}),fm=mat('#e8f6ff',{flatShading:false,roughness:.3,emissive:'#6a8aa0'});
  const parts=[];for(const[x,s]of[[-.3,.3],[0,.42],[.32,.3]]){const o=add(g,sph(1,12,8),wm,x,.2,0,false);o.scale.set(s,s*.7,.32);parts.push(o)}
  for(const[x,y,s]of[[-.1,.48,.12],[.12,.5,.14],[.3,.4,.09],[-.3,.38,.08]]){const f=add(g,sph(s,8,6),fm,x,y,.05,false);parts.push(f)}
  g.userData.parts=parts;return g}

/* ---------- vật thể ---------- */
function makeStation(){const g=new THREE.Group();
  add(g,box(.68,.14,.68),mat('#4d5460'),0,.07,0);add(g,box(.34,.86,.34),mat('#6e7684'),0,.57,0);add(g,box(.48,.1,.48),mat('#8a93a2'),0,1.03,0);add(g,box(.4,.06,.4),mat('#5d6470'),0,.17,0);
  const rm=new THREE.MeshBasicMaterial({map:runeTex,transparent:true,color:'#ffd760',depthWrite:false});let rune=null;
  for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.2,.3),rm),a=i*Math.PI/2;m.position.set(Math.sin(a)*.172,.6,Math.cos(a)*.172);m.rotation.y=a;g.add(m);rune=rune||m}
  const gl=glowSprite('#ffc94a',1.3,.7);gl.position.set(0,.6,0);g.add(gl);
  const cr=new THREE.Mesh(new THREE.OctahedronGeometry(.14,0),new THREE.MeshBasicMaterial({color:'#c8ffe8'}));cr.position.y=1.38;g.add(cr);
  const cg=glowSprite('#8ff0c8',1.1,.7);cg.position.y=1.38;g.add(cg);
  g.userData={rune,gl,cr,cg};return g}
function makeMarker(icon){const g=new THREE.Group();add(g,cyl(.34,.4,.1,14),mat('#6a6a64'),0,.05,0);add(g,cyl(.28,.32,.06,14),mat('#85857c'),0,.13,0);
  const s=emojiSprite(icon,.8);s.position.y=.6;g.add(s);const gl=glowSprite('#fff0b0',1.6,0);gl.position.y=.5;g.add(gl);g.userData={spr:s,gl};return g}
function makeAltar(){const g=new THREE.Group();add(g,box(.9,.5,.58),mat('#6e685e'),0,.25,0);add(g,box(1.02,.1,.7),mat('#9c968a'),0,.55,0);add(g,box(.6,.04,.02),mat('#545048'),0,.3,.3);
  add(g,cyl(.22,.15,.14,12),mat('#3a3330',{metalness:.4}),0,.67,0);
  const flame=new THREE.Group();flame.position.y=.72;g.add(flame);
  const add2=(r,h,col,y)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,8),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.y=y;flame.add(m);return m};
  const f1=add2(.16,.5,'#ff6a1a',.25),f2=add2(.11,.38,'#ffb02e',.2),f3=add2(.06,.24,'#fff0a0',.13);const gl=glowSprite('#ff8a2a',2.4,.8);gl.position.y=.3;flame.add(gl);
  g.userData={flame,fl:[f1,f2,f3]};return g}
const portalTex=()=>canvasTex(64,128,(g)=>{const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#ffd860');gr.addColorStop(1,'#fff8e0');g.fillStyle=gr;g.beginPath();g.moveTo(0,128);g.lineTo(0,32);g.arc(32,32,32,Math.PI,0);g.lineTo(64,128);g.fill()});
function makeGate(){const g=new THREE.Group(),st=mat('#8a867c'),sd=mat('#6a675f');
  for(const sx of[-1,1]){add(g,box(.3,1.5,.36),st,sx*.52,.75,0);add(g,box(.38,.12,.42),sd,sx*.52,.06,0);add(g,box(.36,.1,.4),sd,sx*.52,1.48,0)}
  const arch=add(g,new THREE.TorusGeometry(.52,.15,8,18,Math.PI),st,0,1.5,0);arch.scale.z=1.2;add(g,box(.18,.22,.4),mat('#a8a49a'),0,2.08,0);add(g,box(1.5,.08,.6),sd,0,.04,.05);
  const door=new THREE.Group();g.add(door);add(door,box(.74,1.5,.06),mat('#5a3a20'),0,.75,0);const top=add(door,new THREE.CylinderGeometry(.37,.37,.06,16,1,false,-Math.PI/2,Math.PI),mat('#5a3a20'),0,1.5,0);top.rotation.x=Math.PI/2;
  for(const y of[.45,1.1])add(door,box(.76,.05,.08),mat('#2a2a30',{metalness:.6}),0,y,0);add(door,box(.08,.12,.1),mat('#e8b840',{metalness:.7,roughness:.3}),.15,.78,.02);
  const portal=new THREE.Group();g.add(portal);const pm=new THREE.Mesh(new THREE.PlaneGeometry(.76,1.52),new THREE.MeshBasicMaterial({map:portalTex(),transparent:true,depthWrite:false}));pm.position.y=1.0;portal.add(pm);
  const gl=glowSprite('#ffd870',3.4,.85);gl.position.set(0,1,.2);portal.add(gl);
  for(let i=0;i<3;i++){const ray=new THREE.Mesh(new THREE.PlaneGeometry(.25,3),new THREE.MeshBasicMaterial({color:'#fff0b0',transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));ray.position.set(-.2+i*.2,1.5,.3);ray.rotation.z=-.3+i*.3;portal.add(ray)}
  g.userData={door,portal,gl};return g}
function makeItem(icon){const g=new THREE.Group(),s=emojiSprite(icon,.48);s.position.y=.42;g.add(s);const gl=glowSprite('#ffffff',.9,.35);gl.position.y=.4;g.add(gl);g.userData={spr:s,gl};return g}
function makeScroll(){const g=new THREE.Group(),inner=new THREE.Group();inner.position.y=.38;g.add(inner);
  const b=add(inner,cyl(.075,.075,.32,12),mat('#efe1b5',{flatShading:false}),0,0,0);b.rotation.z=Math.PI/2;
  for(const x of[-.18,.18]){const e=add(inner,cyl(.09,.09,.04,12),mat('#a07c44'),x,0,0);e.rotation.z=Math.PI/2}
  const rb=add(inner,new THREE.TorusGeometry(.078,.014,6,14),mat('#b8322a'),0,0,0);rb.rotation.y=Math.PI/2;
  const gl=glowSprite('#ffd98a',1.4,.8);gl.position.y=.38;g.add(gl);g.userData={inner,gl};return g}
function makeOrb(){const g=new THREE.Group(),c=new THREE.Mesh(sph(.07,10,8),basic('#fff6c8'));c.position.y=.5;g.add(c);const gl=glowSprite('#ffe9a0',1,1);gl.position.y=.5;g.add(gl);g.userData={c,gl};return g}
