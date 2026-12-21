'use strict';
/* ================= MODAL, GIAO DIỆN ================= */
function openModal(html){overlay.innerHTML=`<div class="modal" tabindex="-1" role="dialog" aria-modal="true">${html}</div>`;overlay.className='overlay show';keys={};
  overlay.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeModal);setTimeout(()=>overlay.querySelector('.modal')?.focus({preventScroll:true}),20)}
function closeModal(){overlay.className='overlay';overlay.innerHTML='';updateUI()}
function paused(){return overlay.classList.contains('show')}
function toast(t){toastEl.textContent=t;toastEl.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>toastEl.style.opacity=0,2600)}
function tone(f=600,d=.15){if(!sound)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch(e){}}

function updateUI(){
  const c=C(),st=ST(),$=id=>document.getElementById(id);
  $('lightBar').style.width=S.light+'%';$('lightText').textContent=Math.round(S.light)+' / 100';$('statText').textContent=S.stats.right+' / '+S.stats.wrong;
  $('flames').innerHTML=S.flames.map((f,i)=>`<span class="${f?'on':''}" title="${CHAPTERS[i].name}">🔥</span>`).join('');
  const all=Object.keys(c.puzzles),done=all.filter(k=>st.solved[k]).length,near=openStations().slice(0,4);
  const cnt=t=>{const ks=all.filter(k=>c.puzzles[k].type===t);return`${TYPE[t][0]} ${ks.filter(k=>st.solved[k]).length}/${ks.length}`};
  const obj=[[st.talked,`💬 Gặp ${c.npc.name} (gợi ý)`],[done===all.length,`✦ Nhiệm vụ: <b>${done} / ${all.length}</b> <span class="cnt">${['quiz','item','explore','order'].map(cnt).join(' · ')}</span>`],
    ...near.map(([k,p])=>[false,`<span class="sub">${TYPE[p.type][0]} ${p.title}</span>`]),[S.frags[S.chapter],'📜 Mảnh cuộn sách'],[S.flames[S.chapter],'🔥 Thắp ngọn lửa ở bàn thờ']];
  $('objectives').innerHTML=`<li class="bar"><span style="width:${done/all.length*100}%"></span></li>`+obj.map(([d,t])=>`<li class="${d?'done':''}">${d?'✓':'○'} ${t}</li>`).join('')+(near.length?'':'');
  const info={};for(const ch of CHAPTERS)for(const it of Object.values(ch.items))info[it.id]=it;
  const inv=Object.entries(S.inv).filter(([,n])=>n>0);
  $('inv').innerHTML=inv.length?inv.map(([id,n])=>`<span title="${info[id]?.name||id}">${info[id]?.icon||'❔'} ${info[id]?.name||id}${n>1?' × '+n:''}</span>`).join(''):'<span class="none">Chưa có vật phẩm</span>';
  $('frags').innerHTML=S.frags.map((f,i)=>f?`<span class="frag">${VERSE[i]}</span>`:'<span class="none">…</span>').join('');
  $('chapters').innerHTML=CHAPTERS.map((ch,i)=>`<button data-ch="${i}" class="${i===S.chapter?'cur':''} ${S.flames[i]?'done':''}" ${unlocked(i)?'':'disabled'}><b>${S.flames[i]?'✓':unlocked(i)?i+1:'🔒'}</b>${ch.name}</button>`).join('');
  document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;if(unlocked(i)&&!paused()&&S.started&&i!==S.chapter){loadChapter(i);toast('Chương '+(i+1)+': '+CHAPTERS[i].name)}});
  const act=st.active&&!st.solved[st.active]?c.puzzles[st.active]:null;
  const ml=missingList();tipEl.textContent=act?`🧭 Đang tìm: ${act.q}`:S.flames[S.chapter]?'✨ Cổng đã mở — hãy đi đến cổng.':ml.length?`Còn ${ml.length} việc · gần nhất: ${ml.slice(0,2).join(' · ')}${ml.length>2?' …':''}`:'Đã xong mọi nhiệm vụ — hãy đến bàn thờ thắp lửa 🔥';
}

function titleScreen(){
  const has=S.started;
  openModal(`<div class="eyebrow">Một hành trình trong Lời Chúa</div><h2>Người Giữ Ánh Sáng</h2><p>Bóng tối phủ trên bảy vùng đất. Hãy cầm ngọn đèn, đi từ Vườn Khởi Nguyên đến Thành Ánh Sáng, hoàn thành <b>20 nhiệm vụ Kinh Thánh</b> ở mỗi vùng đất để thu thập <b>bảy ngọn lửa chân lý</b> và mở <b>Cổng Ánh Sáng</b>.</p>
  <p><b>Điều khiển:</b> <b>W/S</b> tiến lùi, <b>A/D</b> bước ngang · <b>kéo chuột</b> hoặc phím <b>← →</b> để xoay máy quay quanh nhân vật · cuộn chuột để kéo gần, đẩy xa · <b>E</b>, Enter hoặc Space để tương tác. Trên điện thoại: vuốt trên khung game để xoay, dùng các nút bên dưới để đi. Máy chạy chậm thì chọn <b>🎨 Đồ họa: Nhẹ</b> ở góc trên.</p>
  <p><b>Bốn dạng câu đố:</b> ❓ kiến thức · 🎒 tìm đồ vật · 🧩 suy luận · 🧭 khám phá. Trả lời sai chỉ làm đèn yếu đi — không bao giờ mất game. Nhặt ✨ để đèn sáng lại.</p>
  <div class="row"><button class="primary" id="go">${has?'Tiếp tục hành trình':'Bắt đầu hành trình'}</button>${has?'<button id="rs">Chơi lại từ đầu</button>':''}</div>`);
  overlay.classList.add('title');overlay.querySelector('#go').onclick=()=>{closeModal();S.started=true;loadChapter(S.chapter)};
  if(has)overlay.querySelector('#rs').onclick=confirmReset;
}
function confirmReset(){
  openModal(`<div class="eyebrow">Xóa tiến trình</div><h2>Chơi lại từ đầu?</h2><p>Mọi ngọn lửa, vật phẩm và mảnh cuộn sách sẽ bị xóa.</p><div class="row"><button class="primary" id="yes">Xóa và chơi lại</button><button data-close>Không</button></div>`);
  overlay.querySelector('#yes').onclick=()=>{S=fresh();S.started=true;save();closeModal();loadChapter(0)};
}
