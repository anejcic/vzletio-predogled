/* Prekinjen prehod med stranmi ni napaka */
addEventListener('pagereveal',e=>{e.viewTransition?.ready.catch(()=>{});e.viewTransition?.finished.catch(()=>{})});addEventListener('pageswap',e=>{e.viewTransition?.ready.catch(()=>{});e.viewTransition?.finished.catch(()=>{})});
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)],eur=n=>n.toLocaleString('de-DE',{useGrouping:'always'})+' €';
/* Kosarica ostane shranjena med stranmi */
let K=[];try{K=JSON.parse(localStorage.lesena||'[]').filter(v=>IZD[v.i])}catch{}
const ko=$('.ko'),tost=$('.tost');let tc;
const shrani=()=>{try{localStorage.lesena=JSON.stringify(K)}catch{}risi()};
function risi(){
  const n=K.reduce((a,v)=>a+v.n,0),s=K.reduce((a,v)=>a+v.n*v.c,0);$('[data-st]').textContent=n;
  $$('[data-kos]').forEach(k=>k.innerHTML=K.length?K.map((v,j)=>`<div class="vr"><img src="../../../demo/lesena/slike/${v.i}.webp" alt="" width="900" height="1125"><div><b>${IZD[v.i].ime}</b><small>${v.o}</small><div class="kol"><button type="button" data-m="${j}" aria-label="Eins weniger: ${IZD[v.i].ime}">−</button><span>${v.n}</span><button type="button" data-p="${j}" aria-label="Eins mehr: ${IZD[v.i].ime}">+</button></div></div><span>${eur(v.c*v.n)}</span></div>`).join(''):'<p class="pr">Der Warenkorb ist leer. Fangen Sie mit dem Hocker an, er ist am kleinsten.</p>');
  $$('[data-skup]').forEach(k=>k.innerHTML=K.length?`<p><span>Gesamt inkl. MwSt.</span><span>${eur(s)}</span></p>${k.dataset.skup?'':'<a class="g" href="blagajna.html">Zur Kasse</a>'}`:'<a class="g" href="izdelki.html">Möbel ansehen</a>');
}
const dodaj=(i,o,c)=>{const v=K.find(v=>v.i===i&&v.o===o);v?v.n++:K.push({i,o,c,n:1});shrani()};
const obvesti=(t,f)=>{tost.innerHTML=`<span>${t}</span><button type="button">Rückgängig</button>`;$('button',tost).onclick=()=>{f();tost.classList.remove('on')};(ko.open?ko:document.body).append(tost);tost.offsetWidth;tost.classList.add('on');clearTimeout(tc);tc=setTimeout(()=>tost.classList.remove('on'),5000)};
document.addEventListener('click',e=>{
  const t=e.target,p=t.closest('[data-p]'),m=t.closest('[data-m]'),d=t.closest('[data-dodaj]');
  if(p){const j=p.dataset.p,k=p.closest('[data-kos]');K[j].n++;shrani();$(`[data-p="${j}"]`,k).focus()}
  if(m){const j=+m.dataset.m,v=K[j],k=m.closest('[data-kos]');if(--v.n<1){K.splice(j,1);shrani();obvesti(IZD[v.i].ime+' wurde entfernt.',()=>{v.n=1;K.splice(j,0,v);shrani()});($('button,a',k)||$('.ko-g button')).focus()}else{shrani();$(`[data-m="${j}"]`,k).focus()}}
  if(d){dodaj(d.dataset.dodaj,d.dataset.izb,+d.dataset.cena);ko.showModal()}
  if(t===ko||t.closest('[data-zapri]'))ko.close();
});
$('.kb').onclick=()=>ko.showModal();risi();addEventListener('pageshow',e=>{if(e.persisted){try{K=JSON.parse(localStorage.lesena||'[]')}catch{}risi()}});
/* Seznam na prvi strani: slika se zamenja ob prehodu */
const ss=$$('.se-s img');$$('.se-l a').forEach(a=>{const f=()=>{const i=ss[a.dataset.s];if(i.classList.contains('on'))return;ss.forEach(x=>x.classList.remove('prej'));const p=$('.se-s .on');p.classList.replace('on','prej');i.classList.add('on')};a.addEventListener('pointerenter',f);a.addEventListener('focus',f)});
/* Filter */
$$('.fi button').forEach(b=>b.onclick=()=>{$$('.fi button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=()=>$$('.mr li').forEach(l=>l.hidden=b.dataset.k!=='Alle'&&l.dataset.kat!==b.dataset.k);document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(f).ready.catch(()=>{}):f()});
/* Izdelek */
const ce=$('.ce');if(ce){const c=()=>+ce.dataset.c+ +$('[name=izb]:checked').dataset.d;$$('[name=izb]').forEach(i=>i.onchange=()=>ce.textContent=eur(c()));
 const ku=$('[data-kupi]'),nap=$('span',ku);let kc;ku.onclick=()=>{dodaj(ku.dataset.kupi,$('[name=izb]:checked').value,c());clearTimeout(kc);const n=t=>{ku.classList.add('men');setTimeout(()=>{nap.textContent=t;ku.classList.remove('men')},120)};n('Hinzugefügt');setTimeout(()=>ko.open||ko.showModal(),260);kc=setTimeout(()=>n('In den Warenkorb'),2200)};
 const me=$('[data-mere]');me.onclick=()=>{const d=$('.iz-s').classList.toggle('mere');me.setAttribute('aria-pressed',d);me.textContent=d?'Maße ausblenden':'Maße zeigen'}}
const ur=$('[data-ure]');if(ur)ur.rows[(new Date().getDay()+6)%7].className='dan';
$$('[data-obr]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const s=$('[role=status]',f);if(f.dataset.obr==='nakup'&&!K.length)return s.textContent='Der Warenkorb ist leer, es gibt nichts zu bestellen.';s.textContent=`Danke, ${f.ime.value.trim()}. Dies ist eine Demoseite, wir haben nichts gesendet${f.dataset.obr==='nakup'?' und nichts berechnet':''}.`;if(f.dataset.obr==='nakup'){K=[];shrani()}});
