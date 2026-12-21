'use strict';
/* ================= TƯƠNG TÁC ================= */
function interact(){
  if(paused()||!focus)return;const f=focus,c=C(),st=ST();
  if(f.kind==='npc')talk();
  else if(f.kind==='station'){const p=c.puzzles[f.key];if(st.solved[f.key])return showSolved(p);({quiz:openQuiz,item:openItem,order:openOrderPuzzle,explore:openExplore})[p.type](f.key,p)}
  else if(f.kind==='marker')chooseMarker(f);
  else if(f.kind==='altar')altar();
  else if(f.kind==='gate')gate();
}
function talk(){
  const c=C(),st=ST(),n=c.npc;
  if(!st.talked){let i=0;const step=()=>{openModal(`<div class="say"><div class="face">${n.face}</div><div><div class="who">${n.name}</div><p>${n.lines[i]}</p></div></div><div class="row"><button class="primary" id="nx">${i<n.lines.length-1?'Tiếp ▸':'Con hiểu rồi'}</button></div>`);
    overlay.querySelector('#nx').onclick=()=>{i++;if(i<n.lines.length)step();else{st.talked=true;save();updateUI();closeModal()}}};step();return}
  const open=openStations(),few=open.slice(0,5);
  let tips=few.map(([k,p])=>`<li><b>${TYPE[p.type][0]} ${p.title}:</b> ${p.hint}</li>`).join('');
  if(open.length>few.length)tips+=`<li class="more">… và ${open.length-few.length} nhiệm vụ khác. Ta chỉ nói về những dấu ✦ gần con nhất — hãy đi tiếp rồi quay lại hỏi ta.</li>`;
  if(!S.frags[S.chapter])tips+=`<li><b>Mảnh cuộn sách:</b> ${c.scrollHint}</li>`;
  const body=tips?`<p>Con cần gợi ý à? Đây là điều ta biết:</p><ul>${tips}</ul>`:(S.flames[S.chapter]?'<p>Ngọn lửa đã cháy sáng. Cổng đã mở — hãy tiếp tục hành trình!</p>':'<p>Con đã làm xong mọi việc. Hãy đến bàn thờ 🔥 để thắp ngọn lửa chân lý.</p>');
  openModal(`<div class="say"><div class="face">${n.face}</div><div><div class="who">${n.name}</div>${body}</div></div><div class="row"><button class="primary" data-close>Cảm ơn</button></div>`);
}
function head(p){const t=TYPE[p.type];return`<div class="eyebrow">${t[0]} ${t[1]} · ${C().book}</div><h2>${p.title}</h2><p>${p.q}</p>`}
const hintBtn=()=>`<button id="hint">💡 Xin gợi ý từ ${C().npc.name}</button>`;
function wireHint(p){const b=overlay.querySelector('#hint');if(b)b.onclick=()=>{fb(`💡 <b>${C().npc.name}:</b> ${p.hint}`);b.disabled=true}}
function fb(html){const e=overlay.querySelector('.fb');if(e)e.innerHTML=html}
function right(key,p,extra=''){
  const st=ST();st.solved[key]=true;st.active=null;S.light=Math.min(100,S.light+10);S.stats.right++;save();updateUI();tone(760,.2);setTimeout(()=>tone(1020,.25),140);
  openModal(`<div class="eyebrow">Chính xác! ✨ Ngọn đèn sáng hơn</div><h2>${p.title}</h2>${extra}<p>${p.explain}</p><span class="ref">📖 ${p.ref}</span><div class="row"><button class="primary" data-close>Tiếp tục hành trình</button></div>`);
}
function wrong(msg){S.light=Math.max(15,S.light-12);S.stats.wrong++;flash=14;save();updateUI();tone(170,.25);fb(`<b class="r">Chưa đúng.</b> ${msg||''} Ngọn đèn yếu đi một chút — nhưng hành trình vẫn tiếp tục. Hãy thử lại!`)}
function showSolved(p){openModal(`<div class="eyebrow">✧ Đã giải</div><h2>${p.title}</h2><p>${p.explain}</p><span class="ref">📖 ${p.ref}</span><div class="row"><button class="primary" data-close>Đóng</button></div>`)}

