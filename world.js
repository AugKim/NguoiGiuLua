'use strict';
/* Mặt đất, đường đi, cây, đá, tường, nhà, nước, cỏ hoa */
/* ---------- mặt đất ---------- */
const GT=32,GM=8;
/* gió: lá và cỏ đung đưa (chỉ ở mức đồ họa có wind) */
const windU={value:0};
function windMat(opts,amp,key){const m=new THREE.MeshStandardMaterial(Object.assign({color:'#ffffff',flatShading:false},opts));if(!Q.wind)return m;
  m.onBeforeCompile=sh=>{sh.uniforms.uTime=windU;sh.vertexShader='uniform float uTime;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 wp=(instanceMatrix*vec4(position,1.0)).xyz;\n#else\nvec3 wp=position;\n#endif\nfloat wv=sin(uTime*1.6+wp.x*.7+wp.z*.5)*.6+sin(uTime*2.7+wp.x*1.9+wp.z*1.3)*.4;\nfloat hk=max(0.0,position.y+'+(key==='leaf'?'1.0':'0.0')+');\ntransformed.x+=wv*'+amp.toFixed(3)+'*hk;transformed.z+=wv*'+(amp*.6).toFixed(3)+'*hk;')};
  m.customProgramCacheKey=()=>'wind-'+key;return m}
function computePath(){
  const key=(r,c)=>r+','+c,sr=Math.floor(start.y/TILE),sc=Math.floor(start.x/TILE);
  const ok=(r,c)=>r>=0&&c>=0&&r<ROWS&&c<COLS&&!'#~E'.includes(grid[r][c]);
  const prev=new Map([[key(sr,sc),null]]),q=[[sr,sc]];
  while(q.length){const[r,c]=q.shift();for(const[dr,dc]of[[0,1],[1,0],[0,-1],[-1,0]]){const nr=r+dr,nc=c+dc,k=key(nr,nc);if(ok(nr,nc)&&!prev.has(k)){prev.set(k,key(r,c));q.push([nr,nc])}}}
  const set=new Set();
  for(const e of ents.filter(e=>e.kind==='gate'||e.kind==='altar')){const er=Math.floor(e.y/TILE),ec=Math.floor(e.x/TILE);let k=null;for(const[dr,dc]of[[0,-1],[1,0],[-1,0],[0,1]]){const kk=key(er+dr,ec+dc);if(prev.has(kk)){k=kk;break}}while(k){set.add(k);k=prev.get(k)}}
  return set;
}
function paintGround(cfg,th){
  const w=(COLS+GM*2)*GT,h=(ROWS+GM*2)*GT,rnd=rng(S.chapter*131+7),k=Q.groundRes/GT;
  const t=canvasTex(w*k,h*k,(g)=>{g.scale(k,k);
    g.fillStyle=cfg.ground[0];g.fillRect(0,0,w,h);
    for(let i=0;i<1500;i++){g.globalAlpha=.22+rnd()*.3;g.fillStyle=cfg.ground[rnd()*4|0];g.beginPath();g.ellipse(rnd()*w,rnd()*h,8+rnd()*42,6+rnd()*26,rnd()*3,0,7);g.fill()}
    for(let i=0;i<30000;i++){g.globalAlpha=.3+rnd()*.45;g.fillStyle=cfg.ground[rnd()*4|0];const x=rnd()*w,y=rnd()*h;
      if(th==='garden'||th==='valley'||th==='night')g.fillRect(x,y,1.4,3+rnd()*4);else if(th==='desert'||th==='sea')g.fillRect(x,y,4+rnd()*9,1.3);else g.fillRect(x,y,2,2)}
    g.globalAlpha=1;
    if(th==='city'){g.strokeStyle='rgba(150,110,40,.45)';g.lineWidth=1.2;for(let x=0;x<w;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<h;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<1500;i++)g.fillRect(rnd()*w,rnd()*h,2,2)}
    if(th==='desert'||th==='sea'){g.strokeStyle='rgba(255,240,200,.22)';g.lineWidth=2;for(let i=0;i<500;i++){const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+14,y-5,x+30,y);g.stroke()}}
    if(th==='cave'){g.strokeStyle='rgba(10,8,6,.55)';g.lineWidth=1.5;for(let i=0;i<300;i++){let x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=rnd()*16-8;y+=rnd()*16-8;g.lineTo(x,y)}g.stroke()}}
    for(const k of pathSet){const[r,c]=k.split(',').map(Number);if(grid[r][c]==='=')continue;const x=(c+GM)*GT,y=(r+GM)*GT;
      g.fillStyle=cfg.path[2];g.globalAlpha=.6;rrect(g,x-4,y-4,GT+8,GT+8,10);g.fill();g.globalAlpha=1;
      if(th==='city'){g.fillStyle=cfg.path[0];g.fillRect(x,y,GT,GT);g.strokeStyle=cfg.path[2];g.lineWidth=1;g.strokeRect(x+.5,y+.5,GT/2,GT/2);g.strokeRect(x+GT/2+.5,y+GT/2+.5,GT/2-1,GT/2-1);g.fillStyle='#fff';g.fillRect(x+4,y+4,3,2);continue}
      for(let row=0;row<3;row++){let cx=x+1+(row%2)*4;while(cx<x+GT-4){const sw=7+rnd()*7;g.fillStyle=cfg.path[rnd()<.5?0:1];rrect(g,cx,y+1+row*10.5,Math.min(sw,x+GT-cx-1),9,3);g.fill();g.fillStyle='rgba(255,255,255,.16)';g.fillRect(cx+2,y+2+row*10.5,sw-5,1.5);cx+=sw+1.5}}}
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const tt=grid[r][c],x=(c+GM)*GT,y=(r+GM)*GT;
      if(tt==='~'||tt==='='){g.fillStyle=th==='city'?'#2a6a88':'#0a1e2c';rrect(g,x-2,y-2,GT+4,GT+4,8);g.fill()}
      if(tt==='#'){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+GT/2,y+GT/2,GT*.7,GT*.6,0,0,7);g.fill()}}
    if(k>1){const fine=rng(S.chapter*7+1);for(let i=0;i<60000;i++){g.globalAlpha=.25+fine()*.35;g.fillStyle=cfg.ground[fine()*4|0];const x=fine()*w,y=fine()*h;if(th==='garden'||th==='valley'||th==='night')g.fillRect(x,y,.6,1.4+fine()*2);else g.fillRect(x,y,.8+fine()*1.6,.6)}g.globalAlpha=1}
  });
  t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;
}

