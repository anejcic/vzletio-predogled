/* Prekinjen prehod med stranmi ni napaka */
addEventListener('pagereveal',e=>{e.viewTransition?.ready.catch(()=>{});e.viewTransition?.finished.catch(()=>{})});addEventListener('pageswap',e=>{e.viewTransition?.ready.catch(()=>{});e.viewTransition?.finished.catch(()=>{})});
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)],mir=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dan=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()),plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),iso=d=>d?`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`:'',iz=s=>{if(!/^\d{4}-\d\d-\d\d$/.test(s||''))return null;const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},fm=d=>d.getDate()+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()],danes=dan(new Date());
let S={g:2,s:'obok'};try{S={...S,...JSON.parse(sessionStorage.zaliv||'{}')}}catch{}
const shrani=()=>{try{sessionStorage.zaliv=JSON.stringify(S)}catch{}};
/* Prva stran: izbran datum se prenese na rezervacijo */
const vo=$('[data-vo]');if(vo){const o=vo.elements.od,d=vo.elements.do;o.min=iso(danes);o.value=S.od&&iz(S.od)>=danes?S.od:iso(plus(danes,14));const p=()=>{const m=iso(plus(iz(o.value)||danes,1));d.min=m;if(!d.value||d.value<m)d.value=iso(plus(iz(o.value)||danes,3))};d.value=S.do||'';p();o.onchange=p;vo.elements.g.value=S.g;
 vo.onsubmit=e=>{e.preventDefault();S={...S,od:o.value,do:d.value,g:+vo.elements.g.value};shrani();location.href='rezervacija.html'}}
/* Miza */
const jl=$('.jl');if(jl){const J=[['from 7:30 to 11:00',[['Bread from the wood oven, butter, apricot jam','€6'],['Eggs with wild asparagus','€9'],['Figs, curd cheese and honey','€8'],['Coffee from a džezva','€2']]],['from 12:30 to 16:00',[['Grilled fish of the day, chard and potatoes','€24'],['Tomatoes, red onion, basil','€9'],['Black risotto','€17'],['Lemon sorbet','€5']]],['from 19:00 to 22:30',[['Mussels alla busara','€16'],['Octopus baked under a peka lid, for two','€46'],['Homemade fuži pasta with truffles','€21'],['Fig tart','€7']]]];
 const b=$$('.ur button');let t=1;const pok=(i,a)=>{const s=i>=t?1:-1;t=i;b.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));jl.innerHTML=J[i][1].map(([k,c])=>`<p><span>${k}</span><span>${c}</span></p>`).join('')+`<p class="ve">Served ${J[i][0]}.</p>`;if(a&&!mir)jl.animate([{transform:`translateX(${s*18}px)`,opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'})};b.forEach((x,i)=>x.onclick=()=>pok(i,true));const h=new Date().getHours();pok(h<11?0:h<17?1:2)}
/* Okolica */
if(window.POTI){const b=$$('[data-p]');b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));$$('.pt').forEach((y,j)=>y.classList.toggle('on',i===j));$$('.kr').forEach((y,j)=>y.classList.toggle('on',i===j));$('.ok-o').textContent=POTI[i]})}
/* Rezervacija */
const f=$('[data-re]');if(f){
  const C={obok:[148,'Arch room',3],salon:[236,'Corner suite',4]},q=new URLSearchParams(location.search).get('s');if(C[q])S.s=q;if(!C[S.s])S.s='obok';
  let a=iz(S.od),b=iz(S.do);if(!a||a<danes){a=b=null}if(b&&b<=a)b=null;let m=new Date((a||danes).getFullYear(),(a||danes).getMonth(),1);
  const noci=()=>a&&b?Math.round((b-a)/864e5):0,obl=n=>n===1?'night':n===2?'nights':n<5?'nights':'nights';
  const kol=smer=>{const l=m.getFullYear(),e=m.getMonth(),z=(new Date(l,e,1).getDay()+6)%7,k=new Date(l,e+1,0).getDate();let h=`<h2>${m.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h2><div class="kl-d">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<span>${x}</span>`).join('')}`;
    for(let i=1;i<=k;i++){const d=new Date(l,e,i),c=+d===+a||+d===+b?'k':a&&b&&d>a&&d<b?'v':'';h+=`<button type="button" class="${c}" data-d="${iso(d)}" aria-label="${fm(d)}"${c==='k'?' aria-pressed="true"':''}${d<danes?' disabled':''}${i===1?` style="grid-column:${z+1}"`:''}>${i}</button>`}
    const o=$('.kl-m');o.innerHTML=h+'</div>';$('[data-m="-1"]').disabled=m<=danes;if(smer&&!mir)o.animate([{transform:`translateX(${smer*24}px)`,opacity:0},{transform:'none',opacity:1}],{duration:200,easing:'cubic-bezier(.23,1,.32,1)'})};
  const pov=()=>{const n=noci(),c=C[S.s];S.g=Math.min(S.g,c[2]);S.od=iso(a);S.do=iso(b);shrani();$('.go output').textContent=S.g;$('[data-g="-1"]').disabled=S.g<2;$('[data-g="1"]').disabled=S.g>=c[2];$('.na').textContent=!a?'Choose your arrival day.':!b?`Arrive ${fm(a)}. Now choose when you leave.`:`${n} ${obl(n)}, from ${fm(a)} to ${fm(b)}.`;$('[data-op]').textContent=n?`${c[1]} for ${S.g}, from ${fm(a)} to ${fm(b)}. Breakfast is included.`:`${c[1]} for ${S.g}. The dates are still up to you.`;$('[data-sk]').textContent=n?'€'+(n*c[0]).toLocaleString('en-GB',{useGrouping:'always'}):''};
  $('.kl-m').addEventListener('click',e=>{const x=e.target.closest('[data-d]');if(!x)return;const d=iz(x.dataset.d);if(!a||b||d<=a){a=d;b=null}else b=d;kol();pov();$(`[data-d="${iso(d)}"]`).focus()});
  $$('[data-m]').forEach(x=>x.onclick=()=>{const s=+x.dataset.m;m=new Date(m.getFullYear(),m.getMonth()+s,1);kol(s)});
  $$('[data-g]').forEach(x=>x.onclick=()=>{S.g=Math.max(1,S.g+ +x.dataset.g);pov()});
  $$('[name=s]').forEach(x=>{x.checked=x.value===S.s;x.onchange=()=>{S.s=x.value;pov()}});kol();pov();
  f.onsubmit=e=>{e.preventDefault();const s=$('[role=status]',f);if(!noci()){s.textContent='Choose your arrival and departure first.';$('.kl').scrollIntoView({block:'center',behavior:mir?'auto':'smooth'});return}f.classList.remove('pos');f.offsetWidth;f.classList.add('pos');s.textContent=`Thank you, ${f.ime.value.trim()}. The stamp is real but the booking isn’t: this is a demo site and it sends nothing.`};
}