function openQuiz(key,p){
  openModal(`${head(p)}<div class="opts">${p.options.map((o,i)=>`<button data-i="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join('')}</div><div class="fb"></div><div class="row">${hintBtn()}<button data-close>Để sau</button></div>`);
  wireHint(p);
  overlay.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===p.correct)right(key,p,`<p>Đáp án: <b>${p.options[i]}</b></p>`);else{b.classList.add('bad');b.disabled=true;wrong()}});
}
function openItem(key,p){
  const c=C(),owned=Object.entries(S.inv).filter(([,n])=>n>0);const sel=new Set();
  const info=id=>{for(const ch of CHAPTERS)for(const it of Object.values(ch.items))if(it.id===id)return it;return{name:id,icon:'❔'}};
  openModal(`${head(p)}<p class="eyebrow">Chọn vật phẩm trong túi đồ (có thể chọn nhiều)</p><div class="opts">${owned.length?owned.map(([id,n])=>{const it=info(id);return`<button data-id="${id}">${it.icon} ${it.name}${n>1?' × '+n:''}</button>`}).join(''):'<p class="fb">Túi đồ còn trống. Hãy khám phá bản đồ để tìm vật phẩm.</p>'}</div><div class="fb"></div><div class="row"><button class="primary" id="give">Dâng / đặt vật phẩm</button>${hintBtn()}<button data-close>Để sau</button></div>`);
  wireHint(p);
  overlay.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const id=b.dataset.id;sel.has(id)?sel.delete(id):sel.add(id);b.classList.toggle('sel')});
  overlay.querySelector('#give').onclick=()=>{
    if(!sel.size)return fb('Hãy chọn ít nhất một vật phẩm.');
    const bad=[...sel].find(id=>!(id in p.need));
    if(bad){const it=info(bad);return wrong(it.note?`${it.icon} ${it.note}`:`${it.icon} ${it.name} không phải câu trả lời.`)}
    const missing=Object.entries(p.need).filter(([id,n])=>!sel.has(id)||(S.inv[id]||0)<n);
    if(missing.length){const [id,n]=missing[0],it=info(id);return fb(sel.has(id)?`Con mới có ${S.inv[id]||0}/${n} ${it.name}. Hãy tìm thêm trên bản đồ rồi quay lại.`:'Vẫn còn thiếu… Có lẽ cần thêm một vật phẩm nữa.')}
    for(const [id,n] of Object.entries(p.need))S.inv[id]-=n;
    right(key,p,`<p>Con đã dâng: ${Object.keys(p.need).map(id=>info(id).icon+' '+info(id).name).join(', ')}</p>`);
  };
}
function orderUI({eyebrow,title,q,items,hint,onRight,onWrong}){
  const idx=items.map((_,i)=>i);let pool;do{pool=idx.slice().sort(()=>Math.random()-.5)}while(pool.every((v,i)=>v===i));let seq=[];
  const render=()=>{
    overlay.querySelector('#pool').innerHTML=pool.filter(i=>!seq.includes(i)).map(i=>`<button data-p="${i}">${items[i]}</button>`).join('')||'<span class="fb">Đã chọn hết — bấm “Kiểm tra”.</span>';
    overlay.querySelector('#seq').innerHTML=seq.length?seq.map((i,n)=>`<button data-s="${i}">${n+1}. ${items[i]} ✕</button>`).join(''):'<span class="empty">Bấm lần lượt các mục bên dưới để xếp thứ tự…</span>';
    overlay.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{seq.push(+b.dataset.p);render()});
    overlay.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{seq=seq.filter(v=>v!==+b.dataset.s);render()});
  };
  openModal(`<div class="eyebrow">${eyebrow}</div><h2>${title}</h2><p>${q}</p><div class="seq" id="seq"></div><div class="opts" id="pool"></div><div class="fb"></div><div class="row"><button class="primary" id="chk">Kiểm tra</button><button id="clr">Xếp lại</button>${hint?hintBtn():''}<button data-close>Để sau</button></div>`);
  render();if(hint)wireHint({hint});
  overlay.querySelector('#clr').onclick=()=>{seq=[];render();fb('')};
  overlay.querySelector('#chk').onclick=()=>{if(seq.length<items.length)return fb('Hãy xếp đủ tất cả các mục.');
    if(seq.every((v,i)=>v===i))return onRight();const ok=seq.filter((v,i)=>v===i).length;onWrong(`Có ${ok}/${items.length} vị trí đúng.`)};
}
function openOrderPuzzle(key,p){const t=TYPE.order;orderUI({eyebrow:`${t[0]} ${t[1]} · ${C().book}`,title:p.title,q:p.q,items:p.items,hint:p.hint,onRight:()=>right(key,p,`<p>${p.items.map((s,i)=>`${i+1}. ${s}`).join('<br>')}</p>`),onWrong:wrong})}
function openExplore(key,p){
  const st=ST();
  openModal(`${head(p)}<p>Các địa điểm cần tìm: ${Object.values(p.targets).map(t=>`<b>${t[1]} ${t[0]}</b>`).join(' · ')}</p><div class="fb"></div><div class="row"><button class="primary" id="go">🧭 Con sẽ đi tìm</button>${hintBtn()}</div>`);
  wireHint(p);overlay.querySelector('#go').onclick=()=>{st.active=key;save();updateUI();closeModal();toast('Hãy đến đúng địa điểm và nhấn E.')};
}
function chooseMarker(f){
  const c=C(),st=ST(),p=c.puzzles[f.pk],t=p.targets[f.ch];
  if(st.solved[f.pk])return toast(`${t[1]} ${t[0]}`);
  if(st.active!==f.pk)return toast(`${t[1]} ${t[0]} — hãy đọc câu đố ✦ “${p.title}” trước.`);
  if(f.ch===p.correct){right(f.pk,p,`<p>Con đã tìm thấy: <b>${t[1]} ${t[0]}</b></p>`)}
  else{st.tried[f.pk+f.ch]=true;S.light=Math.max(15,S.light-12);S.stats.wrong++;flash=14;save();updateUI();tone(170,.25);toast(`Chưa phải ${t[0]}. Ngọn đèn yếu đi một chút — hãy tìm nơi khác!`)}
}
/* các nhiệm vụ chưa xong, xếp theo khoảng cách từ người chơi đến trạm ✦ */
function openStations(){const c=C(),st=ST(),pos={};for(const e of ents)if(e.kind==='station')pos[e.key]=Math.hypot(e.x-player.x,e.y-player.y);
  return Object.entries(c.puzzles).filter(([k])=>!st.solved[k]).sort((a,b)=>(pos[a[0]]??1e9)-(pos[b[0]]??1e9))}