/* ---------- tường, cây, đá, nhà ---------- */
/* OCC: các khối có thể che máy quay — được tạm ẩn khi chắn giữa máy quay và nhân vật (xem camera.js) */
let OCC=[];
/* Vẽ hàng loạt: chia theo vùng 6×6 ô để trình vẽ bỏ qua vùng ngoài tầm nhìn và ngoài vùng đổ bóng */
function inst(geo,m,list,cast=true,occ=false){if(!list.length)return;
  const groups=new Map();for(const it of list){const bx=it.b?it.b[0]:it.p[0],bz=it.b?it.b[1]:it.p[2],k=Math.floor(bx/6)+','+Math.floor(bz/6);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(it)}
  const d=new THREE.Object3D(),col=new THREE.Color();
  for(const sub of groups.values()){
    const c=new THREE.Vector3();sub.forEach(it=>c.add(_v.set(it.p[0],it.p[1],it.p[2])));c.multiplyScalar(1/sub.length);
    let rad=0;sub.forEach(it=>{rad=Math.max(rad,c.distanceTo(_v.set(it.p[0],it.p[1],it.p[2]))+Math.max(it.s[0],it.s[1],it.s[2])*1.2+.5)});
    const g=geo.clone();g.boundingSphere=new THREE.Sphere(c,rad);
    const im=new THREE.InstancedMesh(g,m,sub.length);
    sub.forEach((it,i)=>{d.position.set(it.p[0],it.p[1],it.p[2]);d.rotation.set(it.rx||0,it.r||0,it.rz||0);d.scale.set(it.s[0],it.s[1],it.s[2]);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,col.set(it.col||'#ffffff'))});
    if(im.instanceColor)im.instanceColor.needsUpdate=true;im.castShadow=cast;im.receiveShadow=true;scene.add(im);
    if(occ)OCC.push({im,list:sub,orig:im.instanceMatrix.array.slice(),hid:new Uint8Array(sub.length)})}
}
/* ---- hình khối mềm mại dùng chung (tạo một lần) ---- */
let GEO=null;
function softGeos(){if(GEO)return GEO;const v=new THREE.Vector3();
  const shade=(g,lo,hi)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);g.computeBoundingBox();const b=g.boundingBox;
    for(let i=0;i<p.count;i++){const t=(p.getY(i)-b.min.y)/(b.max.y-b.min.y||1),k=lo+(hi-lo)*t;c[i*3]=c[i*3+1]=c[i*3+2]=k}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g};
  const bump=(g,amp,fq,seed,radialNormals)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*fq+seed)*Math.sin(v.y*fq*.9+seed*.7)*Math.sin(v.z*fq*1.1+seed*1.3)+.45*Math.sin(v.x*fq*2.3+v.z*fq*1.9+seed);v.multiplyScalar(1+amp*n);p.setXYZ(i,v.x,v.y,v.z)}
    if(radialNormals){const nr=g.attributes.normal;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();nr.setXYZ(i,v.x,v.y,v.z)}}else g.computeVertexNormals();return g};
  const leaf=shade(bump(new THREE.SphereGeometry(1,Q.leaf[0],Q.leaf[1]),.13,3.2,1.7,true),.5,1.15);
  const trunk=new THREE.CylinderGeometry(.55,1,1,10,5);trunk.translate(0,.5,0);{const p=trunk.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)+Math.sin(y*3)*.08*y)}trunk.computeVertexNormals()}shade(trunk,.6,1.05);
  const rock=bump(new THREE.SphereGeometry(1,Q.rock[0],Q.rock[1]),.22,2.1,4.2,false);{const p=rock.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<-.35)p.setY(i,-.35);rock.computeVertexNormals()}shade(rock,.65,1.1);
  /* một bụi cỏ: 5 lá mảnh, cong nhẹ, gốc tối ngọn sáng */
  const pos=[],col=[],nor=[];for(let k=0;k<5;k++){const a=k/5*Math.PI*2+.3,ca=Math.cos(a),sa=Math.sin(a),w=.05,lean=.25+k%2*.15;
    const P=(t,side)=>[ca*lean*t*t+(-sa)*w*(1-t)*side,t,sa*lean*t*t+ca*w*(1-t)*side];
    const segs=[0,.45,1];for(let q=0;q<2;q++){const t0=segs[q],t1=segs[q+1],A=P(t0,-1),B=P(t0,1),C=P(t1,-1),D=P(t1,1);
      for(const V of[A,B,C,B,D,C]){pos.push(...V);nor.push(0,1,0);const k2=.45+.7*V[1];col.push(k2,k2,k2)}}}
  const grass=new THREE.BufferGeometry();grass.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));grass.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));grass.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  return GEO={leaf,trunk,rock,grass}}
