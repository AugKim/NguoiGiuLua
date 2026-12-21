'use strict';
/* Ba mức đồ họa: Nhẹ – Trung bình – Rất đẹp. Lựa chọn được lưu trên trình duyệt.
   pr: độ nét (tỉ lệ điểm ảnh) · moonShadow / lanternShadow: độ mịn bóng đổ của trăng / đèn lồng (0 = tắt)
   leaf: độ tròn của tán lá · ring: số ô cảnh vật quanh bản đồ · ringNear / ringFar: mật độ cây gần / xa
   liteFrom: từ khoảng cách này cây ở xa được vẽ giản lược · grass / flow / fx: lượng cỏ, hoa, đom đóm–bụi–mưa
   rock: độ tròn của đá · groundRes: độ nét mặt đất (điểm ảnh mỗi ô) · wind: cây cỏ đung đưa theo gió
   under: bụi rậm, dương xỉ dưới gốc cây · pebble: sỏi, nấm trên mặt đất · extraShadow: lửa bàn thờ và cổng sáng cũng đổ bóng */
const QUALITY={
  low:   {name:'Nhẹ',       pr:1,moonShadow:1024,lanternShadow:0,   leaf:[8,6],  rock:[10,7], ring:6, ringNear:.6,  ringFar:.15,liteFrom:2,grass:.35,flow:.5, fx:.5, groundRes:32,wind:0,under:0,pebble:0,extraShadow:0},
  medium:{name:'Trung bình',pr:2,moonShadow:2048,lanternShadow:512, leaf:[12,8], rock:[14,10],ring:10,ringNear:1,   ringFar:1,  liteFrom:3,grass:1,  flow:1,  fx:1,  groundRes:32,wind:0,under:0,pebble:0,extraShadow:0},
  high:  {name:'Rất đẹp',   pr:2,moonShadow:4096,lanternShadow:2048,leaf:[16,12],rock:[18,12],ring:15,ringNear:1.2, ringFar:1.7,liteFrom:9,grass:2.8,flow:3,  fx:2.2,groundRes:64,wind:1,under:1,pebble:1,extraShadow:1}
};
const Q_KEY='nguoiGiuAnhSang.quality';
let QK='medium';try{const q=localStorage.getItem(Q_KEY);if(QUALITY[q])QK=q}catch(e){}
let Q=QUALITY[QK];
function applyLanternShadow(){if(!heroO)return;const L=heroO.light;L.castShadow=Q.lanternShadow>0;if(L.shadow.map){L.shadow.map.dispose();L.shadow.map=null}if(Q.lanternShadow)L.shadow.mapSize.set(Q.lanternShadow,Q.lanternShadow)}
function setQuality(k){
  if(!QUALITY[k]||k===QK)return;QK=k;Q=QUALITY[k];try{localStorage.setItem(Q_KEY,k)}catch(e){}
  const sel=document.getElementById('gfx');if(sel)sel.value=k;
  if(!renderer)return;
  renderer.setPixelRatio(Math.min(Q.pr,window.devicePixelRatio||1));
  GEO=null;applyLanternShadow();paintBg(true);toast('🎨 Đồ họa: '+Q.name);
}
