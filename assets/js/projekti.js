/* Galerija: pravi projekti najprej, demo označeni; filter po vrsti strani, predogled v gibanju, živa stran v oknu */
(function () {
  'use strict';
  const { $, $$, S, mir } = V, dotik = !matchMedia('(hover:hover) and (pointer:fine)').matches;
  const ezh = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const VEN = 'cubic-bezier(.23,1,.32,1)', SEM = 'cubic-bezier(.77,0,.175,1)', PRED = 'cubic-bezier(.32,.72,0,1)';

  /* Preklopnik: izbrani gumb je izrezan iz druge plasti, zato barva besedila teče z njim */
  const zavihki = zav => {
    const g = $$(':scope>button', zav), z = document.createElement('div');
    z.className = zav.className + ' zav-z brez'; z.setAttribute('aria-hidden', 'true'); z.innerHTML = g.map(b => `<span>${b.innerHTML}</span>`).join(''); zav.append(z);
    const postavi = () => { const b = g.find(x => x.getAttribute('aria-pressed') === 'true'); if (!b || !zav.offsetWidth) return; z.style.clipPath = `inset(${b.offsetTop}px ${zav.offsetWidth - b.offsetLeft - b.offsetWidth}px ${zav.offsetHeight - b.offsetTop - b.offsetHeight}px ${b.offsetLeft}px round 13px)`; };
    const brez = () => { z.classList.add('brez'); postavi(); z.offsetWidth; requestAnimationFrame(() => z.classList.remove('brez')); };
    new ResizeObserver(brez).observe(zav); document.fonts && document.fonts.ready.then(brez);
    return (i, takoj) => { V.izberi(g, g[i]); takoj ? brez() : postavi(); };
  };

  const DEMO = [
    { s: 'premik', ime: 'Premik', kaj: 'prevozniško podjetje', kat: 'Landing Page', k: '#F5B800', t: '#141416', b: 'Obiskovalec z drsenjem spremlja en sam zabojnik: z dvorišča na tovornjak, po cesti na ladjo in v zrak. Potem si izračuna svoj prevoz.', d: ['Celotna pot v 3D', 'Izračun cene s polnjenjem prikolice', 'Sledenje pošiljki po številki'] },
    { s: 'barber', ime: 'Barber', kaj: 'brivnica', kat: 'One Page', k: '#9CCDB9', t: '#0E2A24', b: 'Z drsenjem stopite s ceste skozi vrata do stola. Račun si natipkate na stari blagajni, ki ga sproti natisne.', d: ['Sprehod s ceste do stola', 'Blagajna, ki sešteje ceno in čas', 'Čakalna vrsta in izbira ure'] },
    { s: 'gladina', ime: 'Gladina', kaj: 'gradnja bazenov', kat: 'One Page', k: '#7CC7C3', t: '#07323A', b: 'Travnik se med drsenjem spremeni v osvetljen bazen. Nato obiskovalec sestavi svojega in takoj vidi okvirno ceno.', d: ['Gradnja bazena z drsenjem', 'Risba in cena po meri', 'Voda, ki se odzove na prst'] },
    { s: 'burja', ime: 'Burja', kaj: 'smučarska očala', kat: 'Microsite', k: '#2310D8', t: '#FFFFFF', b: 'Očala se obrnejo in skoznje vstopite na ledenik, kjer smučar sledi vaši miški. Potem si sestavite svoja.', d: ['Vstop skozi očala v 3D', 'Preizkus stekel v megli in soncu', 'Sestavljanje s košarico'] },
    { s: 'pramen', ime: 'Pramen', kaj: 'frizerski salon', kat: 'One Page', k: '#E9B4B9', t: '#4A0716', b: 'Obiskovalec prebarva lase na svoji sliki, sestavi obisk z znano ceno in se naroči k izbranemu frizerju. Z barvo las se prebarva cela stran.', d: ['Poskus barve na svoji sliki','Naročanje in koledar','Cenik, trgovina in darilni bon'] },
    { s: 'macesen', ime: 'Macesen', kaj: 'hiša ob jezeru za oddih', kat: 'Microsite', k: '#C7D5DA', t: '#17262C', b: 'Gost hiši dvigne streho, pogleda tloris in se sprehodi po osmih prostorih, še preden rezervira.', d: ['Sprehod po prostorih v vse smeri', '3D-model s tlorisom obeh etaž', 'Izbira noči z izračunom cene'] },
    { s: 'kepa', ime: 'Kepa', kaj: 'keramični atelje', kat: 'One Page', k: '#F5CDBE', t: '#10208F', b: 'Polica z izdelki, ki jih lahko premikate, in lončarsko vreteno, na katerem si kupec sam oblikuje vazo.', d: ['Oblikovanje vaze z izračunom cene', 'Prijava na tečaj s prostimi mesti', 'Vse na eni strani'] },
    { s: 'osoje', ime: 'Osoje', kaj: 'vinska klet', kat: 'One Page', k: '#23281C', t: '#EADFCF', b: 'Mirna stran v tempu vinograda. Slike stojijo, besedilo teče mimo njih.', d: ['Primerjava dveh vin', 'Koledar opravil v vinogradu', 'Rezervacija degustacije'] },
    { s: 'lesena', ime: 'Lesena', kaj: 'spletna trgovina s pohištvom', kat: 'Multi Page', k: '#DDE3DE', t: '#17392F', b: 'Prava mala trgovina: šest izdelkov, vsak s svojo stranjo, košarica in blagajna.', d: ['Enajst povezanih podstrani', 'Košarica z razveljavitvijo', 'Mere na sliki izdelka'] },
    { s: 'budilka', ime: 'Budilka', kaj: 'naročnina na kavo', kat: 'Landing Page', k: '#FFC61A', t: '#1B1F8A', b: 'Ena stran, en cilj: naročilo. Kupec v treh dotikih izve, koliko kave potrebuje.', d: ['Izračun naročnine po skodelicah', 'Gumb za naročilo vedno na dosegu', 'Ura, ki kaže pravi čas'] },
    { s: 'smaragd', ime: 'Smaragd', kaj: 'koktajl bar', kat: 'One Page', k: '#00704A', t: '#FFFFFF', b: 'Gost pove, kako je, in stran mu pokaže pijačo. Potem sestavi krog in si rezervira mizo.', d: ['Pijača po razpoloženju', 'Karta z okusi, močjo in cenami', 'Rezervacija mize s krogom pijač'] },
    { s: 'zaliv', ime: 'Hotel Zaliv', kaj: 'hotel ob morju', kat: 'Multi Page', k: '#FBE9C6', t: '#8E2514', b: 'Hotelska stran s sobami, kuhinjo, zemljevidom okolice in rezervacijo, ki si zapomni izbrane datume.', d: ['Rezervacija v treh korakih', 'Zemljevid s potmi in časi hoje', 'Razglednica za gosta'] },
    { s: 'topla-hisa', ime: 'Topla hiša', kaj: 'toplotne črpalke', kat: 'Landing Page', k: '#2A1463', t: '#FFD9C2', b: 'Obiskovalec s prstom odkrije, kje hiša izgublja toploto, nato pa izračuna svoj strošek.', d: ['Drsnik s toplotno sliko', 'Izračun prihranka', 'Povpraševanje v štirih korakih'] },
    { s: 'odmev', ime: 'Odmev', kaj: 'prenosni zvočnik', kat: 'Microsite', k: '#DCCFF4', t: '#5A0F12', b: 'Predstavitev enega izdelka, ki jo tudi slišite. Z gumbom raste glasnost, z njo pa naslov.', d: ['Glasnost, ki spreminja stran', 'Tri barve izdelka', 'Zvočnik, razstavljen na dele'] }
  ].map(p => ({ ...p, demo: true, url: `demo/${p.s}/`, slika: `assets/projekti/${p.s}.webp`, mala: `assets/projekti/${p.s}-m.webp`, telefon: `assets/projekti/${p.s}-tel.webp`, video: `assets/projekti/${p.s}.mp4` }));
  const PRAVI = (S.projekti || []).map(p => ({ ime: p.ime, kaj: p.kaj, kat: p.vrsta, k: p.barva || '#E4E1D7', t: p.pisava || '#17171C', b: p.opis || '', d: p.tocke || [], url: p.url, slika: p.slika, mala: p.slika, telefon: p.telefon, video: p.video }));
  const P = [...PRAVI, ...DEMO];
  const OPIS = Object.fromEntries([['Vse', 'Štiri vrste strani. Izberite eno in poglejte, čemu služi.'], ['One Page', 'Vse na eni strani. Za obrtnika, atelje ali lokal z jasno ponudbo.'], ['Multi Page', 'Več podstrani. Za trgovino, hotel ali podjetje z več storitvami.'], ['Landing Page', 'Ena stran z enim ciljem. Za oglas, ki mora pripeljati naročilo.'], ['Microsite', 'Majhna stran za en dogodek ali en izdelek.']]);
  if (PRAVI.length) $('#pr-uvod').textContent = 'Najprej strani naših strank, za njimi demo projekti za izmišljena podjetja. Vse zares delujejo.';

  const gal = $('.gal'), stevec = $('#pr-stevec');
  P.forEach(p => {
    const a = document.createElement('a'); a.className = 'pk'; a.href = p.url; p.el = a; if (!p.demo) { a.target = '_blank'; a.rel = 'noopener'; }
    a.style.setProperty('--k', p.k); a.style.setProperty('--kt', p.t);
    a.innerHTML = `<span class="pk-s"><img src="${ezh(p.mala)}" srcset="${ezh(p.mala)} 800w, ${ezh(p.slika)} 1440w" sizes="(max-width:760px) 92vw, 50vw" alt="Spletna stran ${ezh(p.ime)}" width="1440" height="900" loading="lazy" decoding="async"></span><span class="pk-i"><b>${ezh(p.ime)}</b><span class="pk-v">${ezh(p.kat)}, ${ezh(p.kaj)}</span><span class="demo${p.demo ? '' : ' nas'}">${p.demo ? 'Demo projekt' : 'Naša stranka'}</span><span class="pk-b">${ezh(p.b)}</span>${p.telefon ? `<span class="pk-t"><img src="${ezh(p.telefon)}" alt="" width="480" height="1039" loading="lazy" decoding="async"></span>` : ''}</span>`;
    const okno = p.okno = $('.pk-s', a); let v = null, tu = false;
    p.zivi = () => {
      if (mir || dotik || !p.video) return; tu = true;
      if (!v) { v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = p.video; v.setAttribute('aria-hidden', 'true'); v.addEventListener('playing', () => tu && v.classList.add('je')); okno.append(v); }
      v.play().catch(() => {});
    };
    p.mirno = () => { tu = false; if (!v) return; v.classList.remove('je'); setTimeout(() => { if (!tu) { v.pause(); v.currentTime = 0; } }, 260); };
    a.addEventListener('pointerenter', p.zivi); a.addEventListener('pointerleave', p.mirno);
    a.addEventListener('focus', () => a.matches(':focus-visible') && p.zivi()); a.addEventListener('blur', p.mirno);
    a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); odpri(p, !e.detail); });
  });

  /* Razpored: velika, dva para, velika na drugi strani, par. Zadnja sama ostane velika. */
  let vidni = P;
  function razporedi() {
    let i = 0, prva = true; const n = vidni.length;
    while (i < n) {
      const v = vidni[i]; v.el.className = 'pk v' + (prva ? '' : ' d'); prva = !prva; i++;
      const ost = n - i, pari = n <= 2 ? 0 : ost >= 5 ? 4 : ost - ost % 2; for (let k = 0; k < pari; k++) vidni[i++].el.className = 'pk';
    }
    gal.replaceChildren(...vidni.map(p => p.el));
  }
  razporedi(); V.prihod(P.map(p => p.el), '', 70);

  /* Filter z animirano razvrstitvijo; nov klik nadaljuje s trenutne lege */
  const f = $('#filtri'), opis = $('#fil-o'), kat = ['Vse', 'One Page', 'Multi Page', 'Landing Page', 'Microsite'].filter((k, i) => !i || P.some(p => p.kat === k));
  f.innerHTML = kat.map((k, i) => `<button type="button" aria-pressed="${!i}">${k}<sup>${i ? P.filter(p => p.kat === k).length : P.length}</sup></button>`).join('');
  opis.textContent = OPIS[kat[0]]; const preklopi = zavihki(f); let ot;
  $$(':scope>button', f).forEach((b, i) => b.onclick = e => {
    preklopi(i); clearTimeout(ot); opis.classList.add('m'); ot = setTimeout(() => { opis.textContent = OPIS[kat[i]]; opis.classList.remove('m'); }, mir ? 0 : 140);
    const prej = new Map(vidni.map(p => [p, p.el.getBoundingClientRect()])), nov = i ? P.filter(p => p.kat === kat[i]) : P;
    if (nov.length === vidni.length && nov.every((p, n) => p === vidni[n])) return;
    P.forEach(p => { p.mirno(); p.gib && p.gib.cancel(); p.el.classList.remove('dv', 'tu'); }); vidni = nov; razporedi(); stevec.textContent = `Prikazanih projektov: ${vidni.length}`; ScrollTrigger.refresh();
    if (!e.detail) return;
    vidni.forEach((p, n) => {
      const a = prej.get(p), z = p.el.getBoundingClientRect(); if (z.top > innerHeight * 1.4) return;
      if (mir) return void (p.gib = p.el.animate({ opacity: [a ? 1 : 0, 1] }, 200));
      p.gib = a ? p.el.animate({ transform: [`translate(${a.left - z.left}px,${V.omeji(a.top - z.top, -700, 700)}px)`, 'none'] }, { duration: 420, easing: SEM })
        : p.el.animate({ opacity: [0, 1], transform: ['translateY(16px) scale(.98)', 'none'] }, { duration: 300, delay: 40 * n, easing: VEN, fill: 'backwards' });
    });
  });

  /* ---------- podrobnosti: kartica zraste v okno, v njem teče prava stran ---------- */
  const det = $('#det'), okv = $('.okv', det), sl = $('.okv-s', det), okf = $('.okv-f', det), raz = $('#det-r'), razG = $$(':scope>button', raz), dp = $('.det-p', det), info = $('.det-i', det);
  det.setAttribute('data-lenis-prevent', ''); const nastavi = zavihki(raz);
  let zdaj, let_, naTel = 0, zapira = false, iz = 0;
  const majhen = () => matchMedia('(max-width:980px)').matches;
  function vstavi() {
    okf.classList.remove('je'); okf.innerHTML = ''; const moj = ++iz; if (majhen() || !zdaj.demo) return;
    const i = document.createElement('iframe'); i.title = `Delujoča stran ${zdaj.ime}`; i.src = zdaj.url;
    i.onload = () => { if (moj !== iz) return; try { const w = i.contentWindow; w.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && !w.document.querySelector('dialog[open]')) zapri(); }); } catch (x) { /* druga domena */ } setTimeout(() => moj === iz && okf.classList.add('je'), 350); };
    okf.append(i); meri();
  }
  function meri() { const i = $('iframe', okf); if (!i) return; const w = naTel ? 390 : 1440, s = okv.clientWidth / w; i.style.width = w + 'px'; i.style.height = okv.clientHeight / s + 'px'; i.style.transform = `scale(${s})`; }
  new ResizeObserver(meri).observe(okv);
  function napolni(p) {
    zdaj = p; $('#det-n').textContent = p.ime; $('.det-v').textContent = `${p.kat}, ${p.kaj}`; $('.det-b').textContent = p.b; $('ul', det).innerHTML = p.d.map(x => `<li>${ezh(x)}</li>`).join(''); $('#det-odpri').href = p.url;
    $('.det-m').textContent = p.demo ? 'Demo projekt. Podjetje je izmišljeno, stran pa deluje.' : 'Projekt naše stranke, objavljen z dovoljenjem.';
    okv.style.setProperty('--k', p.k); slikaj(); vstavi();
  }
  const slikaj = () => { sl.src = naTel && zdaj.telefon ? zdaj.telefon : zdaj.slika; sl.alt = `Stran ${zdaj.ime}`; };
  /* pretvorba med kartico in oknom */
  const med = (a, b) => { const s = a.width / b.width; return { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${s})`, clipPath: `inset(0 0 ${Math.max(0, b.height - a.height / s)}px 0 round ${22 / s}px)` }; };
  function odpri(p, tipke) {
    zapira = false; det.classList.remove('van'); naTel = 0; dp.classList.remove('t'); nastavi(0, true); napolni(p); p.mirno();
    const a = p.okno.getBoundingClientRect(); det.showModal(); $('#det-n').focus({ preventScroll: true }); V.zakleni(true); info.scrollTop = det.scrollTop = 0; let_ && let_.cancel();
    if (tipke) { det.classList.add('on'); det.style.transition = 'none'; } else det.offsetWidth, det.classList.add('on');
    if (tipke) return;
    if (mir) { let_ = okv.animate({ opacity: [0, 1] }, 200); return; }
    const b = okv.getBoundingClientRect(); p.okno.style.visibility = 'hidden';
    let_ = okv.animate([med(a, b), { transform: 'none', clipPath: 'inset(0 0 0 0 round 16px)' }], { duration: 440, easing: PRED, fill: 'backwards' }); let_.finished.catch(() => {}).then(() => p.okno.style.visibility = '');
  }
  function zapri(tipke) {
    if (!det.open || zapira) return; const p = zdaj, konec = () => { zapira = false; det.classList.remove('on', 'van'); iz++; okf.innerHTML = ''; P.forEach(x => x.okno.style.visibility = ''); det.close(); let_ && let_.cancel(); };
    if (tipke === true) return konec();
    zapira = true; det.classList.add('van'); okf.classList.remove('je'); if (mir) return void setTimeout(konec, 160);
    const a = p.okno.getBoundingClientRect(), b = okv.getBoundingClientRect(), vidna = p.el.isConnected && a.bottom > 0 && a.top < innerHeight && !naTel;
    const cs = getComputedStyle(okv), od = { transform: cs.transform, clipPath: cs.clipPath === 'none' ? 'inset(0 0 0 0 round 16px)' : cs.clipPath, opacity: 1 }; let_ && let_.cancel(); const cist = okv.getBoundingClientRect();
    if (vidna) p.okno.style.visibility = 'hidden';
    let_ = okv.animate(vidna ? [od, { ...med(a, cist), opacity: 1 }] : [od, { ...od, opacity: 0, transform: 'translateY(18px)' }], { duration: vidna ? 320 : 180, easing: PRED, fill: 'forwards' }); let_.finished.then(konec, () => {});
  }
  razG.forEach((b, i) => b.onclick = () => {
    if (naTel === i) return; naTel = i; nastavi(i); const ob = () => { dp.classList.toggle('t', !!i); slikaj(); meri(); };
    if (mir) return ob(); let_ && let_.cancel(); okv.animate({ opacity: [1, 0], filter: ['none', 'blur(2px)'] }, { duration: 110, easing: 'ease-out', fill: 'forwards' }).finished.then(a => { ob(); a.cancel(); okv.animate({ opacity: [0, 1], filter: ['blur(2px)', 'none'], transform: ['scale(.98)', 'none'] }, { duration: 220, easing: VEN }); });
  });
  /* naprej in nazaj: nova stran pride s strani, kamor greste */
  const korak = (n, tipke) => {
    const l = vidni.length, i = vidni.indexOf(zdaj); if (l < 2) return; napolni(vidni[(i + n + l) % l]); info.scrollTop = 0; if (tipke) return;
    const g = mir ? { opacity: [0, 1] } : { opacity: [0, 1], transform: [`translateX(${n * 34}px)`, 'none'] }; let_ && let_.cancel(); let_ = okv.animate(g, { duration: 260, easing: VEN }); info.animate(g, { duration: 260, delay: 40, easing: VEN, fill: 'backwards' });
  };
  $('#det-prej').onclick = e => korak(-1, !e.detail); $('#det-nasl').onclick = e => korak(1, !e.detail); $('.det-x', det).onclick = e => zapri(!e.detail);
  det.addEventListener('cancel', e => { e.preventDefault(); zapri(true); });
  det.addEventListener('keydown', e => { if (e.key === 'ArrowRight') korak(1, true); if (e.key === 'ArrowLeft') korak(-1, true); });
  det.addEventListener('close', () => { V.zakleni(false); det.style.transition = ''; zdaj.el.isConnected && zdaj.el.focus({ preventScroll: true }); });
  $('#det-zel').onclick = () => { const p = zdaj; zapri(true); V.prenesi({ storitve: ['Spletna stran'], sporocilo: `Všeč mi je projekt ${p.ime} (${p.kat}).` }); V.pojdi($('#kontakt')); };
})();
