/* Osem kartic, vsaka s svojo animacijo */
(function () {
  'use strict';
  const { $, $$, mir, zanka } = V;
  const naj = (el, f) => { if (!V.dotik) el.addEventListener('pointerenter', f); };
  V.prihod($$('.bento>.b'), '', 90);
  $$('.bento>.b').forEach((b, i) => !mir && b.classList.add(['dv-l', 'dv-d', '', '', 'dv-d', 'dv-l', '', ''][i] || 'dv'));

  /* Spletne strani: kazalec sestavi stran in klikne gumb */
  {
    const k = $('.b-web'), q = s => $(s, k), kaz = q('.kaz'), plt = q('.plt'), sest = q('.sest');
    if (mir) gsap.set(q('.uspeh'), { opacity: 1 });
    else {
      let tl;
      const na = el => { const a = el.getBoundingClientRect(), b = sest.getBoundingClientRect(), m = b.width / sest.offsetWidth || 1; return [(a.left - b.left + a.width * .5) / m, (a.top - b.top + a.height * .55) / m]; };
      const zgradi = () => {
        tl && tl.kill();
        const kosi = ['.k-nav', '.k-sl', '.k-n', '.k-g', '.k-c1', '.k-c2', '.k-c3'].map(q);
        gsap.set(kosi, { clearProps: 'all' }); gsap.set([kaz, q('.uspeh')], { clearProps: 'all' });
        const T = Object.fromEntries(['.k-nav', '.k-sl', '.k-g', '.k-c1', '.k-c2', '.k-c3'].map(s => [s, na(q(s))]));
        const W = sest.offsetWidth, H = sest.offsetHeight, nesi = (s, od, t, r) => {
          const [x, y] = T[s];
          tl.set(q(s), { opacity: 1 }, t).fromTo(q(s), { x: od[0] * W, y: od[1] * H, rotate: r, scale: 1.06 }, { x: 0, y: 0, rotate: 0, scale: 1, duration: .75, ease: 'power3.inOut' }, t)
            .fromTo(kaz, { x: x + od[0] * W, y: y + od[1] * H }, { x, y, duration: .75, ease: 'power3.inOut', immediateRender: false }, t);
        };
        tl = gsap.timeline({ repeat: -1, repeatDelay: .3, paused: true });
        tl.set(kosi, { opacity: 0 }, 0).set(q('.uspeh'), { opacity: 0 }, 0).to(kaz, { opacity: 1, duration: .2 }, .1);
        nesi('.k-sl', [.9, .2], .2, 9); nesi('.k-nav', [-.5, -.55], 1.05, -5);
        tl.set(q('.k-n'), { opacity: 1 }, 1.9).from($$('.k-n u', k), { scaleX: 0, transformOrigin: '0 50%', duration: .6, stagger: .14, ease: 'power3.out' }, 1.9);
        nesi('.k-c3', [.35, .7], 2.2, 14); nesi('.k-c1', [-.4, .6], 2.95, -12); nesi('.k-c2', [0, .75], 3.7, 6); nesi('.k-g', [.6, .4], 4.45, 0);
        tl.to(q('.k-g'), { scale: .9, duration: .1, yoyo: true, repeat: 1 }, 5.45).to(kaz, { scale: .82, duration: .1, yoyo: true, repeat: 1 }, 5.45)
          .fromTo(q('.uspeh'), { opacity: 0, y: 26, scale: .8 }, { opacity: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(1.8)' }, 5.65)
          .to(kaz, { opacity: 0, x: '+=60', y: '+=70', duration: .5 }, 6.2)
          .to(q('.uspeh'), { opacity: 0, y: -16, duration: .35 }, 8.6)
          .to(kosi, { y: H * .25, opacity: 0, duration: .5, stagger: .05, ease: 'power2.in' }, 8.7);
      };
      let vid = false, w = 0;
      V.viden(plt, () => { vid = true; if (sest.offsetWidth !== w) { w = sest.offsetWidth; zgradi(); } tl.play(); }, () => { vid = false; tl && tl.pause(); }, { threshold: .15 });
      let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { if (sest.offsetWidth === w) return; w = sest.offsetWidth; zgradi(); vid && tl.play(); }, 200); });
      naj(k, () => tl && tl.time() > 6.2 && tl.restart());
    }
  }

  /* AI oglasi */
  {
    const k = $('.b-ogl'), g = $$('.ogl-z button', k), p = $('.ogl-p', k), gr = $('.ogl-g', k);
    const O = [
      ['<small>Gesponsert · ihre-firma.de</small><b>Ihr Angebot in einem Satz</b>Was Sie tun, für wen und wie man Sie erreicht.', [22, 30, 28, 45, 52, 70, 88]],
      ['<div class="fo"><img src="../assets/img/s-obala.webp" alt="" width="360" height="360"><p><small>Gesponsert</small><b>Ein Bild, das den Blick stoppt</b>Und ein Knopf, der auf die richtige Unterseite führt.</p></div>', [18, 40, 36, 58, 74, 69, 95]],
      ['<div class="fo"><img src="../assets/img/s-barva.webp" alt="" width="360" height="360"><p><small>Kurzvideo, 12 s</small><b>Die Geschichte in der ersten Sekunde</b>Eine kurze Einstellung, eine Botschaft.</p></div>', [12, 16, 48, 40, 66, 92, 80]]
    ];
    gr.innerHTML = '<i></i>'.repeat(7); const s = $$('i', gr);
    let n = 0, rocno = false;
    const kazi = i => { n = i; V.izberi(g, g[i]); p.innerHTML = O[i][0]; s.forEach((b, j) => { b.style.transitionDelay = j * 45 + 'ms'; b.style.transform = `scaleY(${O[i][1][j] / 100})`; }); if (!mir) gsap.from(p.children, { y: 16, opacity: 0, duration: .45, ease: 'power3.out', clearProps: 'all' }); };
    p.innerHTML = O[0][0]; if (mir) kazi(0); p.setAttribute('aria-live', 'off');
    g.forEach((b, i) => b.onclick = () => { rocno = true; p.setAttribute('aria-live', 'polite'); kazi(i); });
    if (!mir) zanka(k, async c => { await c(300); kazi(rocno ? n : n); await c(4200); if (!rocno) kazi((n + 1) % 3); else await c(1e6); });
    naj(k, () => { s.forEach(b => { b.style.transitionDelay = '0ms'; b.style.transform = 'scaleY(.12)'; }); setTimeout(() => s.forEach((b, j) => { b.style.transitionDelay = j * 45 + 'ms'; b.style.transform = `scaleY(${O[n][1][j] / 100})`; }), 220); });
  }

  /* SEO: iskanje in vzpon z zadnjega na prvo mesto */
  {
    const k = $('.b-seo'), v = $('.isk span', k), li = $$('li', k), jaz = li[4], VR = 30, iskanja = ['ihre Dienstleistung in der Nähe', 'bester Anbieter', 'wer kann mir helfen'];
    li.forEach((l, i) => gsap.set(l, { y: i * VR }));
    let n = 0;
    if (mir) { v.textContent = iskanja[0]; gsap.set(jaz, { y: 0 }); li.slice(0, 4).forEach((l, i) => gsap.set(l, { y: (i + 1) * VR })); }
    else zanka(k, async c => {
      li.forEach((l, i) => gsap.to(l, { y: i * VR, duration: .5, ease: 'power2.inOut' })); v.textContent = '';
      for (const z of iskanja[n++ % 3]) { v.textContent += z; await c(55); }
      await c(500);
      for (let m = 3; m >= 0; m--) { gsap.to(jaz, { y: m * VR, duration: .55, ease: 'back.out(1.6)' }); gsap.to(li[m], { y: (m + 1) * VR, duration: .55, ease: 'power3.out' }); await c(m ? 520 : 0); }
      gsap.fromTo(jaz, { scale: 1 }, { scale: 1.035, duration: .22, yoyo: true, repeat: 1, delay: .5 });
      await c(3400);
    });
  }

  /* AI video: predvajalnik s kadri */
  {
    const k = $('.b-vid'), v = $('video', k), pr = $('.vid-p', k), kd = $('.vid-k', k), K = [['Küste', 'obala'], ['Farbe', 'barva'], ['Gipfel', 'oblaki']];
    kd.innerHTML = K.map(([i, f]) => `<button type="button" aria-label="Einstellung ${i}" data-bg="../assets/img/s-${f}.webp"></button>`).join('');
    const b = $$('button', kd); let ustavil = false;
    const naloz = () => b.forEach(x => x.style.backgroundImage = `url(${x.dataset.bg})`);
    const stanje = () => { pr.classList.toggle('gre', !v.paused); pr.setAttribute('aria-label', v.paused ? 'Abspielen' : 'Pause'); };
    const slika = () => { const d = v.duration || 13, i = Math.min(2, Math.floor(v.currentTime / d * 3)); b.forEach((x, j) => { x.classList.toggle('on', i === j); x.style.setProperty('--v', j < i ? 1 : j > i ? 0 : v.currentTime / d * 3 - i); }); };
    v.addEventListener('play', stanje); v.addEventListener('pause', stanje); v.addEventListener('timeupdate', slika);
    pr.onclick = () => { ustavil = !v.paused; v.paused ? v.play().catch(() => {}) : v.pause(); };
    b.forEach((x, i) => x.onclick = () => { const t = () => { v.currentTime = v.duration / 3 * i + .05; slika(); }; v.readyState ? t() : (v.addEventListener('loadedmetadata', t, { once: true }), v.load()); if (!mir) v.play().catch(() => {}); ustavil = false; });
    V.enkrat(k, naloz, .01);
    /* posnetek pripravi vnaprej, da prvi play ne zatakne drsenja */
    if (!mir) { const o = new IntersectionObserver(e => { if (!e.some(x => x.isIntersecting)) return; o.disconnect(); v.preload = 'auto'; v.load(); }, { rootMargin: '180% 0px' }); o.observe(k); }
    V.viden(k, () => { if (!mir && !ustavil) v.play().catch(() => {}); }, () => v.pause(), { threshold: .3 });
  }

  /* AI asistent: tri vprašanja, koledar se posodobi */
  {
    const k = $('.b-ai'), g = $$('.vpr button', k), kl = $('.klep', k), td = $('.tedn', k);
    const DN = ['Mo', 'Di', 'Mi', 'Do', 'Fr'], U = ['9', '11', '13'], Z = ['00', '01', '10', '12', '20', '21', '31', '32', '42', '02'];
    td.innerHTML = DN.map((d, i) => `<div>${d}${U.map((u, j) => `<i class="${Z.includes('' + i + j) ? 'z' : ''}" data-t="${i}${j}">${u}</i>`).join('')}</div>`).join('');
    const R = [
      [['s', 'Guten Tag, haben Sie diese Woche noch einen Termin frei?'], ['a', 'Guten Tag! Frei ist Donnerstag um 9:00 und Freitag um 11:00 Uhr.'], ['s', 'Donnerstag wäre super.'], ['a', 'Notiert, Donnerstag um 9:00 Uhr. Die Bestätigung kommt per SMS.', '30']],
      [['s', 'Was kostet das?'], ['a', 'Das hängt vom Umfang ab. In einem kurzen Gespräch erhalten Sie den genauen Preis, bevor wir beginnen.'], ['s', 'Gut. Wann kann ich kommen?'], ['a', 'Mittwoch um 13:00 Uhr. Der Termin steht im Kalender.', '22']],
      [['s', 'Donnerstag kann ich nicht. Kann ich verschieben?'], ['a', 'Natürlich. Freitag um 11:00 Uhr ist noch frei.'], ['s', 'Freitag passt.'], ['a', 'Verschoben auf Freitag um 11:00 Uhr. Bis dann.', '41']]
    ];
    const oznaci = t => $$('i', td).forEach(i => i.classList.toggle('on', i.dataset.t === t));
    const mehur = ([kdo, t]) => { const p = document.createElement('p'); p.className = kdo; p.textContent = t; kl.append(p); return p; };
    const takoj = i => { V.izberi(g, g[i]); kl.innerHTML = ''; R[i].forEach(mehur); oznaci(R[i][3][2]); };
    let n = 0, zah = null;
    kl.setAttribute('aria-live', 'off');
    if (mir) { takoj(0); g.forEach((b, i) => b.onclick = () => takoj(i)); }
    else {
      let c2 = 0;
      const odigraj = async (i, c) => {
        const moj = ++c2; V.izberi(g, g[i]); kl.innerHTML = ''; oznaci(i === 2 ? '30' : '');
        const w = async ms => { await c(ms); if (moj !== c2) throw 'nov'; };
        for (const r of R[i]) {
          if (r[0] === 'a') { const p = document.createElement('p'); p.className = 'a'; p.innerHTML = '<span class="pise"><i></i><i></i><i></i></span>'; kl.append(p); gsap.from(p, { scale: .6, opacity: 0, transformOrigin: '100% 100%', duration: .3 }); await w(850); p.textContent = r[1]; if (r[2]) oznaci(r[2]); }
          else gsap.from(mehur(r), { x: -30, opacity: 0, duration: .45, ease: 'power3.out' });
          await w(r[0] === 'a' ? 1500 : 800);
        }
      };
      const prosto = ms => new Promise(r => setTimeout(r, ms));
      g.forEach((b, i) => b.onclick = () => { zah = i; kl.setAttribute('aria-live', 'polite'); odigraj(i, prosto).catch(x => { if (x !== 'nov') throw x; }); });
      zanka($('.ai', k), async c => { if (zah !== null) return await c(1e8); try { await odigraj(n++ % 3, c); await c(2600); } catch (x) { if (x === 'nov') return await c(1e8); throw x; } }, .3);
    }
  }

  /* Družbena omrežja: mesec se napolni z objavami */
  {
    const k = $('.b-omr'), o = $('.omr', k); o.innerHTML = '<i></i>'.repeat(28); const c = $$('i', o);
    const V2 = [[1, 'obala'], [3, 'o'], [5, 'barva'], [8, 'oblike'], [10, 'a'], [12, 'oblaki'], [15, 'n'], [17, 'soba'], [19, 'o'], [22, 'obala'], [24, 'oblike'], [26, 'a']];
    const barva = { o: 'var(--o)', a: 'var(--o2)', n: 'var(--ink)' };
    const daj = ([i, v]) => { c[i].style.background = barva[v] || `url(../assets/img/s-${v}.webp) center/cover`; };
    if (mir) V2.forEach(daj);
    else {
      zanka(k, async w => {
        c.forEach(x => x.style.background = '');
        for (const v of V2) { daj(v); gsap.fromTo(c[v[0]], { scale: .2, rotate: -20 }, { scale: 1, rotate: 0, duration: .5, ease: 'back.out(2)' }); await w(230); }
        await w(3200); gsap.to(V2.map(v => c[v[0]]), { scale: 0, duration: .3, stagger: .03, onComplete() { gsap.set(c, { clearProps: 'all' }); } }); await w(900);
      });
      naj(k, () => gsap.fromTo(c, { y: 0 }, { y: -8, duration: .22, yoyo: true, repeat: 1, stagger: { each: .012, from: 'start' } }));
    }
  }

  /* CRM: povpraševanja potujejo skozi korake */
  {
    const k = $('.b-crm'), o = $('.crm', k), st = $$(':scope>div', o), L = [['Anna K.', 'neue Frage'], ['Max P.', 'Terminanfrage'], ['Eva Z.', 'Bestellung'], ['Lukas R.', 'ponudba'], ['Maja S.', 'posvet']];
    let n = 0; const mesto = i => ({ x: st[i].offsetLeft, y: st[i].offsetTop });
    const nov = i => { const e = document.createElement('div'), l = L[n++ % L.length]; e.className = 'kr'; e.innerHTML = `${l[0]}<span>${l[1]}</span>`; o.append(e); e.i = i; gsap.set(e, mesto(i)); e.classList.toggle('g', i === 3); return e; };
    let kr = [3, 1, 0].map(nov);
    addEventListener('resize', () => kr.forEach(e => gsap.set(e, mesto(e.i))));
    if (!mir) {
      let dela = false;
      const premik = () => { if (dela) return; dela = true; setTimeout(() => dela = false, 900);
        kr.slice().forEach((e, j) => {
          if (e.i === 3) { kr = kr.filter(x => x !== e); gsap.to(e, { y: '-=60', opacity: 0, duration: .5, ease: 'power2.in', onComplete: () => e.remove() }); return; }
          e.i++; gsap.to(e, { ...mesto(e.i), rotate: 0, duration: .8, delay: j * .06, ease: 'power3.inOut', keyframes: undefined, onComplete: () => e.classList.toggle('g', e.i === 3) }); gsap.fromTo(e, { rotate: 0 }, { rotate: 4, duration: .35, yoyo: true, repeat: 1 });
        });
        if (!kr.some(e => e.i === 0) && kr.length < 3) { const e = nov(0); gsap.from(e, { x: '-=40', opacity: 0, duration: .5, delay: .5, ease: 'power3.out' }); kr.push(e); }
      };
      zanka(k, async c => { await c(1900); premik(); });
      naj(k, premik);
    }
  }

  /* Aplikacija: tri delujoči zasloni */
  {
    const k = $('.b-app'), e = $('.ekr', k), g = $$('.tab button', k), Z = [
      '<b>Guten Tag, Eva</b><div>Ihr Termin<span>Do, 9:00</span></div><div>Punkte<span>72</span></div>',
      '<b>Bestellungen</b><div>Bestellung 214<span>unterwegs</span></div><div>Bestellung 209<span>abgeholt</span></div>',
      '<b>Treuepunkte</b><div class="kol"><span>72</span></div>'
    ];
    let n = 0, rocno = false;
    const kazi = i => { const smer = i >= n ? 1 : -1; n = i; V.izberi(g, g[i]); e.innerHTML = Z[i]; if (!mir) gsap.from(e.children, { x: 36 * smer, opacity: 0, duration: .45, stagger: .06, ease: 'power3.out', clearProps: 'all' }); };
    e.innerHTML = Z[0]; g.forEach((b, i) => b.onclick = () => { rocno = true; kazi(i); });
    if (!mir) zanka(k, async c => { await c(3000); rocno ? await c(1e8) : kazi((n + 1) % 3); });
  }
})();