function missingList(){const m=openStations().map(([,p])=>`${TYPE[p.type][0]} ${p.title}`);if(!S.frags[S.chapter])m.push('📜 Tìm mảnh cuộn sách');return m}
function altar(){
  const c=C();if(S.flames[S.chapter])return toast('🔥 Ngọn lửa chân lý đang cháy sáng nơi đây.');
  const m=missingList();
  if(m.length)return openModal(`<div class="eyebrow">Bàn thờ ngọn lửa</div><h2>Chưa thể thắp lửa</h2><p>Con cần hoàn thành thêm <b>${m.length}</b> việc nữa:</p><ul>${m.slice(0,8).map(x=>`<li>${x}</li>`).join('')}${m.length>8?`<li>… và ${m.length-8} việc khác (xem bản đồ nhỏ: các dấu vàng nhấp nháy)</li>`:''}</ul><div class="row"><button class="primary" data-close>Con đi tiếp</button></div>`);
  S.flames[S.chapter]=true;S.light=Math.min(100,S.light+15);save();updateUI();[520,660,780,1040].forEach((f,i)=>setTimeout(()=>tone(f,.25),i*130));
  openModal(`<div class="eyebrow">🔥 Ngọn lửa chân lý ${flamesCount()} / 7</div><h2>${c.name} bừng sáng!</h2><p>Con đã giải hết các câu đố của ${c.book}. Bóng tối lùi xa, cổng phía trước đã mở.</p><p class="verse">“… ${VERSE[S.chapter]} …”</p><div class="row"><button class="primary" data-close>Đến cổng ✨</button></div>`);
}
function gate(){
  if(!S.flames[S.chapter])return toast('🔒 Cổng còn khóa. Hãy thắp ngọn lửa chân lý ở bàn thờ trước.');
  if(S.chapter<6){startWarp();return}
  if(flamesCount()<7)return toast('Cổng Ánh Sáng cần đủ bảy ngọn lửa chân lý.');
  startWarp();
}
/* thử thách cuối sau khi bước qua Cổng Ánh Sáng */
function gateFinal(){
  orderUI({eyebrow:'Thử thách cuối · Cổng Ánh Sáng',title:'Ghép lại Lời Chúa',q:'Bảy mảnh cuộn sách con thu thập là một câu Lời Chúa. Hãy ghép chúng theo đúng thứ tự.',items:VERSE,hint:'Câu này ở phần mở đầu Tin Mừng theo thánh Gioan, nói về Ngôi Lời là ánh sáng.',
    onRight:()=>{S.finished=true;S.light=100;save();updateUI();[520,660,780,1040,1320].forEach((f,i)=>setTimeout(()=>tone(f,.3),i*150));ending()},onWrong:m=>{tone(170,.25);fb(`<b class="r">Chưa đúng thứ tự.</b> ${m} Hãy đọc lại câu cho trôi chảy.`)}});
}
function ending(){
  openModal(`<div class="eyebrow">Hành trình hoàn tất</div><h2>✨ Ánh Sáng đã bừng lên</h2><p>Con đã đi qua bảy vùng đất, từ Vườn Khởi Nguyên đến Thành Ánh Sáng, và giữ cho ngọn đèn không tắt.</p><p class="verse">“${VERSE.join(' ')}”</p><span class="ref">📖 ${VERSE_REF}</span><p>Trả lời đúng: <b>${S.stats.right}</b> · Lần thử lại: <b>${S.stats.wrong}</b></p><div class="row"><button class="primary" data-close>Dạo chơi tiếp</button><button id="again">Chơi lại từ đầu</button></div>`);
  overlay.querySelector('#again').onclick=confirmReset;
}
function chapterIntro(){
  const c=C(),st=ST();st.seen=true;save();
  openModal(`<div class="eyebrow">Chương ${S.chapter+1} · ${c.book}</div><h2>${c.name}</h2><p>${c.intro}</p><p><b>Nhiệm vụ:</b> giải ${Object.keys(c.puzzles).length} câu đố ✦, tìm mảnh cuộn sách 📜, rồi thắp ngọn lửa 🔥 ở bàn thờ để mở cổng.</p><div class="row"><button class="primary" data-close>Lên đường</button></div>`);
}
