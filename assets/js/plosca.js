/* Nadzorna plošča. Vsi podatki so simulacija. */
(function () {
  'use strict';
  const { $, $$, mir } = V, pl = $('.plosca'), g = $$('.rez .pp button'), graf = $('.graf');
  const PRED = [3, 2, 4, 3, 3, 2, 3, 4, 2, 3, 3, 3], PO = [3, 4, 4, 5, 6, 6, 7, 8, 8, 10, 10, 11];
  const LIJ = [['Povpraševanja', 13, 48], ['Pogovori', 9, 41], ['Ponudbe', 6, 29], ['Dogovorjeno', 3, 17]];
  const POV = [
    [['Novo naročilo', 'pon, 19.42', 'Brez odgovora'], ['Vprašanje o ceni', 'tor, 21.10', 'Čaka 2 dni'], ['Prošnja za termin', 'sre, 8.15', 'Odgovor po 7 urah'], ['Zgrešen klic', 'čet, 12.30', 'Brez odgovora']],
    [['Novo naročilo', 'pon, 19.42', 'Termin potrjen', 1], ['Vprašanje o ceni', 'tor, 21.10', 'Odgovor v 40 s'], ['Prošnja za termin', 'sre, 8.15', 'Termin potrjen', 1], ['Zgrešen klic', 'čet, 12.30', 'Poklicali nazaj']]
  ];
  const ZAS = [[0, 3, 7, 11, 12, 16, 18, 21, 24, 28, 30, 33, 36, 39], Array.from({ length: 40 }, (_, i) => i).filter(i => ![4, 9, 15, 22, 26, 31, 35, 38].includes(i))];
  let po = 0, W, H, X, Y, kaz = -1;

  /* graf */
  const L = 30, D = 12, Z = 26, T = 10, MAX = 12;
  function graf0() {
    W = graf.clientWidth; H = graf.clientHeight; X = i => L + i * (W - L - D) / 11; Y = v => H - Z - v * (H - Z - T) / MAX;
    const pot = a => a.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
    graf.innerHTML = `<svg role="img" aria-label="Simulacija: pred uvedbo približno 3 povpraševanja na teden, po uvedbi rast s 3 na 11 v dvanajstih tednih.">${[0, 4, 8, 12].map(v => `<path class="mr" d="M${L} ${Y(v)}H${W - D}"/><text x="${L - 10}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}${(W < 420 ? [0, 5, 11] : [0, 3, 7, 11]).map(i => `<text x="${X(i)}" y="${H - 4}" text-anchor="${i === 11 ? 'end' : i ? 'middle' : 'start'}">${i + 1}. teden</text>`).join('')}<path class="pr" d="${pot(PRED)}"/><path class="na" d="${pot(PO)}" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:${po ? 0 : 1}"/><g class="kon" opacity="${po}"><circle cx="${X(11)}" cy="${Y(11)}" r="6" fill="#FF5722" stroke="#1B1B23" stroke-width="3"/></g><g class="kr2" opacity="0"><path stroke="rgba(247,246,242,.5)" d="M0 ${T}V${H - Z}"/><circle r="5" fill="#8d8b98" stroke="#1B1B23" stroke-width="2"/><circle r="6" fill="#FF5722" stroke="#1B1B23" stroke-width="2"/></g></svg><div class="namig" aria-hidden="true"></div>`;
  }
  const pokazi = i => {
    const k = $('.kr2', graf), n = $('.namig', graf); kaz = i; if (i < 0) { k.setAttribute('opacity', 0); n.style.opacity = 0; return; }
    const [c1, c2] = $$('circle', k), x = X(i); k.setAttribute('opacity', 1); $('path', k).setAttribute('d', `M${x} ${T}V${H - Z}`);
    c1.setAttribute('cx', x); c1.setAttribute('cy', Y(PRED[i])); c2.setAttribute('cx', x); c2.setAttribute('cy', Y(PO[i])); c2.setAttribute('opacity', po);
    n.innerHTML = `${i + 1}. teden<br>Pred: ${PRED[i]}${po ? `<br>Po: ${PO[i]}` : ''}`; n.style.opacity = 1;
    n.style.transform = `translate(${V.omeji(x + 14 + n.offsetWidth > W ? x - n.offsetWidth - 14 : x + 14, 0, W)}px,${T}px)`;
  };
  graf.addEventListener('pointermove', e => { const r = graf.getBoundingClientRect(); pokazi(V.omeji(Math.round((e.clientX - r.left - L) / ((W - L - D) / 11)), 0, 11)); });
  graf.addEventListener('pointerleave', () => pokazi(-1));
  graf0(); new ResizeObserver(() => { if (graf.clientWidth !== W || graf.clientHeight !== H) graf0(); }).observe(graf);

  /* lijak, koledar */
  $('.lij').innerHTML = LIJ.map(l => `<div><span>${l[0]}</span><b>0</b><i style="--w:0"></i></div>`).join('');
  const rk = $('.rk'); rk.innerHTML = ['pon', 'tor', 'sre', 'čet', 'pet'].map(d => `<span>${d}</span>`).join('') + '<i></i>'.repeat(40);
  const stej = (el, do_, t = 1) => { const o = { v: +el.textContent || 0 }; if (mir) return el.textContent = do_; gsap.to(o, { v: do_, duration: t, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v), overwrite: true }); };

  function kazi(n) {
    po = n; V.izberi(g, g[n]); pl.classList.toggle('po', !!n);
    $$('.vel b', pl).forEach(b => stej(b, +(n ? b.dataset.po : b.dataset.pred), 1.2));
    const na = $('.na', graf), kon = $('.kon', graf);
    if (mir) { na.style.strokeDashoffset = n ? 0 : 1; kon.setAttribute('opacity', n); }
    else { gsap.to(na, { strokeDashoffset: n ? 0 : 1, duration: n ? 1.7 : .6, ease: 'power2.inOut', overwrite: true }); gsap.to(kon, { attr: { opacity: n }, duration: .3, delay: n ? 1.5 : 0, overwrite: true }); }
    $$('.lij>div').forEach((d, i) => { stej($('b', d), LIJ[i][n + 1]); $('i', d).style.setProperty('--w', (LIJ[i][n + 1] / 48 * 100).toFixed(1)); });
    $$('i', rk).forEach((c, i) => { c.style.transitionDelay = mir ? '' : (i % 5 * 40 + (i / 5 | 0) * 45) + 'ms'; c.classList.toggle('on', ZAS[n].includes(i)); });
    rk.setAttribute('aria-label', `Simulacija: zasedenih ${ZAS[n].length} od 40 terminov v tednu.`);
    const u = $('.pov'); u.innerHTML = POV[n].map(p => `<li class="${p[3] ? 'ok2' : ''}">${p[0]}<small>${p[1]}</small><em>${p[2]}</em></li>`).join('');
    if (!mir) gsap.from($$('em', u), { scale: .5, opacity: 0, duration: .45, stagger: .13, delay: .2, ease: 'back.out(1.8)' });
    pokazi(-1);
  }
  let rocno = false; g.forEach((b, i) => b.onclick = () => { rocno = true; kazi(i); });
  V.enkrat(pl, () => { if (rocno) return; kazi(0); setTimeout(() => !rocno && kazi(1), mir ? 0 : 1900); }, .12);
  V.prihod($$('.pl'), '', 110);

  /* Resnična mnenja, ko bodo na voljo, zamenjajo načela */
  const mn = V.S.mnenja || [];
  if (mn.length) {
    const m = $('.mre'); $('#mn-naslov').textContent = 'Kaj pravijo stranke'; m.className = 'mre mnenja'; m.innerHTML = '';
    mn.forEach(x => {
      const a = document.createElement('article'), q = document.createElement(x.dolgo ? 'h3' : 'p'), f = document.createElement('footer'), s = document.createElement('span');
      if (x.dolgo) a.className = 'veliko'; q.textContent = x.besedilo; s.textContent = [x.ime, x.podjetje].filter(Boolean).join(', ');
      if (x.foto) { const i = new Image(); i.src = x.foto; i.alt = ''; i.loading = 'lazy'; f.append(i); } f.append(s); a.append(q, f); m.append(a);
    });
  }
  V.prihod($$('.mre>article'), '', 100); V.prihod($$('.qa details'), '', 70);
})();
