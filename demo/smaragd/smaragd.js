/* Smaragd, demonstracijski koktajl bar */
(function () {
  'use strict';
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const mir = matchMedia('(prefers-reduced-motion:reduce)').matches, tel = matchMedia('(max-aspect-ratio:1/1)');
  const ez = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const pojdi = s => $(s).scrollIntoView({ behavior: mir ? 'auto' : 'smooth' });

  const D = [
    { id: 'negroni', ime: 'Nočni negroni', na: 'Gin, rdeči vermut, grenčica in pomarančna lupina.', o: 'Grenek in počasen. Zmešamo ga v kozarcu na eni sami veliki kocki ledu.', k: ['grenko'], m: 4, c: 11, s: 'negroni' },
    { id: 'ura', ime: 'Zlata ura', na: 'Tekila, limeta, med in sol na robu.', o: 'Najprej sol, potem med, na koncu limeta. Kolut pomaranče posušimo sami.', k: ['kislo'], m: 3, c: 12, s: 'karta1' },
    { id: 'bezeg', ime: 'Modri bezeg', na: 'Gin, bezgov cvet, kumara in limona.', o: 'Hladen in cvetoč. Modro barvo mu da čaj iz cvetov modrega graha.', k: ['sveže'], m: 3, c: 12, s: 'karta2' },
    { id: 'hibiskus', ime: 'Hibiskus po dežju', na: 'Hibiskus, rum, limona in timijan.', o: 'Kisel, rdeč in mehak na vrhu. Timijan malo pretremo, da zadiši.', k: ['kislo'], m: 3, c: 12, s: 'karta3', a: 'Pena je iz jajčnega beljaka. Naredimo jo tudi brez jajca.' },
    { id: 'breskev', ime: 'Breskov veter', na: 'Svetli rum, breskev, limona in vanilija.', o: 'Zelo mrzel, stresemo ga trikrat dlje kot druge. Diši po sadovnjaku.', k: ['sladko', 'sveže'], m: 2, c: 11, s: 'shaker' },
    { id: 'jantar', ime: 'Jantar', na: 'Viski, kostanjev med in žajbelj.', o: 'Topel, čeprav je na ledu. Med je kostanjev, zato je malo grenak.', k: ['grenko', 'sladko'], m: 5, c: 13, s: 'podstavek' },
    { id: 'martini', ime: 'Suhi martini', na: 'Gin, suhi vermut in dve olivi.', o: 'Trije deli in nič drugega. Kozarec pride iz zmrzovalnika.', k: ['grenko'], m: 5, c: 12, s: 'trk' },
    { id: 'val', ime: 'Rdeči val', na: 'Brusnica, peneče vino in kapljica grenčice.', o: 'Mehurčki in kislina. Dober za prvi kozarec večera.', k: ['kislo', 'sveže'], m: 2, c: 10, s: 'makro-k', a: 'Vsebuje sulfite.' },
    { id: 'pomaranca', ime: 'Temna pomaranča', na: 'Rdeča pomaranča, črni čaj in cimet.', o: 'Brez alkohola. Čaj kuhamo popoldne, da se do večera ohladi.', k: ['brez alkohola', 'grenko'], m: 0, c: 7, s: 'kartica' },
    { id: 'malina', ime: 'Malina in led', na: 'Malina, limeta in tonik.', o: 'Brez alkohola. Kocka ledu je tako velika, da pade s pljuskom.', k: ['brez alkohola', 'sveže'], m: 0, c: 7, s: 'kocka' }
  ];
  const STAVKI = [
    ['Dolg dan. Danes ne bi več govoril nihče.', 'negroni'], ['Praznujemo nekaj majhnega.', 'val'], ['Zunaj je vroče in nimam načrta.', 'bezeg'], ['Prvi zmenek. Roke imam mrzle.', 'breskev'],
    ['Danes vozim, a bi vseeno nekaj lepega.', 'malina'], ['Dežuje in meni je to všeč.', 'hibiskus'], ['Ostal bi do konca in poslušal plošče.', 'jantar'], ['Rad bi nekaj kislega, da se zbudim.', 'ura']
  ];
  const P = id => D.find(d => d.id === id), slika = d => `slike/${d.s}.webp`;

  /* ---------- odpiralni čas (0 je nedelja) ---------- */
  const URE = [[19, 24], null, [19, 24], [19, 24], [19, 25], [19, 27], [19, 27]], DNI = ['nedelja', 'ponedeljek', 'torek', 'sreda', 'četrtek', 'petek', 'sobota'];
  const ura = h => String(h % 24).padStart(2, '0') + '.00', zdaj = new Date(), h = zdaj.getHours() + zdaj.getMinutes() / 60, dan = zdaj.getDay(), vceraj = URE[(dan + 6) % 7];
  $('#odprto').textContent = vceraj && h < vceraj[1] - 24 ? `Odprto do ${ura(vceraj[1])}` : !URE[dan] ? 'Danes zaprto' : h < 19 ? `Danes odprto od ${ura(19)}` : `Odprto do ${ura(URE[dan][1])}`;
  $('.ure').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => `<div${i === dan ? ' class="da"' : ''}><dt>${DNI[i]}</dt><dd>${URE[i] ? ura(URE[i][0]) + ' – ' + ura(URE[i][1]) : 'zaprto'}</dd></div>`).join('');

  /* ---------- besede, ki se dvignejo ---------- */
  $$('[data-besede]').forEach(e => { let i = 0; [...e.childNodes].forEach(n => { if (n.nodeType !== 3) return; const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(b => { if (!b.trim()) { if (b) f.append(' '); return; } const o = document.createElement('span'), t = document.createElement('i'); o.className = 'bs'; t.textContent = b; t.style.setProperty('--i', i++); o.append(t); f.append(o); }); n.replaceWith(f); }); });
  const vid = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { e.target.classList.add('je'); vid.unobserve(e.target); } }), { threshold: .22, rootMargin: '0px 0px -8% 0px' });
  $$('[data-besede],.karte,.ka').forEach(e => vid.observe(e));

  /* ---------- videa: naloži in teče samo tisti, ki je na zaslonu ---------- */
  let stoji = mir; const V = $$('video'), varcno = navigator.connection && navigator.connection.saveData, vidni = new Set();
  const videi = () => V.forEach(v => {
    const da = vidni.has(v) && !stoji && !varcno && !(v === V[0] && scrollY > innerHeight * 1.05);
    if (!da) return v.pause();
    if (!v.src) { v.src = tel.matches ? v.dataset.tel : v.dataset.src; v.addEventListener('playing', () => v.classList.add('je'), { once: true }); }
    if (v.paused) v.play().catch(() => {});
  });
  const vo = new IntersectionObserver(L => { L.forEach(e => vidni[e.isIntersecting ? 'add' : 'delete'](e.target)); videi(); }); V.forEach(v => vo.observe(v));

  /* ---------- trakova: tečeta sama, drsenje ju pospeši, prst ju premakne ---------- */
  $('#stavki').innerHTML = STAVKI.map(([t, id]) => { const d = P(id); return `<li><button type="button" class="sk-k" data-pijaca="${id}"><q>${t}</q><span><img src="${slika(d)}" alt="" width="54" height="54" loading="lazy"><b>${d.ime}<small>${d.c} €</small></b></span></button></li>`; }).join('');
  let sunek = 0;
  const T = mir ? [] : $$('.trak').map(el => {
    const u = $('ul', el), n = u.children.length; [...u.children].forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('button', c).forEach(b => b.tabIndex = -1); u.append(c); });
    const t = { el, u, x: 0, v: 0, w: 0, hit: +el.dataset.trak, drzi: false, nad: false, viden: false, premik: 0 };
    const meri = () => { t.w = u.children[n].offsetLeft - u.children[0].offsetLeft; }; meri(); new ResizeObserver(meri).observe(u);
    new IntersectionObserver(([e]) => { t.viden = e.isIntersecting; }).observe(el);
    let px = 0, pt = 0;
    el.addEventListener('pointerdown', e => { if (e.button) return; t.drzi = true; t.premik = 0; t.v = 0; px = e.clientX; pt = e.timeStamp; });
    addEventListener('pointermove', e => { if (!t.drzi) return; const dx = e.clientX - px, dt = Math.max(1, e.timeStamp - pt); t.premik += Math.abs(dx); if (t.premik > 6) { el.classList.add('vl'); t.x += dx; t.v = t.v * .6 + dx / dt * 1000 * .4; } px = e.clientX; pt = e.timeStamp; });
    const spusti = e => { if (!t.drzi) return; t.drzi = false; el.classList.remove('vl'); if (e.timeStamp - pt > 90) t.v = 0; }; addEventListener('pointerup', spusti); addEventListener('pointercancel', spusti);
    el.addEventListener('click', e => { if (t.premik > 6) { e.preventDefault(); e.stopPropagation(); } }, true); el.addEventListener('dragstart', e => e.preventDefault());
    el.addEventListener('focusin', e => { t.nad = e.target.matches(':focus-visible'); if (t.nad) { const li = e.target.closest('li'); t.x = -Math.max(0, li.offsetLeft - 40); el.scrollLeft = 0; } }); el.addEventListener('focusout', () => { t.nad = false; });
    if (matchMedia('(hover:hover)').matches && $('button', el)) { el.addEventListener('pointerenter', () => { t.nad = true; }); el.addEventListener('pointerleave', () => { t.nad = false; }); }
    return t;
  });
  const uvod = $('.uvod'), uvB = $('.uv-b'), oz = $$('.uvod .ozadje'), po = $('.polnoc'), poO = $$('.polnoc .ozadje');
  let prej = 0, sy = scrollY;
  function slicica(c) {
    const dt = Math.min(.05, (c - prej) / 1000 || 0); prej = c; const y = scrollY, dy = y - sy; sy = y; sunek += (Math.abs(dy) * 9 - sunek) * .12;
    T.forEach(t => {
      if (!t.viden || !t.w) return;
      if (!t.drzi) { t.v *= Math.exp(-dt * 2.6); if (Math.abs(t.v) < 4) t.v = 0; t.x += t.v * dt; if (!t.nad && !stoji) t.x -= (t.hit + sunek) * dt; }
      if (!t.nad || t.drzi) t.x = ((t.x % t.w) - t.w) % t.w; t.u.style.transform = `translate3d(${t.x.toFixed(2)}px,0,0)`;
    });
    if (dy || c < 3000) {
      const H = innerHeight, p = Math.min(1, y / H);
      if (y < H * 1.2) { oz.forEach(o => { o.style.transform = `scale(${(1 + p * .12).toFixed(4)})`; }); uvB.style.transform = `translate3d(0,${(-p * H * .16).toFixed(1)}px,0)`; uvB.style.opacity = Math.max(0, 1 - p * 1.5).toFixed(3); }
      const r = po.getBoundingClientRect(); if (r.top < H && r.bottom > 0) { const q = (H - r.top) / (H + r.height); poO.forEach(o => { o.style.transform = `scale(${(1.2 - q * .16).toFixed(4)})`; }); }
    }
    requestAnimationFrame(slicica);
  }
  if (!mir) requestAnimationFrame(slicica);
  const gl = $('.gl'), miza = $('.miza'), glava = () => { const r = miza.getBoundingClientRect(); gl.classList.toggle('sv', r.top < 40 && r.bottom > 40); };
  addEventListener('scroll', () => { videi(); glava(); }, { passive: true }); glava();
  const pav = $('.pav'); if (mir) pav.hidden = true;
  pav.onclick = () => { stoji = !stoji; pav.setAttribute('aria-pressed', stoji); videi(); };

  /* ---------- okni ---------- */
  const zapri = (d, po) => { if (!d.open) return po && po(); const k = () => { d.classList.remove('ven'); d.close(); po && po(); }; if (mir) return k(); d.classList.add('ven'); setTimeout(k, d.classList.contains('kart') ? 250 : 150); };
  $$('dialog').forEach(d => { $('.x', d).onclick = () => zapri(d); d.addEventListener('cancel', e => { e.preventDefault(); zapri(d); }); d.addEventListener('pointerdown', e => { if (e.target !== d) return; const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) zapri(d); }); });

  /* ---------- krog ---------- */
  let K = {}; try { K = JSON.parse(localStorage.smaragdKrog || '{}'); } catch (e) { /* brez shrambe */ } Object.keys(K).forEach(id => { if (!P(id) || !(K[id] > 0)) delete K[id]; });
  const kosov = () => Object.values(K).reduce((a, b) => a + b, 0), vsota = () => Object.entries(K).reduce((a, [id, n]) => a + P(id).c * n, 0);
  const pijac = n => n + ' ' + (n % 100 === 1 ? 'pijača' : n % 100 === 2 ? 'pijači' : n % 100 === 3 || n % 100 === 4 ? 'pijače' : 'pijač');
  const kart = $('.kart'), pij = $('.pij');
  function osvezi() {
    try { localStorage.smaragdKrog = JSON.stringify(K); } catch (e) { /* brez shrambe */ }
    const n = kosov(); $('.kd p').textContent = n ? `${pijac(n)}, ${vsota()} €` : 'Krog je še prazen.';
    $$('.do', kart).forEach(b => { const d = P(b.dataset.do), k = K[d.id] || 0; b.textContent = k ? k + '×' : '+'; b.classList.toggle('ima', k > 0); b.setAttribute('aria-label', `Dodaj v krog: ${d.ime}` + (k ? `, ${k}×` : '')); });
    const q = $('.krog'); q.hidden = !n; $('ul', q).innerHTML = Object.entries(K).map(([id, k]) => `<li><span>${k}× ${P(id).ime}</span><b>${P(id).c * k} €</b><button type="button" data-ven="${id}" aria-label="Odstrani: ${P(id).ime}">Odstrani</button></li>`).join(''); $('.sk', q).textContent = `Skupaj ${vsota()} €. Plačate v baru.`;
  }
  const dodaj = id => { K[id] = Math.min(12, (K[id] || 0) + 1); osvezi(); };
  $('.krog').onclick = e => { const b = e.target.closest('[data-ven]'); if (b) { delete K[b.dataset.ven]; osvezi(); } };

  /* ---------- karta ---------- */
  const OKUSI = [['vse', 'Vse'], ['grenko', 'Grenko'], ['kislo', 'Kislo'], ['sladko', 'Sladko'], ['sveže', 'Sveže'], ['brez alkohola', 'Brez alkohola']];
  $('.okusi').innerHTML = OKUSI.map(([, t], i) => `<button type="button" data-o="${i}" aria-pressed="${!i}">${t}</button>`).join('');
  const seznam = i => { $('.sez').innerHTML = D.filter(d => !i || d.k.includes(OKUSI[i][0])).map(d => `<li><button type="button" class="pi" data-pijaca="${d.id}"><img src="${slika(d)}" alt="" width="68" height="68"><span><b>${d.ime}</b><small>${d.na}</small></span><i>${d.c} €</i></button><button type="button" class="do" data-do="${d.id}"></button></li>`).join(''); osvezi(); };
  $('.okusi').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('.okusi button').forEach(x => x.setAttribute('aria-pressed', x === b)); seznam(+b.dataset.o); $('.sez').scrollTop = 0; };
  $('.sez').addEventListener('click', e => { const b = e.target.closest('.do'); if (b) dodaj(b.dataset.do); });
  $('.kd .g').onclick = () => zapri(kart, () => pojdi('#miza'));
  $$('[data-karta]').forEach(b => { b.onclick = () => { if (!$('.sez').children.length) seznam(0); kart.showModal(); }; });

  /* ---------- pijača ---------- */
  const MOC = ['Brez alkohola', 'Zelo blag', 'Blag', 'Srednje močan', 'Močan', 'Zelo močan'];
  function pokazi(id) {
    const d = P(id), i = $('img', pij), g = $('.pd .g', pij); i.src = slika(d); $('h2', pij).textContent = d.ime; $('.opis', pij).textContent = d.o; $('.cena', pij).textContent = `${d.c} €`;
    $('dl', pij).innerHTML = `<div><dt>V kozarcu</dt><dd>${d.na}</dd></div><div><dt>Moč</dt><dd>${MOC[d.m]}<span class="moc" aria-hidden="true">${[1, 2, 3, 4, 5].map(k => `<i${k <= d.m ? ' class="p"' : ''}></i>`).join('')}</span></dd></div>${d.a ? `<div><dt>Alergeni</dt><dd>${d.a}</dd></div>` : ''}`;
    const nap = () => { g.textContent = K[id] ? `V krogu ${K[id]}×, dodaj še eno` : 'Dodaj v krog'; }; nap(); g.onclick = () => { dodaj(id); nap(); }; pij.showModal(); pij.scrollTop = 0;
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-pijaca]'); if (b) pokazi(b.dataset.pijaca); });

  /* ---------- rezervacija ---------- */
  const f = $('form'), R = { n: 2, d: null, u: null }, oseb = n => n + ' ' + (n === 1 ? 'oseba' : n === 2 ? 'osebi' : n < 5 ? 'osebe' : 'oseb');
  const KR = ['ned.', 'pon.', 'tor.', 'sre.', 'čet.', 'pet.', 'sob.'], dnevi = []; for (let i = 0; dnevi.length < 7; i++) { const x = new Date(zdaj.getFullYear(), zdaj.getMonth(), zdaj.getDate() + i); if (URE[x.getDay()] && !(i === 0 && h > 22)) dnevi.push([x, i]); }
  const imeDne = ([x, i]) => i === 0 ? 'Danes' : i === 1 ? 'Jutri' : `${KR[x.getDay()]} ${x.getDate()}. ${x.getMonth() + 1}.`;
  $('.dnevi').innerHTML = dnevi.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="false">${imeDne(d)}</button>`).join('');
  const stevilo = () => { $('#oseb').textContent = oseb(R.n); $$('.st button').forEach(b => { b.disabled = R.n + +b.dataset.d < 1 || R.n + +b.dataset.d > 8; }); };
  const urice = () => { const [x, i] = dnevi[R.d], do_ = URE[x.getDay()][1] - 1, U = []; for (let t = 19; t <= Math.min(do_, 23.5); t += .5) if (i || t > h + .5) U.push(String(Math.floor(t)) + (t % 1 ? '.30' : '.00')); if (!U.includes(R.u)) R.u = null; $('.urice').innerHTML = U.map(u => `<button type="button" data-u="${u}" aria-pressed="${u === R.u}">${u}</button>`).join(''); };
  const izberiDan = i => { R.d = i; $$('.dnevi button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); urice(); };
  $('.st').onclick = e => { const b = e.target.closest('button'); if (b) { R.n += +b.dataset.d; stevilo(); } };
  $('.dnevi').onclick = e => { const b = e.target.closest('button'); if (b) izberiDan(+b.dataset.i); };
  $('.urice').onclick = e => { const b = e.target.closest('button'); if (!b) return; R.u = b.dataset.u; $$('.urice button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.nap').textContent = ''; };
  f.onsubmit = e => {
    e.preventDefault(); const ime = f.ime.value.trim(), t = f.tel.value.replace(/\D/g, ''), sl = [];
    f.ime.setAttribute('aria-invalid', !ime); f.tel.setAttribute('aria-invalid', t.length < 8);
    if (!R.u) sl.push(['Izberite uro.', $('.urice button')]); if (!ime) sl.push(['Vpišite ime.', f.ime]); if (t.length < 8) sl.push(['Vpišite telefonsko številko.', f.tel]);
    if (sl.length) { $('.nap').textContent = sl[0][0]; sl[0][1].focus(); return; }
    $('.nap').textContent = ''; const hv = $('.hv'), n = kosov();
    hv.innerHTML = `<h3>Se vidimo, ${ez(ime)}</h3><p>${imeDne(dnevi[R.d])} ob ${R.u}, ${oseb(R.n)}. Mizo držimo petnajst minut.</p>${n ? `<ul>${Object.entries(K).map(([id, k]) => `<li>${k}× ${P(id).ime}</li>`).join('')}</ul>` : ''}<p>To je demo, zato rezervacija ni bila nikamor poslana.</p><button type="button" class="g b">Nova rezervacija</button>`;
    f.hidden = true; hv.hidden = false; hv.focus({ preventScroll: true }); hv.scrollIntoView({ behavior: mir ? 'auto' : 'smooth', block: 'center' });
    $('.g', hv).onclick = () => { hv.hidden = true; f.hidden = false; f.reset(); K = {}; osvezi(); R.u = null; urice(); pojdi('#miza'); };
  };
  stevilo(); izberiDan(0); osvezi();
}());
