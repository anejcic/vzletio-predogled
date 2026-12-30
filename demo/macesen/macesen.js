const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)], mir = matchMedia('(prefers-reduced-motion:reduce)').matches;
let knj; const tri = () => knj || (knj = import('./3d.js?v=1d7a3dbc'));

/* ---- uvodni posnetek ---- */
{ const v = $('.ju video'), b = $('#pavza'); let rocno = false;
  if (!mir && !(navigator.connection && navigator.connection.saveData)) {
    const daj = () => { v.src = innerWidth < 761 ? 'slike/jutro-m.mp4' : 'slike/jutro.mp4'; v.addEventListener('playing', () => { v.classList.add('je'); b.hidden = false; }, { once: true }); v.play().catch(() => {}); };
    document.readyState === 'complete' ? daj() : addEventListener('load', daj);
    b.onclick = () => { rocno = !rocno; rocno ? v.pause() : v.play(); b.classList.toggle('st', rocno); $('span', b).textContent = rocno ? 'Predvajaj' : 'Ustavi'; };
    new IntersectionObserver(([e]) => { if (!v.src || rocno) return; e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(v);
  } }

/* ---- prostori: [kam, vodoravno, navpično, ime] po sliki panorame ---- */
const POTI = {
  dnevna: { ime: 'Dnevna soba', o: 'Krušna peč, kavč in vrata, ki se odprejo do konca.', v: [['terasa', .5, .63, 'Terasa'], ['kuhinja', .727, .6, 'Kuhinja'], ['hodnik', .085, .56, 'Po stopnicah gor']], h: .35, t: [1.2, .4] },
  kuhinja: { ime: 'Kuhinja', o: 'Pult za tri, miza za pet in pogled na vodo med pomivanjem.', v: [['dnevna', .29, .62, 'Dnevna soba'], ['terasa', .715, .62, 'Ven na teraso']], h: -.3, t: [-4.3, 0] },
  terasa: { ime: 'Terasa', o: 'Petdeset kvadratov macesna in nič med vami in jezerom.', v: [['dnevna', .977, .66, 'Dnevna soba'], ['savna', .3, .62, 'Do savne']], h: 0, t: [0, 5.9] },
  savna: { ime: 'Savna', o: 'Na drva. Do vode je sedem korakov.', v: [['terasa', .73, .62, 'Nazaj k hiši']], h: 0, t: [10.6, 9] },
  hodnik: { ime: 'Galerija', o: 'Klop, odeja in polica knjig, ki so jih pustili gostje.', v: [['pogradi', .255, .6, 'Soba s pogradom'], ['kopalnica', .5, .62, 'Kopalnica'], ['spalnica', .745, .6, 'Spalnica'], ['dnevna', .012, .66, 'Dol v dnevno sobo']], h: 0, t: [0, -1.5] },
  spalnica: { ime: 'Spalnica', o: 'Velika postelja in okenska klop čez vso širino.', v: [['hodnik', .277, .6, 'Galerija']], h: -.5, t: [-4.4, 0] },
  kopalnica: { ime: 'Kopalnica', o: 'Kad stoji tam, kjer je razgled.', v: [['hodnik', .02, .64, 'Galerija']], h: 0, t: [0, 2] },
  pogradi: { ime: 'Soba s pogradom', o: 'Tri postelje. Za zgornjo se bodo sprli.', v: [['hodnik', .757, .6, 'Galerija']], h: .5, t: [4.4, 0] }
};
const VRSTA = ['dnevna', 'kuhinja', 'terasa', 'savna', 'hodnik', 'spalnica', 'kopalnica', 'pogradi'];

/* ---- sprehod ---- */
const dl = $('#tura'), oder = $('#tu-o'), nv = $('.tu-r'), nam = $('#tu-d'), zem = $('#tu-m'); let T3, odprl, uvodPot = 0;
nv.innerHTML = VRSTA.map(k => `<button type="button" data-k="${k}">${POTI[k].ime}</button>`).join('');
const zgoraj = k => ['hodnik', 'spalnica', 'kopalnica', 'pogradi'].includes(k);
function zemljevid(k) { const g = zgoraj(k), R = g ? [['spalnica', -7, -4, 5.1, 8], ['hodnik', -1.9, -4, 3.8, 4.2], ['kopalnica', -1.9, .2, 3.8, 3.8], ['pogradi', 1.9, -4, 5.1, 8]] : [['kuhinja', -7, -4, 5.4, 8], ['dnevna', -1.6, -4, 5.6, 8], ['', 4, -4, 3, 8], ['terasa', -6.3, 4, 12.6, 3.6], ['savna', 9.1, 7.7, 3, 2.6]]; const [x, z] = POTI[k].t;
  zem.innerHTML = R.map(([i, a, b, w, h]) => `<rect x="${a}" y="${b}" width="${w}" height="${h}"${i === k ? ' class="tu1"' : ''}/>`).join('') + `<g transform="translate(${x} ${z})"><path d="M0 0 2.600 3.400A4.300 4.300 0 0 1-2.600 3.400Z"/><circle r=".55"/></g>`; }
oder.addEventListener('smer', e => { const p = $('path', zem); p && p.setAttribute('transform', `rotate(${(-e.detail * 180 / Math.PI).toFixed(1)})`); });
function prispel(k) { $('#tu-n').textContent = POTI[k].ime; $('#tu-p').textContent = POTI[k].o; zemljevid(k); $$('button', nv).forEach(b => { const t = b.dataset.k === k; t ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); if (t) nv.scrollTo({ left: b.offsetLeft - nv.clientWidth / 2 + b.offsetWidth / 2, behavior: mir ? 'auto' : 'smooth' }); });
  if (!mir) for (const e of [$('#tu-n'), $('#tu-p')]) e.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' }); }
async function odpri(k) {
  odprl = document.activeElement; dl.showModal(); document.documentElement.style.overflow = 'hidden'; requestAnimationFrame(() => dl.classList.add('on')); const moj = ++uvodPot; nam.textContent = 'Povlecite, da se razgledate'; nam.classList.remove('ne');
  try { if (!T3) { const { tura } = await tri(); T3 = T3 || tura(oder, { pot: 'pano', poti: POTI, prispel, zacetek: 'dnevna', mir }); window.__tura = T3; } if (moj !== uvodPot || !dl.open) return; T3.odpri(k || T3.kje() || 'dnevna'); setTimeout(() => nam.classList.add('ne'), 3200); }
  catch (e) { console.error(e); nam.textContent = 'Ta naprava sprehoda ne podpira. Prostore si oglejte na slikah.'; }
}
function zapri() { if (!dl.open) return; uvodPot++; T3 && T3.zapri(); if (document.fullscreenElement) document.exitFullscreen(); dl.classList.remove('on'); const k = () => { dl.close(); document.documentElement.style.overflow = ''; odprl && odprl.isConnected && odprl.focus({ preventScroll: true }); }; mir ? k() : setTimeout(k, 200); }
$('#tu-x').onclick = zapri; dl.addEventListener('cancel', e => { e.preventDefault(); zapri(); });
nv.onclick = e => { const b = e.target.closest('button'); b && T3 && T3.pojdi(b.dataset.k); }; oder.addEventListener('pointerdown', () => nam.classList.add('ne'));
dl.addEventListener('keydown', e => { if (T3 && T3.tipka(e, true)) { e.preventDefault(); nam.classList.add('ne'); } }); dl.addEventListener('keyup', e => T3 && T3.tipka(e, false)); addEventListener('blur', () => T3 && ['Left', 'Right', 'Up', 'Down'].forEach(x => T3.tipka({ key: 'Arrow' + x }, false)));
{ const c = $('#tu-c'); if (document.fullscreenEnabled) { c.hidden = false; c.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); document.addEventListener('fullscreenchange', () => c.textContent = document.fullscreenElement ? 'Zapri cel zaslon' : 'Cel zaslon'); } }
$$('[data-sprehod]').forEach(b => { b.onclick = () => odpri(b.dataset.sprehod); b.addEventListener('pointerenter', tri, { once: true }); });

/* ---- seznam prostorov menja sliko v ozadju ---- */
{ const s = $('.sp-s'), l = $('.sp-l'); l.innerHTML = VRSTA.map(k => `<li><button type="button" data-k="${k}">${POTI[k].ime}</button></li>`).join('');
  const kaz = k => { let i = $(`[data-k=${k}]`, s); if (!i) { i = new Image(); i.alt = ''; i.dataset.k = k; i.src = `slike/p-${k}.webp`; s.append(i); } const t = () => { if (s.dataset.k !== k) return; $$('img', s).forEach(x => x.classList.toggle('je', x === i)); }; s.dataset.k = k; i.complete ? requestAnimationFrame(t) : i.onload = t; };
  $$('button', l).forEach(b => { b.onclick = () => odpri(b.dataset.k); b.onpointerenter = b.onfocus = () => kaz(b.dataset.k); });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { kaz('dnevna'); o.disconnect(); } }, { rootMargin: '600px' }).observe(s); }

