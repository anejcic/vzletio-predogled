/* Sestavljanje digitalnega sistema */
(function () {
  'use strict';
  const { $, $$, mir } = V, p = $('.sis-p'), sv = $('.sis-p>svg'), izb = $('.izb'), stavek = $('.sis-s'), ime = $('#sis-ime'), jedro = $('.jedro b');
  const M = [
    { id: 'stran', n: 'Website', s: '<rect class="p" x="2" y="2" width="96" height="56" rx="7"/><rect class="n" x="2" y="2" width="96" height="11" rx="5"/><rect class="o" x="11" y="22" width="34" height="8" rx="3"/><path class="c" d="M12 39h26M12 48h18"/><rect class="n" x="56" y="21" width="33" height="29" rx="5"/>' },
    { id: 'oglas', n: 'Onlinewerbung', kr: 'Werbung', s: '<rect class="p" x="4" y="38" width="15" height="20" rx="4"/><rect class="p" x="26" y="28" width="15" height="30" rx="4"/><rect class="p" x="48" y="19" width="15" height="39" rx="4"/><rect class="o" x="70" y="5" width="15" height="53" rx="4"/><path class="c" d="M8 26 32 14l22-7"/>' },
    { id: 'video', n: 'KI-Video', s: '<rect class="n" x="10" y="3" width="80" height="45" rx="9"/><path class="o" d="M43 15v21l18-10.500z"/><path class="c" d="M12 56h76"/><circle class="o" cx="42" cy="56" r="4"/>' },
    { id: 'auto', n: 'Automatisierung', s: '<path class="c" d="M20 14h22c10 0 8 16 18 16h16M20 46h22c10 0 8-16 18-16"/><circle class="n" cx="16" cy="14" r="9"/><circle class="n" cx="16" cy="46" r="9"/><circle class="o" cx="82" cy="30" r="13"/>' },
    { id: 'ai', n: 'KI-Assistent', s: '<path class="p" d="M4 9a7 7 0 0 1 7-7h44a7 7 0 0 1 7 7v9a7 7 0 0 1-7 7H15L4 33z"/><path class="n" d="M96 33a7 7 0 0 0-7-7H39a7 7 0 0 0-7 7v10a7 7 0 0 0 7 7h46l11 8z"/><circle class="o" cx="52" cy="38" r="4"/><circle class="o" cx="65" cy="38" r="4"/><circle class="o" cx="78" cy="38" r="4"/>' },
    { id: 'seo', n: 'SEO', s: '<rect class="o" x="4" y="3" width="80" height="13" rx="5"/><rect class="p" x="4" y="22" width="66" height="10" rx="4"/><rect class="p" x="4" y="38" width="58" height="10" rx="4"/><circle cx="76" cy="38" r="12" class="c"/><path class="c" d="m85 47 10 10"/>' }
  ];
  const IK = { stran: 'i-stran', oglas: 'i-oglas', video: 'i-video', auto: 'i-auto', ai: 'i-ai', seo: 'i-seo' };
  const PO = {
    'stran-oglas': 'Die Anzeige führt Besucher direkt auf die richtige Unterseite.',
    'stran-ai': 'Der Assistent antwortet direkt auf der Seite und trägt den Termin ein.',
    'stran-seo': 'Die Seite ist so geschrieben, dass Google und KI-Suchen sie finden.',
    'stran-video': 'Ein Kurzfilm auf der Startseite zeigt, was Sie tun.',
    'stran-auto': 'Jedes Formular der Seite landet in Ihrer Kundenübersicht.',
    'oglas-ai': 'Wer auf die Anzeige klickt, bekommt sofort Antwort, auch nachts.',
    'oglas-seo': 'Worte, die in Anzeigen verkaufen, nutzen wir auch für Suchmaschinen.',
    'oglas-video': 'Aus einer Aufnahme machen wir mehrere Anzeigenvarianten.',
    'oglas-auto': 'Bei jedem Kunden sehen Sie, welche Anzeige ihn gebracht hat.',
    'ai-seo': 'Fragen aus dem Chat werden zu Inhalten, nach denen Menschen suchen.',
    'ai-video': 'Der Assistent schickt im Gespräch das passende Video.',
    'ai-auto': 'Nach dem Gespräch entstehen Kunde und Termin von selbst.',
    'seo-video': 'Die Videos erscheinen auch in den Suchergebnissen.',
    'seo-auto': 'Der Monatsbericht zeigt, welche Suchanfragen Kunden bringen.',
    'video-auto': 'Ein neues Video erscheint auf allen Kanälen zur festgelegten Zeit.'
  };
  const par = (a, b) => PO[a + '-' + b] || PO[b + '-' + a];
  /* mesto ob krogu, kamor se izbrana storitev priklopi (v smeri urnega kazalca od zgoraj desno) */
  const mesto = i => (V.tel.matches ? [[80.5, 15], [80.5, 50], [80.5, 85], [19.5, 85], [19.5, 50], [19.5, 15]] : [[77, 19], [79, 50], [77, 81], [23, 81], [21, 50], [23, 19]])[i % 6];
  /* domače mesto ob robu zaslona, kjer kvadratek čaka in kamor se vrne */
  const dom = i => (V.tel.matches ? [[83.5, 14], [83.5, 50], [83.5, 86], [16.5, 86], [16.5, 50], [16.5, 14]] : [[86.3, 16], [87, 50], [86.3, 84], [13.7, 84], [13, 50], [13.7, 16]])[i];
  const VEL = V.tel.matches ? [33, 33 / 1.16 * .86] : [25, 25 / 1.36 * 1.46]; /* velikost kvadratka v % zaslona */
  const izbor = new Set(); let zadnji = '', dotaknjen = false;

  sv.setAttribute('viewBox', '0 0 1000 1000'); sv.setAttribute('preserveAspectRatio', 'none');
  let risba = '';
  M.forEach((m, i) => {
    const [x, y] = mesto(i).map(v => v * 10), n = M[(i + 1) % 6], [x2, y2] = mesto(i + 1).map(v => v * 10);
    risba += `<path class="li m" data-a="${m.id}" data-b="${n.id}" d="M${x} ${y}L${x2} ${y2}" pathLength="1"/><path class="li" data-a="${m.id}" id="li-${m.id}" d="M500 500L${x} ${y + .01}" pathLength="1"/>`;
    const e = document.createElement('div'); e.className = 'mod'; e.style.left = x / 10 + '%'; e.style.top = y / 10 + '%';
    const [hx, hy] = dom(i); e.style.setProperty('--hx', (hx - x / 10) / VEL[0] * 100 + '%'); e.style.setProperty('--hy', (hy - y / 10) / VEL[1] * 100 + '%');
    e.innerHTML = `<div class="kvd"><button type="button" class="du" tabindex="-1" aria-hidden="true">${m.n}</button><div class="po" aria-hidden="true"><b>${m.n}</b><div class="mv"><svg viewBox="0 0 100 60">${m.s}</svg></div></div></div>`;
    p.append(e); m.el = e; gsap.set(e, { xPercent: -50, yPercent: -50, x: 0, y: 0 }); m.kart = $('.po', e); $('.du', e).onclick = () => preklopi(m);
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.innerHTML = `<svg aria-hidden="true"><use href="#${IK[m.id]}"/></svg><span>${m.kr ? `<em class="n1">${m.n}</em><em class="n2">${m.kr}</em>` : m.n}</span><i aria-hidden="true"></i>`;
    b.onclick = () => preklopi(m); izb.append(b); m.gumb = b; m.x = x; m.y = y;
  });
  if (!mir) M.forEach((m, i) => risba += `<ellipse class="pi" rx="6" ry="8.8" data-a="${m.id}" opacity="0"><animateMotion dur="${2.6 + i * .3}s" repeatCount="indefinite" ${i % 2 ? 'keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ''}><mpath href="#li-${m.id}"/></animateMotion></ellipse>`);
  sv.innerHTML = risba;

  function crte() {
    $$('.li', sv).forEach(l => {
      const da = izbor.has(l.dataset.a) && (!l.dataset.b || izbor.has(l.dataset.b));
      if (l.da === da) return; l.da = da;
      mir ? l.style.strokeDashoffset = da ? 0 : 1 : gsap.to(l, { strokeDashoffset: da ? 0 : 1, duration: da ? .8 : .35, delay: da && l.dataset.b ? .35 : 0, ease: 'power2.inOut', overwrite: true });
    });
    $$('.pi', sv).forEach(c => gsap.to(c, { opacity: izbor.has(c.dataset.a) ? 1 : 0, duration: .4, delay: izbor.has(c.dataset.a) ? .7 : 0, overwrite: true }));
  }
  function besedilo() {
    const n = izbor.size, L = [...izbor];
    $('#sis-poslji').disabled = !n; $('#sis-brisi').style.visibility = n ? '' : 'hidden';
    if (!n) return stavek.textContent = 'Der Bildschirm ist noch leer. Wählen Sie die erste Leistung.';
    if (n === 6) return stavek.textContent = 'Alles ist verbunden. Ihr System ist startklar.';
    if (n === 1) return stavek.textContent = `${M.find(m => m.id === L[0]).n}: ein guter Anfang. Fügen Sie einen Teil hinzu und sehen Sie, wie sie sich verbinden.`;
    const a = izbor.has(zadnji) ? zadnji : L[n - 1], b = L.filter(x => x !== a).pop();
    stavek.textContent = par(a, b);
  }
  function nastavi(m, da) {
    if (izbor.has(m.id) === da) return;
    da ? (izbor.delete(m.id), izbor.add(m.id), zadnji = m.id) : izbor.delete(m.id);
    m.gumb.setAttribute('aria-pressed', String(da)); m.el.classList.toggle('on', da);
    const k = m.kart;
    /* premik med domačim mestom in krogom je v CSS (.mod.on), zato ga lahko kadar koli obrnemo */
    if (!mir && da) {
      gsap.fromTo($$('.mv svg>*', k), { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: .4, stagger: .06, delay: .25, ease: 'power2.out', overwrite: true });
      gsap.fromTo('.jedro', { scale: 1 }, { scale: 1.07, duration: .18, yoyo: true, repeat: 1, delay: .3, overwrite: true });
    }
    p.classList.toggle('ziv', izbor.size > 0);
  }
  function osvezi() {
    crte(); besedilo();
    if (izbor.size === 6 && !mir) gsap.timeline().to(p, { y: 14, duration: .3, ease: 'power2.in', delay: .7 }).to(p, { y: -26, duration: .6, ease: 'power3.out' }).to(p, { y: 0, duration: .9, ease: 'power2.inOut' });
  }
  function preklopi(m) { dotaknjen = true; nastavi(m, !izbor.has(m.id)); osvezi(); }
  $('#sis-brisi').onclick = () => { dotaknjen = true; M.forEach(m => nastavi(m, false)); osvezi(); M[0].gumb.focus({ preventScroll: true }); };
  ime.addEventListener('input', () => jedro.textContent = ime.value.trim() || 'Ihre Firma');
  $('#sis-poslji').onclick = e => {
    V.prenesi({ storitve: M.filter(m => izbor.has(m.id)).map(m => m.n), podjetje: ime.value.trim(), korak: 1 });
    V.pojdi($('#kontakt'), e.clientX || undefined, e.clientY || undefined);
  };
  besedilo();
  V.enkrat(p, () => { if (!dotaknjen) { nastavi(M[0], true); osvezi(); } }, .45);
  /* okvirčki ves čas rahlo lebdijo (CSS), ob miški pa se premaknejo vsak malo drugače */
  if (!mir) V.viden(p, () => p.classList.add('lebdi'), () => p.classList.remove('lebdi'), { threshold: 0 });
  if (!V.dotik && !mir) {
    const premik = (x, y) => M.forEach((m, i) => { const g = 16 + i % 3 * 7; gsap.to(m.el, { x: x * g, y: y * g, duration: .9, ease: 'power2.out', overwrite: 'auto' }); });
    p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); premik((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); });
    p.addEventListener('pointerleave', () => premik(0, 0));
  }
})();
