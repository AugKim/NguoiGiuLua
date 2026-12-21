'use strict';
/* Máy quay góc nhìn thứ ba (third-person)
   - Đặt sau lưng nhân vật, nhìn qua vai.
   - Kéo chuột / vuốt màn hình để xoay quanh nhân vật; phím ← → cũng xoay.
   - Cuộn chuột hoặc nút ＋/－ để kéo máy quay lại gần hay đẩy ra xa.
   - Cây, đá, tường nào chắn giữa máy quay và nhân vật thì tạm ẩn đi (giống các game nhập vai). */
const CAM={height:1.1,look:.15,minPitch:.06,maxPitch:1.2,minDist:2,maxDist:9,turnKey:.035,dragYaw:.008,dragPitch:.006};
let camYaw=0,camPitch=.3,camDist=4.8,camCur=4.8,camDrag=null;

function camZoom(f){camDist=Math.max(CAM.minDist,Math.min(CAM.maxDist,camDist*f))}
function camFaceCenter(){const hx=player.x/TILE,hz=player.y/TILE;camYaw=Math.atan2(hx-COLS/2,hz-ROWS/2)}
function updateCamera(hx,hz){
  if(keys.ArrowLeft)camYaw+=CAM.turnKey;if(keys.ArrowRight)camYaw-=CAM.turnKey;
  camT.lerp(_v.set(hx,CAM.height,hz),.18);camCur+=(camDist-camCur)*.12;
  const cp=Math.cos(camPitch),dx=Math.sin(camYaw)*cp,dy=Math.sin(camPitch),dz=Math.cos(camYaw)*cp;
  camera.position.set(camT.x+dx*camCur,Math.max(.35,camT.y+dy*camCur),camT.z+dz*camCur);
  if(flash>0){camera.position.x+=(Math.random()-.5)*flash*.004;camera.position.y+=(Math.random()-.5)*flash*.004}
  camera.lookAt(camT.x,camT.y+CAM.look,camT.z);
  updateOcclusion();
}
/* Tạm ẩn cây, đá, tường đứng sát máy quay hoặc chắn giữa máy quay và nhân vật */
const _hideM=new Float32Array(16);
function updateOcclusion(){
  const cx=camera.position.x,cz=camera.position.z,tx=camT.x,tz=camT.z,sx=tx-cx,sz=tz-cz,L2=sx*sx+sz*sz||1;
  for(const o of OCC){let ch=false;const arr=o.im.instanceMatrix.array;
    for(let i=0;i<o.list.length;i++){const it=o.list[i],px=it.b?it.b[0]:it.p[0],pz=it.b?it.b[1]:it.p[2];
      let t=((px-cx)*sx+(pz-cz)*sz)/L2;t=Math.max(0,Math.min(1,t));
      const d=Math.hypot(cx+sx*t-px,cz+sz*t-pz);
      const hide=(t<.86&&d<1)||Math.hypot(px-cx,pz-cz)<3;
      if(hide!==!!o.hid[i]){o.hid[i]=hide?1:0;ch=true;if(hide)arr.set(_hideM,i*16);else arr.set(o.orig.subarray(i*16,i*16+16),i*16)}}
    if(ch)o.im.instanceMatrix.needsUpdate=true}
}

/* kéo chuột / vuốt để xoay */
glc.addEventListener('pointerdown',e=>{if(overlay.classList.contains('show'))return;camDrag={x:e.clientX,y:e.clientY,id:e.pointerId};try{glc.setPointerCapture(e.pointerId)}catch(err){}glc.classList.add('drag')});
glc.addEventListener('pointermove',e=>{if(!camDrag||e.pointerId!==camDrag.id)return;const dx=e.clientX-camDrag.x,dy=e.clientY-camDrag.y;camDrag.x=e.clientX;camDrag.y=e.clientY;
  camYaw-=dx*CAM.dragYaw;camPitch=Math.max(CAM.minPitch,Math.min(CAM.maxPitch,camPitch+dy*CAM.dragPitch))});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>glc.addEventListener(ev,()=>{camDrag=null;glc.classList.remove('drag')}));
glc.addEventListener('contextmenu',e=>e.preventDefault());