/* cây cao gấp 3–4 lần người (người cao khoảng 1,15) */
function addTree(L,x,z,rnd,cfg,sc=1,lite=false){const s=(.85+rnd()*.35)*sc,lv=cfg.leaves,pick=()=>lv[rnd()*lv.length|0],b=[x,z];
  if(cfg.tree==='cypress'){const h=(3.6+rnd()*1.6)*s;L.trunk.push({p:[x,0,z],s:[.1*s,h*.3,.1*s],b,col:cfg.trunk});L.can.push({p:[x,h*.56,z],s:[.48*s,h*.48,.48*s],r:rnd()*6,b,col:pick()});L.can.push({p:[x+.05,h*.42,z+.04],s:[.55*s,h*.3,.55*s],r:rnd()*6,b,col:pick()});return}
  const ol=cfg.tree==='olive',th=(ol?1.2+rnd()*.4:2.0+rnd()*.8)*s,R=(ol?1.05:1.1)*s,top=th+R*.45;
  L.trunk.push({p:[x,0,z],s:[(ol?.2:.15)*s,th+.5,(ol?.2:.15)*s],r:rnd()*6,rz:(rnd()-.5)*(ol?.35:.12),b,col:cfg.trunk});
  L.can.push({p:[x,top,z],s:[R*.9,R*(ol?.6:.78),R*.9],r:rnd()*6,b,col:pick()});
  const n=lite?2:ol?4:5;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(),d=R*(.5+rnd()*.15),rr=R*(.5+rnd()*.18);L.can.push({p:[x+Math.cos(a)*d,top+(rnd()-.4)*.5*R,z+Math.sin(a)*d],s:[rr,rr*(ol?.62:.8),rr],r:rnd()*6,b,col:pick()})}
  if(!lite)L.can.push({p:[x+(rnd()-.5)*.3,top+R*.5,z+(rnd()-.5)*.3],s:[R*.55,R*.5,R*.55],r:rnd()*6,b,col:pick()});
  if(Q.under&&!lite){const n=2+(rnd()*3|0);for(let i=0;i<n;i++){const a=rnd()*6.28,d=.35+rnd()*.3,rr=.18+rnd()*.17;L.can.push({p:[x+Math.cos(a)*d,rr*.55,z+Math.sin(a)*d],s:[rr,rr*.75,rr],r:rnd()*6,b,col:lv[rnd()*lv.length|0]})}
    for(let i=0;i<3;i++){const a=rnd()*6.28,d=.3+rnd()*.4;L.fern.push({p:[x+Math.cos(a)*d,0,z+Math.sin(a)*d],s:[2.2+rnd(),.45+rnd()*.25,2.2+rnd()],r:rnd()*6,b,col:lv[rnd()*lv.length|0]})}}
  if(!lite&&cfg.fruit&&rnd()<.45)for(let i=0;i<7;i++){const a=rnd()*6.28;L.fruit.push({p:[x+Math.cos(a)*R*.95,top-.35+rnd()*.6,z+Math.sin(a)*R*.95],s:[.07,.07,.07],b,col:'#c8382a'})}
  if(!lite&&cfg.fruit&&rnd()<.3)for(let i=0;i<12;i++){const a=rnd()*6.28;L.fruit.push({p:[x+Math.cos(a)*R*.9,top-.1+rnd()*.7,z+Math.sin(a)*R*.9],s:[.05,.05,.05],b,col:rnd()<.5?'#f4a0c0':'#fff0f4'})}
}
function buildWalls(th,cfg,rnd){
  const L={trunk:[],can:[],fruit:[],fern:[],rock:[],block:[],gem:[],house:[],roof:[],win:[],crystal:[],dune:[]};
  const southOf=(r,c)=>r>0&&grid[r-1]&&grid[r-1][c]==='E';
  for(let r=-Q.ring;r<ROWS+Q.ring;r++)for(let c=-Q.ring;c<COLS+Q.ring;c++){
    const inMap=r>=0&&r<ROWS&&c>=0&&c<COLS;if(inMap&&grid[r][c]!=='#')continue;
    if(!inMap){const dd=Math.max(-r,r-ROWS+1,-c,c-COLS+1);if(rnd()>(dd<=4?(th==='cave'?1:(th==='city'?.55:.72)*Q.ringNear):(th==='cave'?.7:th==='city'?.22:.3)*Q.ringFar))continue}
    const h=hash(r+60,c+60),border=!inMap||r===0||r===ROWS-1||c===0||c===COLS-1,low=inMap&&(r===ROWS-1||southOf(r,c));
    const jx=inMap?0:(rnd()-.5)*.5,jz=inMap?0:(rnd()-.5)*.5,x=c+.5+jx,z=r+.5+jz;
    if(low){
      if(cfg.tree){const lv=cfg.leaves;L.can.push({p:[x-.22,.3,z],s:[.45,.38,.45],r:rnd()*6,col:lv[rnd()*lv.length|0]});L.can.push({p:[x+.24,.28,z+.05],s:[.4,.34,.4],r:rnd()*6,col:lv[rnd()*lv.length|0]})}
      else if(cfg.rock||cfg.cliff){const rc=cfg.rock||cfg.cliff;L.rock.push({p:[x,.15,z],s:[.45,.28,.4],r:rnd()*6,col:rc[rnd()*rc.length|0]})}
      else{const bc=cfg.block;L.block.push({p:[x,.2,z],s:[1,.4,1],col:bc[rnd()*bc.length|0]})}
      continue}
    let style;
    if(th==='garden')style='tree';else if(th==='desert')style=border?'cliff':'rock';else if(th==='valley')style=border?(h<.6?'tree':'rock'):'rock';
    else if(th==='cave')style='block';else if(th==='night')style=border?'tree':'house';else if(th==='sea')style='cliff';else style='block';
    if(style==='tree'){const dd=inMap?0:Math.max(-r,r-ROWS+1,-c,c-COLS+1);addTree(L,x,z,rnd,cfg,!inMap?1.1+rnd()*.25:1,dd>Q.liteFrom)}
    else if(style==='rock'){const rc=cfg.rock;L.rock.push({p:[x,.28,z],s:[.48+rnd()*.15,.38+rnd()*.25,.46+rnd()*.15],r:rnd()*6,rx:rnd()*.3,col:rc[rnd()*rc.length|0]});if(rnd()<.6)L.rock.push({p:[x+(rnd()-.5)*.5,.14,z+(rnd()-.5)*.5],s:[.22,.18,.22],r:rnd()*6,col:rc[rnd()*rc.length|0]});if(cfg.shrub&&rnd()<.3)L.can.push({p:[x+.3,.15,z+.3],s:[.18,.14,.18],col:cfg.shrub[rnd()*2|0]})}
    else if(style==='cliff'){const cc=cfg.cliff;if(!inMap&&th==='desert'&&rnd()<.55){L.dune.push({p:[x,0,z],s:[.9+rnd()*.6,.3+rnd()*.25,.8+rnd()*.5],r:rnd()*6,col:cfg.ground[3]})}else{const hh=(inMap?.9:1.2)+rnd()*.9;L.rock.push({p:[x,hh*.55,z],s:[.62+rnd()*.12,hh,.6+rnd()*.12],r:rnd()*6,rx:(rnd()-.5)*.3,col:cc[rnd()*cc.length|0]});L.rock.push({p:[x+(rnd()-.5)*.6,.2,z+(rnd()-.5)*.6],s:[.32,.28,.3],r:rnd()*6,col:cc[rnd()*cc.length|0]});if(rnd()<.5)L.rock.push({p:[x+(rnd()-.5)*.5,hh*1.05,z+(rnd()-.5)*.3],s:[.28,.22,.26],r:rnd()*6,col:cc[rnd()*cc.length|0]})}}
    else if(style==='house'){const hh=2.1+rnd()*.7;L.house.push({p:[x,hh/2,z],s:[.96,hh,.96],col:cfg.house[rnd()*3|0]});L.roof.push({p:[x,hh+.04,z],s:[1.04,.08,1.04],col:'#a08a66'});
      if(grid[r+1]&&grid[r+1][c]!=='#'){const lit=h>.4;L.win.push({p:[x-.18,hh*.62,z+.485],s:[.22,.28,1],col:lit?'#ffcf60':'#2a2018'});if(h>.6)L.win.push({p:[x+.2,.42,z+.485],s:[.3,.84,1],col:'#3a2414'})}}
    else{const city=th==='city',hh=city?(border?3.2:2.3):2.4+rnd()*1.1,bc=cfg.block;L.block.push({p:[x,hh/2,z],s:[1,hh,1],col:bc[rnd()*bc.length|0]});if(!city){L.rock.push({p:[x+(rnd()-.5)*.4,hh,z+(rnd()-.5)*.4],s:[.42,.3,.4],r:rnd()*6,col:bc[rnd()*bc.length|0]});if(rnd()<.6)L.rock.push({p:[x+(rnd()-.5)*.7,.18,z+.5],s:[.25,.22,.22],r:rnd()*6,col:bc[rnd()*bc.length|0]})}
      if(city){if(border)for(const[dx,dz]of[[-.3,-.3],[.3,.3],[-.3,.3],[.3,-.3]])L.block.push({p:[x+dx,hh+.12,z+dz],s:[.24,.24,.24],col:bc[0]});if(h>.45)L.gem.push({p:[x,hh*.6,z+.5],s:[.1,.15,.06],col:cfg.gems[h*6|0]});if(h<.3)L.gem.push({p:[x+.5,hh*.5,z],s:[.06,.15,.1],col:cfg.gems[(h*20|0)%6]})}
      else if(h>.72)L.crystal.push({p:[x+(rnd()-.5)*.6,hh*(.2+rnd()*.5),z+.5],s:[.08,.2,.08],r:rnd(),rz:(rnd()-.5)*.6,col:cfg.crystal[rnd()*3|0]})}
  }
  const W='#ffffff';
  const G=softGeos();
  inst(G.trunk,mat(W,{vertexColors:true,roughness:.95}),L.trunk,true,true);
  inst(G.leaf,windMat({vertexColors:true,roughness:.8},.035,'leaf'),L.can,true,true);
  inst(G.grass,windMat({vertexColors:true,side:THREE.DoubleSide,roughness:.9},.08,'fern'),L.fern,false,true);
  inst(sph(1,10,8),mat(W,{roughness:.45}),L.fruit,false,true);
  inst(G.rock,new THREE.MeshStandardMaterial({color:W,map:stoneTex,vertexColors:true,roughness:.95}),L.rock,true,true);
  inst(sph(1,24,14),new THREE.MeshStandardMaterial({color:W,roughness:1}),L.dune);
  inst(box(1,1,1),new THREE.MeshStandardMaterial({color:W,map:th==='city'?brickTex:stoneTex,roughness:th==='city'?.6:.95,metalness:th==='city'?.25:0}),L.block,true,true);
  inst(box(1,1,1),new THREE.MeshStandardMaterial({color:W,map:plasterTex,roughness:.95}),L.house,true,true);
  inst(box(1,1,1),mat(W),L.roof,true,true);
  inst(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:W}),L.win,false,true);
  inst(new THREE.OctahedronGeometry(1,0),new THREE.MeshBasicMaterial({color:W}),L.gem,false,true);
  inst(new THREE.OctahedronGeometry(1,0),new THREE.MeshBasicMaterial({color:W}),L.crystal,false,true);
}
function buildWaterAndDecor(th,cfg,rnd){
  const wl=[],plank=[],grass=[],flow=[],reed=[],stal=[],peb=[],stem=[],cap=[];
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const t=grid[r][c],x=c+.5,z=r+.5;
    if(t==='~'||t==='=')wl.push({p:[x,.03,z],s:[1.002,1.002,1],rx:-Math.PI/2});
    if(t==='='){const hz=(grid[r-1]&&grid[r-1][c]==='~')||(grid[r+1]&&grid[r+1][c]==='~');for(let i=0;i<4;i++){const o=-.375+i*.25;plank.push(hz?{p:[x+o,.1,z],s:[.21,.06,.92],col:i%2?'#7a5232':'#8e6440'}:{p:[x,.1,z+o],s:[.92,.06,.21],col:i%2?'#7a5232':'#8e6440'})}
      if(hz){plank.push({p:[x,.3,z-.47],s:[1,.05,.05],col:'#4a2e18'},{p:[x,.3,z+.47],s:[1,.05,.05],col:'#4a2e18'},{p:[x-.45,.18,z-.47],s:[.07,.32,.07],col:'#3a2414'},{p:[x-.45,.18,z+.47],s:[.07,.32,.07],col:'#3a2414'})}
      else{plank.push({p:[x-.47,.3,z],s:[.05,.05,1],col:'#4a2e18'},{p:[x+.47,.3,z],s:[.05,.05,1],col:'#4a2e18'})}}
    const open=t==='.'&&!pathSet.has(r+','+c);
    if(open&&cfg.grass){const n=Math.round((5+(rnd()*5|0))*Q.grass);for(let i=0;i<n;i++)grass.push({p:[x+(rnd()-.5)*.9,0,z+(rnd()-.5)*.9],s:[.7+rnd()*.5,.22+rnd()*.2,.7+rnd()*.5],r:rnd()*6,col:cfg.grass[rnd()*cfg.grass.length|0]});if(rnd()<.35*Q.flow)flow.push({p:[x+(rnd()-.5)*.8,.16,z+(rnd()-.5)*.8],s:[.05,.05,.05],col:cfg.flowers[rnd()*cfg.flowers.length|0]})}
    if(open&&cfg.reed){const nearW=[[0,1],[1,0],[0,-1],[-1,0]].some(([a,b])=>grid[r+a]&&grid[r+a][c+b]==='~');if(nearW)for(let i=0;i<6;i++)reed.push({p:[x+(rnd()-.5)*.8,0,z+(rnd()-.5)*.8],s:[.5,.6+rnd()*.35,.5],r:rnd()*6,col:cfg.reed[rnd()*2|0]})}
    if(Q.pebble&&(open||pathSet.has(r+','+c))&&th!=='city'){const n=1+(rnd()*4|0),pc=cfg.rock||cfg.cliff||cfg.block||['#77736a','#8a857a','#5f5b54'];for(let i=0;i<n;i++){const sz=.035+rnd()*.05;peb.push({p:[x+(rnd()-.5)*.9,sz*.3,z+(rnd()-.5)*.9],s:[sz*1.3,sz*.7,sz],r:rnd()*6,col:pc[rnd()*pc.length|0]})}
      if(open&&cfg.tree&&rnd()<.22){const n=1+(rnd()*3|0),bx=x+(rnd()-.5)*.6,bz=z+(rnd()-.5)*.6,red=rnd()<.5;for(let i=0;i<n;i++){const ox=bx+(rnd()-.5)*.18,oz=bz+(rnd()-.5)*.18,hgt=.05+rnd()*.06;stem.push({p:[ox,hgt/2,oz],s:[.012,hgt,.012],col:'#e8dcc0'});cap.push({p:[ox,hgt,oz],s:[.045+rnd()*.03,.03,.045+rnd()*.03],r:rnd()*6,col:red?'#b8402a':'#d8b884'})}}}
    if(open&&th==='cave'&&rnd()<.12)stal.push({p:[x+(rnd()-.5)*.6,.15,z+(rnd()-.5)*.6],s:[.08,.3+rnd()*.2,.08],col:'#4a4350'});
    if(open&&th==='desert'&&rnd()<.1)grass.push({p:[x+(rnd()-.5)*.7,0,z+(rnd()-.5)*.7],s:[1.6,.3,1.6],r:rnd()*6,col:cfg.shrub[rnd()*2|0]});
  }
  for(let r=-6;r<ROWS+6;r++)for(let c=-6;c<COLS+6;c++)if(cfg.grass&&(r<0||c<0||r>=ROWS||c>=COLS))for(let i=0;i<Math.round(3*Q.grass);i++)grass.push({p:[c+rnd(),0,r+rnd()],s:[.8,.25+rnd()*.15,.8],r:rnd()*6,col:cfg.grass[rnd()*cfg.grass.length|0]});
  waterMat=new THREE.MeshStandardMaterial({color:th==='city'?'#58c0e8':'#1d5c8a',map:waterTex,transparent:true,opacity:.84,roughness:.1,metalness:.25,emissive:th==='city'?'#2a8ab8':'#06223a',emissiveIntensity:th==='city'?.6:.5});
  inst(new THREE.PlaneGeometry(1,1),waterMat,wl,false);
  inst(box(1,1,1),mat('#ffffff'),plank);
  const G=softGeos(),gm=windMat({vertexColors:true,side:THREE.DoubleSide,roughness:.9},.12,'grass');
  inst(G.grass,gm,grass,false);
  inst(sph(1,8,6),mat('#ffffff',{roughness:.6}),flow,false);
  inst(G.grass,gm,reed,false);
  inst(new THREE.ConeGeometry(1,1,6),mat('#ffffff'),stal);
  if(peb.length)inst(G.rock,mat('#ffffff',{vertexColors:true,roughness:.9}),peb,false);
  if(stem.length){inst(cyl(1,1.2,1,8),mat('#ffffff'),stem,false);inst(new THREE.SphereGeometry(1,14,8,0,Math.PI*2,0,Math.PI/2),mat('#ffffff',{roughness:.6}),cap,false)}
}