/* ---- model hiše ---- */
{ const o = $('#oder'), et = $$('.ma-e button'), na = $$('.ma-v button'), vv = $('.ma-v'); let m;
  const sprem = (kje, n) => { et.forEach(b => b.setAttribute('aria-pressed', b.dataset.e === kje)); na.forEach(b => b.setAttribute('aria-pressed', b.dataset.n === n)); vv.hidden = kje === 'hisa'; $('.ma-d').style.visibility = n === 'nacrt' && kje !== 'hisa' ? 'hidden' : ''; };
  const zacni = async () => { if (m) return m; try { const { model } = await tri(); if (!m) { m = model(o, { vstopi: odpri, spremeni: sprem, mir }); window.__model = m; requestAnimationFrame(() => o.classList.add('je')); } } catch (e) { console.error(e); $('.ma-n').textContent = 'Modela na tej napravi ni mogoče prikazati. Sprehodite se po sobah.'; } return m; };
  new IntersectionObserver(([e], x) => { if (e.isIntersecting) { x.disconnect(); zacni(); } }, { rootMargin: '500px' }).observe(o);
  et.forEach(b => b.onclick = async () => { const x = await zacni(); x && x.stanje().kje !== b.dataset.e && x.nadstropje(b.dataset.e); }); na.forEach(b => b.onclick = () => m && m.stanje().nacin !== b.dataset.n && m.nacin(b.dataset.n));
  o.addEventListener('keydown', e => { if (e.target !== o || !m) return; const d = { ArrowLeft: .12, ArrowRight: -.12 }[e.key]; if (d) { e.preventDefault(); m.zavrti(d); } }); }

