/* Skupna orodja, meni, gladko drsenje, naslovi */
(function () {
  'use strict';
  const d = document, root = d.documentElement;
  const $ = (s, k) => (k || d).querySelector(s), $$ = (s, k) => [...(k || d).querySelectorAll(s)];
  const V = window.V = {
    $, $$, S: window.VZLETIO || {},
    mir: matchMedia('(prefers-reduced-motion:reduce)').matches,
    tel: matchMedia('(max-width:760px)'),
    dotik: matchMedia('(hover:none)').matches,
    omeji: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    del: (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))),
    mehko: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    mes: (a, b, t) => a + (b - a) * t
  };
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* Zanka, ki teče samo, ko je element viden */
  const STOP = {};
  V.zanka = (el, korak, prag = .25) => {
    let id = 0;
    new IntersectionObserver(([e]) => {
      id++;
      if (!e.isIntersecting) return;
      const moj = id;
      const cakaj = ms => new Promise((ok, ne) => setTimeout(() => moj === id ? ok() : ne(STOP), ms));
      (async () => { try { while (moj === id) await korak(cakaj); } catch (x) { if (x !== STOP) throw x; } })();
    }, { threshold: prag }).observe(el);
  };
  V.viden = (el, noter, ven, moznosti) => new IntersectionObserver(([e]) => e.isIntersecting ? noter && noter() : ven && ven(), moznosti || { threshold: .3 }).observe(el);
  V.enkrat = (el, f, prag = .3) => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); f(); } }, { threshold: prag }); o.observe(el); };
  V.izberi = (gumbi, izbran) => gumbi.forEach(g => g.setAttribute('aria-pressed', String(g === izbran)));

  /* Gladko drsenje */
  let lenis = null;
  if (!V.mir && window.Lenis) {
    lenis = new Lenis({ lerp: .115, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  V.lenis = lenis;
  V.zakleni = da => { lenis ? (da ? lenis.stop() : lenis.start()) : (root.style.overflow = da ? 'hidden' : ''); };

  /* Skok na sekcijo. Daljša pot: oranžen sij se razširi z mesta klika in se umakne navzgor. */
  const zamik = { postopek: () => 0, hero: () => 0 };
  const cilj = el => {
    const y = el.getBoundingClientRect().top + scrollY;
    return Math.max(0, Math.round(el.id === 'hero' ? 0 : y + (zamik[el.id] ? zamik[el.id]() : 0)));
  };
  V.skoci = el => { const y = cilj(el); lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); ScrollTrigger.update(); };
  const prehod = d.createElement('div'); prehod.className = 'prehod'; prehod.setAttribute('aria-hidden', 'true'); d.body.append(prehod);
  let vTeku = false;
  V.pojdi = (el, x = innerWidth / 2, y = innerHeight / 2) => {
    const fokus = () => { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); };
    if (V.mir) { V.skoci(el); return fokus(); }
    if (Math.abs(cilj(el) - scrollY) < innerHeight * 1.6) { lenis.scrollTo(cilj(el), { duration: 1.1 }); return fokus(); }
    if (vTeku) return; vTeku = true;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    gsap.timeline({ onComplete() { vTeku = false; prehod.style.display = 'none'; } })
      .set(prehod, { display: 'block' })
      .fromTo(prehod, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)`, duration: .5, ease: 'power3.inOut' })
      .add(() => { V.skoci(el); fokus(); })
      .fromTo(prehod, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: .6, ease: 'power4.inOut', immediateRender: false }, '+=.06');
  };
  d.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const el = d.getElementById(a.hash.slice(1)); if (!el) return;
    e.preventDefault(); zapri();
    if (location.hash !== a.hash) history.pushState(null, '', a.hash);
    const tipk = !e.clientX && !e.clientY;
    V.pojdi(el, tipk ? undefined : e.clientX, tipk ? undefined : e.clientY);
  });

  /* Meni */
  const nav = $('#nav'), mob = $('#mob'), bur = $('.burger'), povezave = $$('nav a', nav);
  function zapri() { if (mob.hidden) return; mob.hidden = true; bur.setAttribute('aria-expanded', 'false'); bur.setAttribute('aria-label', 'Menü öffnen'); V.zakleni(false); osvezi(); }
  bur.onclick = () => {
    if (!mob.hidden) return zapri();
    mob.hidden = false; bur.setAttribute('aria-expanded', 'true'); bur.setAttribute('aria-label', 'Menü schließen'); V.zakleni(true); osvezi();
    if (!V.mir) gsap.from(mob.children, { x: -40, opacity: 0, duration: .5, stagger: .045, ease: 'power3.out', clearProps: 'all' });
  };
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && !mob.hidden) { zapri(); bur.focus(); } });
  matchMedia('(min-width:1181px)').addEventListener('change', zapri);
  /* Rezultati: skriti, dokler jih v podatki.js ne vklopite */
  if (V.S.pokaziRezultate) { $('#rezultati').hidden = false; $$('a[href="#rezultati"]').forEach(a => a.hidden = false); }
  const sekcije = $$('main>section[id]:not([hidden])'), vse = [...sekcije, $('.noga')];
  function osvezi() {
    const y = 42, h = innerHeight;
    let pod = null; vse.forEach(s => { if (s.getBoundingClientRect().top <= y) pod = s; });
    const temno = mob.hidden && !!pod && 'dark' in pod.dataset && pod.dataset.dark !== '0';
    nav.classList.toggle('temna', temno);
    nav.classList.toggle('plava', scrollY > 40 && mob.hidden);
    nav.style.setProperty('--np', V.omeji(scrollY / Math.max(1, root.scrollHeight - h)).toFixed(4));
    let tu = ''; sekcije.forEach(s => { if (s.getBoundingClientRect().top < h * .45) tu = s.id; });
    povezave.forEach(a => a.hash === '#' + tu ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  V.osvezi = osvezi;
  addEventListener('scroll', osvezi, { passive: true }); addEventListener('resize', osvezi); osvezi();

  /* Naslovi: besede se dvignejo iz črte */
  if (!V.mir) $$('.crke').forEach(h => {
    const besede = h.textContent.trim().split(/ +/);
    h.innerHTML = besede.map(b => `<span class="be"><span>${b}</span></span>`).join(' ');
    const s = $$('.be>span', h); gsap.set(s, { yPercent: 125, rotate: 7, transformOrigin: '0% 100%' });
    V.enkrat(h, () => gsap.to(s, { yPercent: 0, rotate: 0, duration: 1, stagger: .07, ease: 'power4.out' }), .2);
  });

  /* Prihod kartic. Razred doda šele skripta, zato je brez nje vse vidno. */
  V.prihod = (els, razred = '', zam = 80) => {
    if (V.mir) return;
    const o = new IntersectionObserver(v => { v.filter(e => e.isIntersecting).forEach((e, i) => { o.unobserve(e.target); setTimeout(() => e.target.classList.add('tu'), i * zam); }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(e => { e.classList.add('dv'); razred && e.classList.add(razred); o.observe(e); });
  };
})();
