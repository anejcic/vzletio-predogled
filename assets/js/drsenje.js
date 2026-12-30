/* Postopek: svetla točka se dviga po poti od pogovora do objave */
(function () {
  'use strict';
  const { $, $$, mir, del, mes } = V;

  /* ---------- POSTOPEK: točka riše pot od spodaj navzgor ---------- */
  (function () {
    const s = $('#postopek'), o = $('.pot-o'), sv = $('.svet'), svg = $('.pot-s'), [gp, rp] = $$('path', svg), as = $('.letalec'), fz = $$('.fz', s), nas = $('.pot-n'), zv = $('.nebo i');
    const barva = gsap.utils.interpolate(['#F7F6F2', '#F7F6F2', '#FFE0BF', '#FF9A5C', '#E2551F', '#3b1a19', '#121218', '#121218']), crta = gsap.utils.interpolate(['#FF5722', '#FF5722', '#F7F6F2', '#FFAA45']);
    let LW = 0, W, H, SV, tab = [], L, p = 0, pre = 0, gor, vid = false;
    const vod = v => { gp.setAttribute('d', v); rp.setAttribute('d', v); L = rp.getTotalLength(); rp.style.strokeDasharray = L; tab = []; for (let i = 0; i <= 240; i++) { const t = rp.getPointAtLength(L * i / 240); tab.push([t.y, L * i / 240, t.x]); } };
    const priY = y => { let a = 0, b = 240; const pada = tab[0][0] > tab[240][0]; while (b - a > 1) { const m = a + b >> 1; (pada ? tab[m][0] > y : tab[m][0] < y) ? a = m : b = m; } const t = del(y, Math.min(tab[a][0], tab[b][0]), Math.max(tab[a][0], tab[b][0])), k = tab[b][0] > tab[a][0] ? t : 1 - t; return [mes(tab[a][1], tab[b][1], k), mes(tab[a][2], tab[b][2], k)]; };
    function postavi() {
      gor = !mir && matchMedia('(min-width:981px) and (min-height:560px)').matches; s.classList.toggle('gor', gor);
      [sv, as, ...fz, nas].forEach(e => e.removeAttribute('style'));
      W = sv.clientWidth; H = o.clientHeight; LW = as.offsetWidth;
      if (gor) {
        const K = .8 * H; SV = 3 * K + H * 1.02; sv.style.height = SV + 'px';
        const cy = i => SV - H * .53 - i * K, LX = [.045, .6, .07, .59];
        fz.forEach((e, i) => { e.style.left = LX[i] * W + 'px'; e.style.top = cy(i) - e.offsetHeight / 2 + 'px'; });
        nas.style.left = W * .56 + 'px'; nas.style.top = cy(0) - nas.offsetHeight / 2 - H * .14 + 'px';
        const px = [.47, .4, .6, .42].map(v => v * W), py = [0, 1, 2, 3].map(cy);
        let d = `M${px[0] - W * .06} ${SV + 40}C${px[0] - W * .06} ${SV - H * .2} ${px[0]} ${py[0] + H * .3} ${px[0]} ${py[0]}`;
        for (let i = 1; i < 4; i++) { const h = (py[i - 1] - py[i]) * .5; d += `C${px[i - 1]} ${py[i - 1] - h} ${px[i]} ${py[i] + h} ${px[i]} ${py[i]}`; }
        d += `C${px[3]} ${py[3] - H * .25} ${px[3] + W * .06} ${-H * .1} ${px[3] + W * .1} ${-H * .3}`;
        svg.setAttribute('viewBox', `0 0 ${W} ${SV}`); vod(d);
      } else {
        o.style.background = ''; o.style.clipPath = ''; SV = sv.offsetHeight; svg.setAttribute('viewBox', `0 0 ${W} ${SV}`);
        const x = matchMedia('(max-width:760px)').matches ? 8 : 26, a = fz[0].offsetTop + 10, z = SV - 20; let d = `M${x} ${a}`; const n = 7; for (let i = 1; i <= n; i++) { const y = a + (z - a) * i / n, y0 = a + (z - a) * (i - 1) / n, q = (i % 2 ? 1 : -1) * 13; d += `C${x + q} ${y0 + (y - y0) * .35} ${x + q} ${y0 + (y - y0) * .65} ${x} ${y}`; }
        vod(d);
      }
      risi();
    }
    function risi() {
      if (mir) { rp.style.strokeDashoffset = 0; fz.forEach(e => e.classList.add('on')); as.style.display = 'none'; return; }
      if (gor) {
        const kam = -(SV - H) * (1 - p); sv.style.transform = `translateY(${kam}px)`;
        const y = -kam + H * (.56 + (1 - pre) * .6), [l, x] = priY(y); rp.style.strokeDashoffset = L - l;
        as.style.transform = `translate(${x - LW / 2}px,${y - LW / 2}px)`;
        o.style.background = barva(p); rp.style.stroke = crta(p); zv.style.opacity = del(p, .66, .9);
        o.style.clipPath = pre < 1 ? `polygon(0 ${((1 - pre) * 17).toFixed(2)}vh,100% 0,100% 100%,0 100%)` : '';
        const temno = p > .58 ? '1' : '0'; if (s.dataset.dark !== temno) { s.dataset.dark = temno; V.osvezi(); }
        fz.forEach(e => { const r = e.offsetTop + e.offsetHeight / 2 + kam; if (r > H * .02 && r < H * 1.3) e.classList.add('on'); });
      } else {
        const r = sv.getBoundingClientRect(), y = V.omeji(innerHeight * .6 - r.top, tab[0][0], tab[240][0]), [l, x] = priY(y); rp.style.strokeDashoffset = L - l;
        as.style.transform = `translate(${x - LW / 2}px,${y - LW / 2}px)`; as.style.opacity = y > tab[0][0] && y < tab[240][0] ? 1 : 0;
        fz.forEach(e => e.getBoundingClientRect().top < innerHeight * .75 && e.classList.add('on')); s.dataset.dark = r.top + SV * .62 < 40 ? '1' : '0';
      }
    }
    postavi(); let rt, sw = innerWidth; addEventListener('resize', () => { if (innerWidth === sw && !gor) return; sw = innerWidth; clearTimeout(rt); rt = setTimeout(() => { postavi(); ScrollTrigger.refresh(); }, 120); });
    document.fonts && document.fonts.ready.then(() => { postavi(); ScrollTrigger.refresh(); });
    if (mir) return;
    ScrollTrigger.create({ trigger: s, start: 'top bottom', end: 'top top', onUpdate: t => { pre = t.progress; risi(); }, onRefresh: t => { pre = t.progress; risi(); } });
    ScrollTrigger.create({ trigger: s, start: 'top top', end: 'bottom bottom', onUpdate: t => { p = t.progress; risi(); }, onRefresh: t => { p = t.progress; risi(); } });
    ScrollTrigger.create({ trigger: s, start: 'top bottom', end: 'bottom top', onUpdate: () => gor || risi() });
  })();

  /* ---------- Rahel zamik sijaja ---------- */
  if (!mir) {
    gsap.fromTo('.sij', { yPercent: 26 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#kontakt', start: 'top bottom', end: 'top top', scrub: true } });
  }

  /* Povezava z #sekcijo ob odprtju strani */
  addEventListener('load', () => { ScrollTrigger.refresh(); V.osvezi(); const e = location.hash && document.getElementById(location.hash.slice(1)); if (e) { V.skoci(e); setTimeout(() => V.skoci(e), 350); } });
})();
