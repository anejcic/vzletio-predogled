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
    { s: 'premik', ime: 'Premik', kaj: 'Spedition', kat: 'Landingpage', k: '#F5B800', t: '#141416', b: 'Beim Scrollen begleitet man einen einzigen Container: vom Hof auf den Lkw, über die Straße aufs Schiff und in die Luft. Danach berechnet man den eigenen Transport.', d: ['Der ganze Weg in 3D', 'Preisrechner mit Beladung des Anhängers', 'Sendungsverfolgung per Nummer'] },
    { s: 'barber', ime: 'Barber', kaj: 'Barbershop', kat: 'Onepager', k: '#9CCDB9', t: '#0E2A24', b: 'Beim Scrollen geht man von der Straße durch die Tür bis zum Stuhl. Den Bon tippt man selbst in die alte Kasse, die ihn gleich ausdruckt.', d: ['Spaziergang von der Straße bis zum Stuhl', 'Kasse, die Preis und Zeit addiert', 'Warteschlange und Uhrzeitwahl'] },
    { s: 'gladina', ime: 'Gladina', kaj: 'Poolbau', kat: 'Onepager', k: '#7CC7C3', t: '#07323A', b: 'Beim Scrollen wird aus einer Wiese ein beleuchteter Pool. Danach plant man den eigenen und sieht sofort den Richtpreis.', d: ['Poolbau beim Scrollen', 'Zeichnung und Preis nach Maß', 'Wasser, das auf den Finger reagiert'] },
    { s: 'burja', ime: 'Burja', kaj: 'Skibrillen', kat: 'Microsite', k: '#2310D8', t: '#FFFFFF', b: 'Die Brille dreht sich, und man tritt durch sie auf den Gletscher, wo ein Skifahrer der Maus folgt. Danach stellt man die eigene zusammen.', d: ['Einstieg durch die Brille in 3D', 'Gläser testen bei Nebel und Sonne', 'Konfigurator mit Warenkorb'] },
    { s: 'pramen', ime: 'Pramen', kaj: 'Friseursalon', kat: 'Onepager', k: '#E9B4B9', t: '#4A0716', b: 'Besucher färben ihr Haar auf dem eigenen Foto, stellen den Besuch mit festem Preis zusammen und buchen bei ihrem Wunschfriseur. Mit der Haarfarbe färbt sich die ganze Seite um.', d: ['Haarfarbe auf dem eigenen Foto testen','Terminbuchung und Kalender','Preisliste, Shop und Gutschein'] },
    { s: 'macesen', ime: 'Macesen', kaj: 'Ferienhaus am See', kat: 'Microsite', k: '#C7D5DA', t: '#17262C', b: 'Gäste heben das Dach ab, sehen den Grundriss und gehen durch acht Räume, noch bevor sie buchen.', d: ['Rundgang mit Blick in alle Richtungen', '3D-Modell mit Grundriss beider Etagen', 'Nächte wählen mit Preisberechnung'] },
    { s: 'kepa', ime: 'Kepa', kaj: 'Keramikatelier', kat: 'Onepager', k: '#F5CDBE', t: '#10208F', b: 'Ein Regal mit Stücken, die man verschieben kann, und eine Töpferscheibe, auf der Kunden selbst eine Vase formen.', d: ['Vase formen mit Preisberechnung', 'Kursanmeldung mit freien Plätzen', 'Alles auf einer Seite'] },
    { s: 'osoje', ime: 'Osoje', kaj: 'Weinkeller', kat: 'Onepager', k: '#23281C', t: '#EADFCF', b: 'Eine ruhige Seite im Tempo des Weinbergs. Die Bilder stehen, der Text fließt an ihnen vorbei.', d: ['Zwei Weine im Vergleich', 'Kalender der Arbeiten im Weinberg', 'Weinprobe buchen'] },
    { s: 'lesena', ime: 'Lesena', kaj: 'Onlineshop für Möbel', kat: 'Multipage', k: '#DDE3DE', t: '#17392F', b: 'Ein echter kleiner Shop: sechs Produkte, jedes mit eigener Seite, Warenkorb und Kasse.', d: ['Elf verbundene Unterseiten', 'Warenkorb mit Rückgängig-Funktion', 'Maße direkt im Produktbild'] },
    { s: 'budilka', ime: 'Budilka', kaj: 'Kaffee-Abo', kat: 'Landingpage', k: '#FFC61A', t: '#1B1F8A', b: 'Eine Seite, ein Ziel: die Bestellung. In drei Klicks erfährt man, wie viel Kaffee man braucht.', d: ['Abo-Rechner nach Tassen', 'Bestellknopf immer in Reichweite', 'Eine Uhr, die richtig geht'] },
    { s: 'smaragd', ime: 'Smaragd', kaj: 'Cocktailbar', kat: 'Onepager', k: '#00704A', t: '#FFFFFF', b: 'Der Gast sagt, wie es ihm geht, und die Seite zeigt ihm einen Drink. Dann stellt er eine Runde zusammen und reserviert einen Tisch.', d: ['Drink nach Stimmung', 'Karte mit Geschmack, Stärke und Preisen', 'Tischreservierung mit Getränkerunde'] },
    { s: 'zaliv', ime: 'Hotel Zaliv', kaj: 'Hotel am Meer', kat: 'Multipage', k: '#FBE9C6', t: '#8E2514', b: 'Eine Hotelseite mit Zimmern, Küche, Umgebungskarte und einer Buchung, die sich die gewählten Daten merkt.', d: ['Buchung in drei Schritten', 'Karte mit Wegen und Gehzeiten', 'Postkarte für Gäste'] },
    { s: 'topla-hisa', ime: 'Topla hiša', kaj: 'Wärmepumpen', kat: 'Landingpage', k: '#2A1463', t: '#FFD9C2', b: 'Mit dem Finger entdeckt man, wo das Haus Wärme verliert, und berechnet dann die eigenen Kosten.', d: ['Schieberegler mit Wärmebild', 'Sparrechner', 'Anfrage in vier Schritten'] },
    { s: 'odmev', ime: 'Odmev', kaj: 'tragbarer Lautsprecher', kat: 'Microsite', k: '#DCCFF4', t: '#5A0F12', b: 'Die Vorstellung eines Produkts, die man auch hört. Mit dem Knopf wächst die Lautstärke und mit ihr die Überschrift.', d: ['Lautstärke, die die Seite verändert', 'Drei Produktfarben', 'Lautsprecher, in Teile zerlegt'] }
  ].map(p => ({ ...p, demo: true, url: `demo/${p.s}/`, slika: `assets/projekti/${p.s}.webp`, mala: `assets/projekti/${p.s}-m.webp`, telefon: `assets/projekti/${p.s}-tel.webp`, video: `assets/projekti/${p.s}.mp4` }));
  const PRAVI = (S.projekti || []).map(p => ({ ime: p.ime, kaj: p.kaj, kat: p.vrsta, k: p.barva || '#E4E1D7', t: p.pisava || '#17171C', b: p.opis || '', d: p.tocke || [], url: p.url, slika: p.slika, mala: p.slika, telefon: p.telefon, video: p.video }));
  const P = [...PRAVI, ...DEMO];
  const OPIS = Object.fromEntries([['Alle', 'Vier Arten von Websites. Wählen Sie eine und sehen Sie, wofür sie gut ist.'], ['Onepager', 'Alles auf einer Seite. Für Handwerker, Atelier oder Lokal mit klarem Angebot.'], ['Multipage', 'Mehrere Unterseiten. Für Shop, Hotel oder Unternehmen mit mehreren Leistungen.'], ['Landingpage', 'Eine Seite mit einem Ziel. Für Werbung, die Bestellungen bringen muss.'], ['Microsite', 'Eine kleine Seite für ein Event oder ein Produkt.']]);
  if (PRAVI.length) $('#pr-uvod').textContent = 'Zuerst die Seiten unserer Kunden, danach Demoprojekte für erfundene Unternehmen. Alle funktionieren wirklich.';

  const gal = $('.gal'), stevec = $('#pr-stevec');
  P.forEach(p => {
    const a = document.createElement('a'); a.className = 'pk'; a.href = p.url; p.el = a; if (!p.demo) { a.target = '_blank'; a.rel = 'noopener'; }
    a.style.setProperty('--k', p.k); a.style.setProperty('--kt', p.t);
    a.innerHTML = `<span class="pk-s"><img src="${ezh(p.mala)}" srcset="${ezh(p.mala)} 800w, ${ezh(p.slika)} 1440w" sizes="(max-width:760px) 92vw, 50vw" alt="Website ${ezh(p.ime)}" width="1440" height="900" loading="lazy" decoding="async"></span><span class="pk-i"><b>${ezh(p.ime)}</b><span class="pk-v">${ezh(p.kat)}, ${ezh(p.kaj)}</span><span class="demo${p.demo ? '' : ' nas'}">${p.demo ? 'Demoprojekt' : 'Unser Kunde'}</span><span class="pk-b">${ezh(p.b)}</span>${p.telefon ? `<span class="pk-t"><img src="${ezh(p.telefon)}" alt="" width="480" height="1039" loading="lazy" decoding="async"></span>` : ''}</span>`;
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
  const f = $('#filtri'), opis = $('#fil-o'), kat = ['Alle', 'Onepager', 'Multipage', 'Landingpage', 'Microsite'].filter((k, i) => !i || P.some(p => p.kat === k));
  f.innerHTML = kat.map((k, i) => `<button type="button" aria-pressed="${!i}">${k}<sup>${i ? P.filter(p => p.kat === k).length : P.length}</sup></button>`).join('');
  opis.textContent = OPIS[kat[0]]; const preklopi = zavihki(f); let ot;
  $$(':scope>button', f).forEach((b, i) => b.onclick = e => {
    preklopi(i); clearTimeout(ot); opis.classList.add('m'); ot = setTimeout(() => { opis.textContent = OPIS[kat[i]]; opis.classList.remove('m'); }, mir ? 0 : 140);
    const prej = new Map(vidni.map(p => [p, p.el.getBoundingClientRect()])), nov = i ? P.filter(p => p.kat === kat[i]) : P;
    if (nov.length === vidni.length && nov.every((p, n) => p === vidni[n])) return;
    P.forEach(p => { p.mirno(); p.gib && p.gib.cancel(); p.el.classList.remove('dv', 'tu'); }); vidni = nov; razporedi(); stevec.textContent = `Angezeigte Projekte: ${vidni.length}`; ScrollTrigger.refresh();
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
    const i = document.createElement('iframe'); i.title = `Funktionierende Website ${zdaj.ime}`; i.src = zdaj.url;
    i.onload = () => { if (moj !== iz) return; try { const w = i.contentWindow; w.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && !w.document.querySelector('dialog[open]')) zapri(); }); } catch (x) { /* druga domena */ } setTimeout(() => moj === iz && okf.classList.add('je'), 350); };
    okf.append(i); meri();
  }
  function meri() { const i = $('iframe', okf); if (!i) return; const w = naTel ? 390 : 1440, s = okv.clientWidth / w; i.style.width = w + 'px'; i.style.height = okv.clientHeight / s + 'px'; i.style.transform = `scale(${s})`; }
  new ResizeObserver(meri).observe(okv);
  function napolni(p) {
    zdaj = p; $('#det-n').textContent = p.ime; $('.det-v').textContent = `${p.kat}, ${p.kaj}`; $('.det-b').textContent = p.b; $('ul', det).innerHTML = p.d.map(x => `<li>${ezh(x)}</li>`).join(''); $('#det-odpri').href = p.url;
    $('.det-m').textContent = p.demo ? 'Demoprojekt. Das Unternehmen ist erfunden, die Seite funktioniert.' : 'Projekt unseres Kunden, mit Erlaubnis veröffentlicht.';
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
  $('#det-zel').onclick = () => { const p = zdaj; zapri(true); V.prenesi({ storitve: ['Website'], sporocilo: `Mir gefällt das Projekt ${p.ime} (${p.kat}).` }); V.pojdi($('#kontakt')); };
})();
