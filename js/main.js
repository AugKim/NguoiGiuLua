'use strict';
/* ================= ĐIỀU KHIỂN ================= */
const MOVE=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD'];
addEventListener('keydown',e=>{
  if(paused()){if(e.code==='Escape'&&overlay.querySelector('[data-close]'))closeModal();return}
  if(MOVE.includes(e.code)||e.code==='Space')e.preventDefault();
  keys[e.code]=true;
  if(!e.repeat&&['KeyE','Enter','Space','NumpadEnter'].includes(e.code))interact();
});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{keys={}});
document.querySelectorAll('[data-dir]').forEach(b=>{const k=b.dataset.dir;
  b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false))});
document.getElementById('actBtn').onclick=interact;
document.getElementById('soundBtn').onclick=e=>{sound=!sound;e.currentTarget.textContent=sound?'🔊 Âm thanh: bật':'🔈 Âm thanh: tắt';tone(600,.15)};
document.getElementById('menuBtn').onclick=titleScreen;
const gfxSel=document.getElementById('gfx');gfxSel.value=QK;gfxSel.onchange=()=>{setQuality(gfxSel.value);gfxSel.blur()};

let last=0;
/* nếu máy chạy chậm thì gợi ý chọn đồ họa nhẹ hơn (một lần) */
let fpsN=0,fpsT=0,fpsWarned=false;
function watchFps(t){if(fpsWarned||QK==='low'||!S.started||paused()){fpsN=0;fpsT=t;return}fpsN++;if(t-fpsT>5000){const fps=fpsN*1000/(t-fpsT);fpsN=0;fpsT=t;if(fps<24){fpsWarned=true;toast('Game đang chạy chậm — hãy thử chọn 🎨 Đồ họa: Nhẹ ở góc trên.')}}}
function loop(t){const dt=Math.min(2.5,(t-last)/16.67||1);last=t;update(dt);draw();watchFps(t);requestAnimationFrame(loop)}
loadChapter(S.chapter,false);titleScreen();requestAnimationFrame(loop);
