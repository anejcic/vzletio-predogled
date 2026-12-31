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
    { s: 'premik', ime: 'Premik', kaj: 'freight company', kat: 'Landing page', k: '#F5B800', t: '#141416', b: 'Visitors scroll along with a single container: from the yard to a truck, down the road, onto a ship and into the air. Then they price their own shipment.', d: ['The whole route in 3D', 'Price calculator that loads the trailer', 'Tracking by shipment number'] },
    { s: 'barber', ime: 'Barber', kaj: 'barbershop', kat: 'One-page site', k: '#9CCDB9', t: '#0E2A24', b: 'Scroll in from the street, through the door and up to the chair. Ring up your own bill on an old cash register that prints it as you go.', d: ['A walk from the street to the chair', 'A register that adds up price and time', 'Live queue and time slots'] },
    { s: 'gladina', ime: 'Gladina', kaj: 'pool builder', kat: 'One-page site', k: '#7CC7C3', t: '#07323A', b: 'A meadow turns into a lit pool as you scroll. Then visitors design their own and see a rough price straight away.', d: ['A pool built by scrolling', 'Made-to-measure drawing and price', 'Water that responds to touch'] },
    { s: 'burja', ime: 'Burja', kaj: 'ski goggles', kat: 'Microsite', k: '#2310D8', t: '#FFFFFF', b: 'The goggles turn and you step through them onto a glacier, where a skier follows your mouse. Then you build your own pair.', d: ['Entry through the goggles in 3D', 'Test the lenses in fog and sun', 'Configurator with a basket'] },
    { s: 'pramen', ime: 'Pramen', kaj: 'hair salon', kat: 'One-page site', k: '#E9B4B9', t: '#4A0716', b: 'Visitors recolour their hair in their own photo, put together a visit with a known price and book the stylist they want. The whole site changes with the hair colour.', d: ['Try a colour on your own photo','Booking and calendar','Price list, shop and gift voucher'] },
    { s: 'macesen', ime: 'Macesen', kaj: 'lakeside holiday house', kat: 'Microsite', k: '#C7D5DA', t: '#17262C', b: 'Guests lift off the roof, look at the floor plan and walk through eight rooms before they book.', d: ['Walk through rooms and look all around', '3D model with plans of both floors', 'Choose nights and see the price'] },
    { s: 'kepa', ime: 'Kepa', kaj: 'ceramics studio', kat: 'One-page site', k: '#F5CDBE', t: '#10208F', b: 'A shelf of pieces you can move around and a potter’s wheel where customers shape their own vase.', d: ['Shape a vase and see the price', 'Course sign-up with places left', 'Everything on one page'] },
    { s: 'osoje', ime: 'Osoje', kaj: 'wine cellar', kat: 'One-page site', k: '#23281C', t: '#EADFCF', b: 'A calm site at the pace of the vineyard. The pictures stay still while the text flows past.', d: ['Compare two wines', 'Calendar of vineyard work', 'Book a tasting'] },
    { s: 'lesena', ime: 'Lesena', kaj: 'online furniture shop', kat: 'Multi-page site', k: '#DDE3DE', t: '#17392F', b: 'A real little shop: six products, each with its own page, a basket and a checkout.', d: ['Eleven connected pages', 'Basket with undo', 'Dimensions on the product photo'] },
    { s: 'budilka', ime: 'Budilka', kaj: 'coffee subscription', kat: 'Landing page', k: '#FFC61A', t: '#1B1F8A', b: 'One page, one goal: the order. Three taps tell customers how much coffee they need.', d: ['Subscription calculator by the cup', 'Order button always within reach', 'A clock that shows the real time'] },
    { s: 'smaragd', ime: 'Smaragd', kaj: 'cocktail bar', kat: 'One-page site', k: '#00704A', t: '#FFFFFF', b: 'Guests say how they feel and the site shows them a drink. Then they put together a round and book a table.', d: ['A drink to match the mood', 'Menu with taste, strength and prices', 'Table booking with a round of drinks'] },
    { s: 'zaliv', ime: 'Hotel Zaliv', kaj: 'seaside hotel', kat: 'Multi-page site', k: '#FBE9C6', t: '#8E2514', b: 'A hotel site with rooms, kitchen, a map of the area and a booking that remembers your dates.', d: ['Booking in three steps', 'Map with walks and walking times', 'A postcard for guests'] },
    { s: 'topla-hisa', ime: 'Topla hiša', kaj: 'heat pumps', kat: 'Landing page', k: '#2A1463', t: '#FFD9C2', b: 'Visitors slide a finger to see where a house loses heat, then work out their own costs.', d: ['Slider with a thermal image', 'Savings calculator', 'Enquiry in four steps'] },
    { s: 'odmev', ime: 'Odmev', kaj: 'portable speaker', kat: 'Microsite', k: '#DCCFF4', t: '#5A0F12', b: 'A single-product showcase you can also hear. The knob turns up the volume, and the headline grows with it.', d: ['Volume that changes the page', 'Three product colours', 'The speaker taken apart'] }
  ].map(p => ({ ...p, demo: true, url: `demo/${p.s}/`, slika: `assets/projekti/${p.s}.webp`, mala: `assets/projekti/${p.s}-m.webp`, telefon: `assets/projekti/${p.s}-tel.webp`, video: `assets/projekti/${p.s}.mp4` }));
  const PRAVI = (S.projekti || []).map(p => ({ ime: p.ime, kaj: p.kaj, kat: p.vrsta, k: p.barva || '#E4E1D7', t: p.pisava || '#17171C', b: p.opis || '', d: p.tocke || [], url: p.url, slika: p.slika, mala: p.slika, telefon: p.telefon, video: p.video }));
  const P = [...PRAVI, ...DEMO];
  const OPIS = Object.fromEntries([['All', 'Four types of website. Pick one to see what it’s good for.'], ['One-page site', 'Everything on one page. For a tradesperson, studio or café with a clear offer.'], ['Multi-page site', 'Several pages. For a shop, a hotel or a company with several services.'], ['Landing page', 'One page with one goal. For an ad that has to bring in orders.'], ['Microsite', 'A small site for one event or one product.']]);
  if (PRAVI.length) $('#pr-uvod').textContent = 'Our clients’ sites first, then demo projects for made-up companies. They all really work.';

  const gal = $('.gal'), stevec = $('#pr-stevec');
  P.forEach(p => {
    const a = document.createElement('a'); a.className = 'pk'; a.href = p.url; p.el = a; if (!p.demo) { a.target = '_blank'; a.rel = 'noopener'; }
    a.style.setProperty('--k', p.k); a.style.setProperty('--kt', p.t);
    a.innerHTML = `<span class="pk-s"><img src="${ezh(p.mala)}" srcset="${ezh(p.mala)} 800w, ${ezh(p.slika)} 1440w" sizes="(max-width:760px) 92vw, 50vw" alt="${ezh(p.ime)}" width="1440" height="900" loading="lazy" decoding="async"></span><span class="pk-i"><b>${ezh(p.ime)}</b><span class="pk-v">${ezh(p.kat)}, ${ezh(p.kaj)}</span><span class="demo${p.demo ? '' : ' nas'}">${p.demo ? 'Demo project' : 'Our client'}</span><span class="pk-b">${ezh(p.b)}</span>${p.telefon ? `<span class="pk-t"><img src="${ezh(p.telefon)}" alt="" width="480" height="1039" loading="lazy" decoding="async"></span>` : ''}</span>`;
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
  const f = $('#filtri'), opis = $('#fil-o'), kat = ['All', 'One-page site', 'Multi-page site', 'Landing page', 'Microsite'].filter((k, i) => !i || P.some(p => p.kat === k));
  f.innerHTML = kat.map((k, i) => `<button type="button" aria-pressed="${!i}">${k}<sup>${i ? P.filter(p => p.kat === k).length : P.length}</sup></button>`).join('');
  opis.textContent = OPIS[kat[0]]; const preklopi = zavihki(f); let ot;
  $$(':scope>button', f).forEach((b, i) => b.onclick = e => {
    preklopi(i); clearTimeout(ot); opis.classList.add('m'); ot = setTimeout(() => { opis.textContent = OPIS[kat[i]]; opis.classList.remove('m'); }, mir ? 0 : 140);
    const prej = new Map(vidni.map(p => [p, p.el.getBoundingClientRect()])), nov = i ? P.filter(p => p.kat === kat[i]) : P;
    if (nov.length === vidni.length && nov.every((p, n) => p === vidni[n])) return;
    P.forEach(p => { p.mirno(); p.gib && p.gib.cancel(); p.el.classList.remove('dv', 'tu'); }); vidni = nov; razporedi(); stevec.textContent = `Projects shown: ${vidni.length}`; ScrollTrigger.refresh();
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
    const i = document.createElement('iframe'); i.title = `Live site: ${zdaj.ime}`; i.src = zdaj.url;
    i.onload = () => { if (moj !== iz) return; try { const w = i.contentWindow; w.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && !w.document.querySelector('dialog[open]')) zapri(); }); } catch (x) { /* druga domena */ } setTimeout(() => moj === iz && okf.classList.add('je'), 350); };
    okf.append(i); meri();
  }
  function meri() { const i = $('iframe', okf); if (!i) return; const w = naTel ? 390 : 1440, s = okv.clientWidth / w; i.style.width = w + 'px'; i.style.height = okv.clientHeight / s + 'px'; i.style.transform = `scale(${s})`; }
  new ResizeObserver(meri).observe(okv);
  function napolni(p) {
    zdaj = p; $('#det-n').textContent = p.ime; $('.det-v').textContent = `${p.kat}, ${p.kaj}`; $('.det-b').textContent = p.b; $('ul', det).innerHTML = p.d.map(x => `<li>${ezh(x)}</li>`).join(''); $('#det-odpri').href = p.url;
    $('.det-m').textContent = p.demo ? 'Demo project. The company is made up, but the site works.' : 'Our client’s project, published with permission.';
    okv.style.setProperty('--k', p.k); slikaj(); vstavi();
  }
  const slikaj = () => { sl.src = naTel && zdaj.telefon ? zdaj.telefon : zdaj.slika; sl.alt = `Website ${zdaj.ime}`; };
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
  $('#det-zel').onclick = () => { const p = zdaj; zapri(true); V.prenesi({ storitve: ['Website'], sporocilo: `I like the project ${p.ime} (${p.kat}).` }); V.pojdi($('#kontakt')); };
})();
