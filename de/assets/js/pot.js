/* Uvod in pot skozi zaslon: soba -> digitalni prostor -> šest postaj -> jutro */
(function () {
  'use strict';
  const { $, $$, mir, del, mes, mehko, omeji } = V, root = document.documentElement;
  const hero = $('#hero'), oder = $('.oder'), slika = $('.soba img'), c = $('.platno'), x = c.getContext('2d', { alpha: false }), t = $('.hero-t'), tema = $('.tema'), jas = $('.jas'), ek = $('.ek'), konec = $('.po-k'), nav = $('.po-n'), li = $$('.po-n li');
  const gor = gsap.parseEase('power3.out'), sem = gsap.parseEase('power2.inOut');

  /* vsebina, ki jo sestavi skripta */
  const ZAS = ['01', '03', '12', '20', '21', '33', '42', '11'];
  $('.c0').innerHTML = ['Mo', 'Di', 'Mi', 'Do', 'Fr'].map(d => `<span>${d}</span>`).join('') + Array.from({ length: 20 }, (_, i) => `<i class="${ZAS.includes(`${i % 5}${i / 5 | 0}`) ? 'z' : ''}"></i>`).join('');
  const ISK = 'ihre Dienstleistung in der Nähe', polje = $('.i0 span'), vr = $$('.ir'), termin = $('.cz'), nova = $('.nov');
  const naTermin = () => { const i = $$('.c0 i')[3], o = $('.c0'); Object.assign(termin.style, { left: o.offsetLeft + i.offsetLeft + 'px', top: o.offsetTop + i.offsetTop + 'px', width: i.offsetWidth + 'px', height: i.offsetHeight + 'px' }); };
  const kino = $('.kino'), film = $('video', kino);

  if (mir) { naTermin(); addEventListener('resize', naTermin); polje.textContent = ISK; [vr[3], vr[0], vr[1], vr[2]].forEach((r, i) => r.style.top = `calc(26% + ${i * 18}%)`); film.controls = false; root.classList.remove('uvod'); window.vzletStart = true; return; }

  /* storitve na zaslonu: na začetku lebdijo, na koncu so povezane */
  const ZN = [['i-stran', 'Website'], ['i-seo', 'SEO'], ['i-oglas', 'Werbung'], ['i-video', 'KI-Video'], ['i-ai', 'KI-Assistent'], ['i-auto', 'Automatisierung']], ZM = [[17, 20], [83, 20], [14, 50], [86, 50], [17, 80], [83, 80]];
  const zn = ZN.map(([i, n], k) => { const s = document.createElement('span'); s.innerHTML = `<svg><use href="#${i}"/></svg><em style="font-style:normal">${n}</em>`; s.style.left = ZM[k][0] + '%'; s.style.top = ZM[k][1] + '%'; ek.append(s); return s; });
  $('svg', ek).innerHTML = ZM.map(([a, b]) => `<path pathLength="1" d="M500 210C${mes(500, a * 10, .5)} 210 ${mes(500, a * 10, .5)} ${b * 4.2} ${a * 10} ${b * 4.2}"/>`).join('');
  const crte = $$('path', ek), jedro = $('.ek-j', ek);

  /* sličice */
  const pok = matchMedia('(max-aspect-ratio:1/1)');
  let m, S, N, slike, zac = false, zad = -1, W, H, p = 0, cur = 0, vid = true;
  /* zaslon na prvi in zadnji sliki, v deležih slike: levo, desno, zgoraj, spodaj */
  const EKR = { d: [.482, .901, .345, .662], m: [.106, .903, .592, .782] };
  const V0 = .012, V1 = .158, L1 = .83, I1 = .94;
  const pripravi = () => { m = pok.matches; S = m ? [52, 84, 52] : [77, 250, 77]; N = S[0] + S[1] + S[2]; slike = Array(N); zac = false; zad = -1; };
  const naSlicico = q => q < V1 ? del(q, V0, V1) * S[0] : q < L1 ? S[0] + del(q, V1, L1) * S[1] : S[0] + S[1] + del(q, L1, I1) * (S[2] - 1);
  function nalozi() {
    if (zac) return; zac = true; const vrsta = [], dano = new Set(), moj = slike;
    [32, 16, 8, 4, 2, 1].forEach(k => { for (let i = 0; i < N; i += k) if (!dano.has(i)) { dano.add(i); vrsta.push(i); } });
    const en = () => { if (moj !== slike || !vrsta.length) return; const i = vrsta.shift(), g = new Image(); g.decoding = 'async'; g.onload = () => { moj[i] = g; if (Math.abs(i - cur) < 9) zad = -1; en(); }; g.onerror = en; g.src = `../assets/pot/${m ? 'm' : 'd'}/${String(i).padStart(3, '0')}.webp`; };
    for (let n = 0; n < 6; n++) en();
  }
  const blizu = i => { for (let k = 0; k < N; k++) { if (slike[i - k]) return i - k; if (slike[i + k]) return i + k; } return -1; };

  /* izrez slike: na ožjih zaslonih sledi monitorju, med letom je na sredini */
  const desno = () => { const r = 16 / 9 / (W / H); return r > 1.02 ? omeji((.901 * r - .985) / (r - 1), .5, 1) : .5; };
  const izrez = q => m ? .5 : mes(.5, desno(), Math.max(1 - del(q, V0, V1 * .62), del(q, mes(L1, I1, .5), I1)));
  function pokrij(iw, ih, fx) { const s = Math.max(W / iw, H / ih); return [(W - iw * s) * fx, (H - ih * s) / 2, iw * s, ih * s]; }
  function risiSliko() {
    const i = blizu(omeji(Math.round(cur), 0, N - 1)); if (i < 0) return;
    const fx = izrez(p), kljuc = i + '|' + fx.toFixed(3); if (kljuc === zad) return; zad = kljuc;
    const g = slike[i], k = c.width / W, [a, b, w, h] = pokrij(g.naturalWidth, g.naturalHeight, fx); x.drawImage(g, a * k, b * k, w * k, h * k);
  }

  /* postaje: kosi priletijo iz bežišča, celota nato odleti mimo kamere */
  const P = $$('.pst').map((e, i) => { const sir = (L1 - V1) / 6, a = V1 - .012 + i * sir; return { e, a, b: a + sir + .008, t: $('.po-t', e), vi: $('.vi', e), k: [] }; });
  const BY = () => H * (m ? .478 : .478);
  function velikost() {
    if (pok.matches !== m) pripravi();
    W = oder.clientWidth; H = oder.clientHeight; const g = Math.max(1, Math.min(devicePixelRatio || 1, (m ? 900 : 1600) / W)); c.width = Math.round(W * g); c.height = Math.round(H * g); zad = -1;
    naTermin();
    P.forEach(o => { if (!o.vi) return; const r = getComputedStyle(o.vi); o.cx = parseFloat(r.left); o.cy = parseFloat(r.top); const l = o.cx - o.vi.offsetWidth / 2, z = o.cy - o.vi.offsetHeight / 2; o.w = o.vi.offsetWidth; o.h = o.vi.offsetHeight; o.k = [...o.vi.children].map(el => ({ el, x: l + el.offsetLeft + el.offsetWidth / 2, y: z + el.offsetTop + el.offsetHeight / 2 })); });
    slika.style.setProperty('--fx', izrez(0) * 100 + '%'); stanje();
  }
  const dej = [
    null,
    (u, o) => { const n = Math.round(del(u, 0, .3) * ISK.length); if (o.n !== n) polje.textContent = ISK.slice(0, o.n = n); const r = o.h * (m ? .15 : .18), v = sem(del(u, .32, .75)) * 3; vr.forEach((e, i) => { const y = i === 3 ? 3 - v : i + omeji(v - (2 - i)); e.vy = y * r; }); },
    null, null, null,
    (u, o) => { const q = sem(del(u, .15, .62)); o.pot = [-(1 - q) * o.w * .5, (1 - q) * o.h * .55]; const n = del(u, .62, .78); nova.style.opacity = n; nova.style.transform = `translateY(${(1 - gor(n)) * 30}px)`; }
  ];
  let igra = false;
  function stanje() {
    const tel = m;
    /* prvi zaslon */
    const o1 = 1 - del(p, .004, .034); t.style.opacity = u.t * o1; t.style.transform = `translateY(${-del(p, 0, .04) * H * .16}px)`; t.style.visibility = o1 ? '' : 'hidden'; tema.style.opacity = 1 - del(p, .02, .08);
    c.style.opacity = p > .0005 && blizu(omeji(Math.round(cur), 0, N - 1)) >= 0 ? 1 : 0;
    /* storitve na zaslonu */
    const zacetek = p < .5, r = pokrij(...(tel ? [1080, 1920] : [1600, 900]), izrez(p)), q = EKR[tel ? 'm' : 'd'], z1 = del(p, .003, .05), z2 = del(p, .925, .965);
    ek.style.visibility = zacetek ? (z1 < 1 ? 'visible' : 'hidden') : z2 > 0 ? 'visible' : 'hidden';
    ek.style.width = (q[1] - q[0]) * r[2] + 'px'; ek.style.height = (q[3] - q[2]) * r[3] + 'px'; ek.style.transform = `translate(${r[0] + q[0] * r[2]}px,${r[1] + q[2] * r[3]}px)`;
    const ew = (q[1] - q[0]) * r[2], eh = (q[3] - q[2]) * r[3];
    zn.forEach((e, i) => {
      const dx = (ZM[i][0] - 50) / 100 * ew, dy = (ZM[i][1] - 50) / 100 * eh;
      if (zacetek) { const v = gor(omeji(u.z * 1.5 - i * .1)), k = 1 + z1 * z1 * 1.6 + z1 * .5; e.style.opacity = v * (1 - del(z1, .15, .6)); e.style.transform = `translate(${dx * (k - 1) - dx * (1 - v)}px,${dy * (k - 1) - dy * (1 - v) + Math.sin(ura * 1.1 + i * 1.7) * 4}px) scale(${(.5 + .5 * v) * (1 + (k - 1) * .5)})`; }
      else { const v = gor(omeji(z2 * 1.6 - i * .1)); e.style.opacity = v; e.style.transform = `translate(${-dx * (1 - v)}px,${-dy * (1 - v)}px) scale(${.6 + .4 * v})`; }
      crte[i].style.strokeDashoffset = zacetek ? 1 : 1 - omeji(z2 * 1.5 - i * .08);
    });
    jedro.style.opacity = zacetek ? 0 : del(z2, 0, .3);
    /* postaje */
    P.forEach((o, i) => {
      const v = del(p, o.a, o.b), da = v > 0 && v < 1; if (o.da !== da) { o.da = da; o.e.style.visibility = da ? 'visible' : 'hidden'; } if (!da) return;
      const vs = gor(del(v, .02, .2)), iz = del(v, .84, .97), to = vs * (1 - iz); o.t.style.opacity = to; o.t.style.transform = `translateY(${(1 - vs) * 36 - iz * 28}px)`;
      if (i === 3) {
        const a = sem(del(v, 0, .3)), b = del(v, .86, 1), rx = (1 - a) * 41, ry = (1 - a) * 41; kino.style.opacity = Math.min(del(v, 0, .06), 1 - b); kino.style.clipPath = a < 1 ? `inset(${ry}% ${rx}% round ${(1 - a) * 26}px)` : 'none'; kino.style.transform = b ? `scale(${1 + b * .18})` : ''; return;
      }
      const un = del(v, .26, .8), by = BY(), bx = W / 2, od = del(v, .84, 1), K = 1 + del(v, .2, .84) * .035 + od * od * 1.7; dej[i] && dej[i](un, o);
      o.vi.style.transform = `translate(${(o.cx - bx) * (K - 1)}px,${(o.cy - by) * (K - 1)}px) scale(${K})`; o.vi.style.opacity = 1 - del(od, .25, .85);
      const n = o.k.length, zad = i === 4 ? .62 : .24;
      o.k.forEach((k, j) => {
        const s0 = (i === 4 ? .02 : 0) + zad * j / Math.max(1, n - 1), l = gor(del(v, s0, s0 + .2)), sc = mes(.12, 1, l); let dx = (bx - k.x) * (1 - l), dy = (by - k.y) * (1 - l);
        if (k.el.vy !== undefined) dy += k.el.vy; if (k.el === termin && o.pot) { dx += o.pot[0]; dy += o.pot[1]; }
        k.el.style.opacity = del(l, .08, .5); k.el.style.transform = `translate(${dx}px,${dy}px) scale(${sc})`;
      });
    });
    const naj = P[3].da && vid; if (naj !== igra) { igra = naj; naj ? film.play().catch(() => {}) : film.pause(); }
    if (p > .3 && film.preload === 'none') film.preload = 'auto';
    /* konec */
    const ok = gor(del(p, .915, .95)); konec.style.visibility = ok ? 'visible' : 'hidden'; konec.style.opacity = ok; konec.style.transform = `translateY(${(1 - ok) * 40}px)`; jas.style.opacity = del(p, .9, .935);
    const on = Math.min(del(p, .1, .15), 1 - del(p, .835, .865)); nav.style.opacity = on; nav.style.visibility = on ? 'visible' : 'hidden';
    li.forEach((l, i) => { const v = del(p, P[i].a, P[i].b); l.style.setProperty('--v', v.toFixed(3)); l.classList.toggle('on', v > 0 && v < 1); });
    const tm = p > .905 ? '0' : '1'; if (hero.dataset.dark !== tm) { hero.dataset.dark = tm; V.osvezi(); }
  }

  const u = { t: 1, z: 1 }; let ura = 0;
  pripravi(); velikost();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { velikost(); nalozi(); }, 80); });
  document.fonts && document.fonts.ready.then(velikost);
  ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom bottom', onUpdate: s => p = s.progress, onRefresh: s => { p = s.progress; cur = naSlicico(p); } });
  V.viden(hero, () => vid = true, () => { vid = false; film.pause(); igra = false; }, { threshold: 0 });
  gsap.ticker.add(cas => { if (!vid) return; ura = cas; const cil = naSlicico(p); cur += (cil - cur) * (Math.abs(cil - cur) > 60 ? 1 : .2); stanje(); if (p > 0) risiSliko(); });
  /* sličice šele po prvem prikazu strani ali ob prvem drsenju */
  addEventListener('scroll', nalozi, { once: true, passive: true });
  addEventListener('load', () => setTimeout(nalozi, 1200));

  /* prvi prikaz */
  if (root.classList.contains('uvod')) {
    window.vzletStart = true; u.z = 0;
    const v = $$('h1 .v>span', t), ost = $$('.hero-t>p,.hero-t>.gumbi');
    gsap.set(v, { yPercent: 118 }); gsap.set(ost, { opacity: 0, y: 26 }); root.classList.remove('uvod');
    gsap.timeline().to(v, { yPercent: 0, duration: 1, stagger: .09, ease: 'power4.out' }, .1)
      .to(ost, { opacity: 1, y: 0, duration: .7, stagger: .08, ease: 'power3.out', clearProps: 'opacity,transform' }, .5)
      .to(u, { z: 1, duration: 1.6, ease: 'none' }, .5);
  }
})();