/* ---- termini ---- */
{ const DAN = 864e5, zd = new Date(), danes = Date.UTC(zd.getFullYear(), zd.getMonth(), zd.getDate()), ko = $('#ko'), iz = $('#iz'), po = $('#polja'), gu = $('#poslji'); let od = null, doo = null, mes = 0, g = 2;
  const zas = t => { const n = Math.floor(t / DAN), k = n % 23; return k === 3 || k === 4 || k === 5 || k === 14 || k === 15; }, cena = t => { const m = new Date(t).getUTCMonth(); return m > 9 || m < 3 ? 240 : m === 6 || m === 7 ? 360 : 290; };
  const fd = t => new Date(t).toLocaleDateString('sl-SI', { day: 'numeric', month: 'long', timeZone: 'UTC' }), eur = n => n.toLocaleString('sl-SI', { useGrouping: 'always' }) + ' €', noci = n => n + ' ' + (n % 100 === 1 ? 'noč' : n % 100 === 2 ? 'noči' : n % 100 < 5 && n % 100 > 2 ? 'noči' : 'noči');
  function risi(fok) { const z = new Date(danes); ko.innerHTML = [0, 1].map(i => { const a = Date.UTC(z.getUTCFullYear(), z.getUTCMonth() + mes + i, 1), d = new Date(a), n = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(), pr = (d.getUTCDay() + 6) % 7, ime = d.toLocaleDateString('sl-SI', { month: 'long', year: 'numeric', timeZone: 'UTC' });
      let h = `<div><h3>${ime[0].toUpperCase() + ime.slice(1)}</h3><div class="ko-d">` + ['po', 'to', 'sr', 'če', 'pe', 'so', 'ne'].map(x => `<span aria-hidden="true">${x}</span>`).join('');
      for (let j = 1; j <= n; j++) { const t = a + (j - 1) * DAN, pre = t < danes, za = zas(t), odh = od !== null && doo === null && t > od && za && !zas(t - DAN), kl = t === od || t === doo ? 'iz1' : od !== null && doo !== null && t > od && t < doo ? 'med' : pre ? 'pr' : ''; h += `<button type="button" data-t="${t}" class="${kl}"${j === 1 ? ` style="grid-column:${pr + 1}"` : ''}${pre || za && !odh && t !== doo ? ' disabled' : ''} aria-label="${fd(t)}${za ? ', zasedeno' : ''}"${kl === 'iz1' ? ' aria-pressed="true"' : ''}>${j}</button>`; }
      return h + '</div></div>'; }).join(''); $('#k-p').disabled = mes === 0; $('#k-n').disabled = mes >= 11; if (fok) { const b = $(`[data-t="${fok}"]`, ko); b && b.focus(); } }
  function stanje(sp) { let s = 0, n = 0; if (od !== null && doo !== null) for (let t = od; t < doo; t += DAN) { s += cena(t); n++; } po.hidden = !n; gu.disabled = !n; iz.innerHTML = sp || (n ? `${fd(od)} do ${fd(doo)}, ${noci(n)}<br><b>${eur(s + 90)}</b> s čiščenjem` : od !== null ? `Prihod ${fd(od)}. Izberite še dan odhoda.` : 'Izberite dan prihoda.'); }
  ko.onclick = e => { const b = e.target.closest('button'); if (!b) return; const t = +b.dataset.t; let sp = ''; if (od === null || doo !== null || t <= od) { od = t; doo = null; } else { let pr = true; for (let x = od; x < t; x += DAN) if (zas(x)) pr = false; if (!pr) { od = zas(t) ? null : t; sp = 'Vmes je zaseden termin. ' + (od ? `Nov prihod je ${fd(t)}, izberite odhod.` : 'Izberite nov prihod.'); } else if (t - od < 2 * DAN) sp = 'Najkrajše bivanje sta dve noči. Izberite poznejši odhod.'; else doo = t; } risi(t); stanje(sp); };
  $('#k-p').onclick = () => { mes--; risi(); }; $('#k-n').onclick = () => { mes++; risi(); };
  const go = () => { $('#g-s').textContent = g; $('#g-m').disabled = g === 1; $('#g-v').disabled = g === 5; }; $('#g-m').onclick = () => { g--; go(); }; $('#g-v').onclick = () => { g++; go(); };
  $('.te form').onsubmit = e => { e.preventDefault(); if (gu.disabled) return; const i = e.target.ime, p = e.target.posta, a = !i.value.trim(), b = !/^\S+@\S+\.\S+$/.test(p.value.trim()); i.setAttribute('aria-invalid', a); p.setAttribute('aria-invalid', b); if (a || b) { stanje(a ? 'Vpišite ime in priimek.' : 'Preverite e-poštni naslov.'); return (a ? i : p).focus(); }
    const ime = document.createElement('span'); ime.textContent = i.value.trim(); const os = g === 1 ? 'enega gosta' : `${g} ${g === 2 ? 'gosta' : g < 5 ? 'goste' : 'gostov'}`; stanje(`Hvala, ${ime.innerHTML}. Prava stran bi zdaj poslala povpraševanje za ${os}, od ${fd(od)} do ${fd(doo)}. To je demo, zato se ni poslalo nič.`); po.hidden = true; gu.disabled = true; };
  risi(); go(); }
