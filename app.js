(function(){
const S=window.SETS, grid=document.getElementById('grid');
const pad=n=>String(n).padStart(2,'0');
document.getElementById('nSets').textContent=S.length;
document.getElementById('nPages').textContent=S.reduce((a,s)=>a+s.pages.length,0);
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
grid.innerHTML=S.map((s,i)=>`<button class="set" data-i="${i}" aria-label="Open set ${pad(s.id)}: ${esc(s.title)}">
<div class="thumb"><img src="${s.pages[s.cover].thumb}" alt="Card designs from set ${pad(s.id)}, ${esc(s.title)}" loading="lazy" width="${s.pages[s.cover].w}" height="${s.pages[s.cover].h}">
<span class="count"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>${s.pages.length} ${s.pages.length>1?'pages':'page'}</span></div>
<div class="set-body"><span class="set-num">Set ${pad(s.id)}</span><h3>${esc(s.title)}</h3>
<div class="tags">${s.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}${s.miro?'<span class="tag miro">Made on Miro</span>':''}</div>
<p>${esc(s.desc)}</p><span class="view">View set<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div></button>`).join('');
const lb=document.getElementById('lb'),img=document.getElementById('lbImg'),strip=document.getElementById('lbStrip');
let cur=null,k=0,last=null;
function show(){const p=cur.pages[k];img.src=p.full;img.alt=`Set ${pad(cur.id)}, ${cur.title}, page ${k+1} of ${cur.pages.length}`;
document.getElementById('lbCount').textContent=`${k+1} / ${cur.pages.length}`;
document.getElementById('lbPrev').disabled=k===0;document.getElementById('lbNext').disabled=k===cur.pages.length-1;
[...strip.children].forEach((b,j)=>b.classList.toggle('on',j===k));strip.children[k]&&strip.children[k].scrollIntoView({block:'nearest',inline:'center'});
if(cur.pages[k+1]){const n=new Image();n.src=cur.pages[k+1].full}}
function open(i,btn){cur=S[i];k=cur.cover||0;last=btn;document.getElementById('lbSet').textContent='Set '+pad(cur.id);document.getElementById('lbTitle').textContent=cur.title;
strip.innerHTML=cur.pages.map((p,j)=>`<button aria-label="Page ${j+1}"><img src="${p.thumb}" alt="" loading="lazy"></button>`).join('');
[...strip.children].forEach((b,j)=>b.onclick=()=>{k=j;show()});lb.hidden=false;document.body.style.overflow='hidden';show();document.getElementById('lbClose').focus()}
function close(){lb.hidden=true;document.body.style.overflow='';img.src='';last&&last.focus()}
grid.addEventListener('click',e=>{const b=e.target.closest('.set');if(b)open(+b.dataset.i,b)});
document.getElementById('lbClose').onclick=close;
document.getElementById('lbPrev').onclick=()=>{if(k>0){k--;show()}};
document.getElementById('lbNext').onclick=()=>{if(k<cur.pages.length-1){k++;show()}};
document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'&&k>0){k--;show()}if(e.key==='ArrowRight'&&k<cur.pages.length-1){k++;show()}});
let x0=null;img.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
img.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(dx>50&&k>0){k--;show()}else if(dx<-50&&k<cur.pages.length-1){k++;show()}x0=null});
const nav=document.getElementById('nav');addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>20),{passive:true});
})();
