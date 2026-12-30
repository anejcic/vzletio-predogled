/* Obrazec v treh korakih, rezervacija posveta, vzlet po oddaji */
(function () {
  'use strict';
  const { $, $$, S, mir } = V, f = $('#forma'), k = $$('.fs', f), kor = $$('.kor li', f), fn = $('.fn', f), naz = $('#f-naz'), nap = $('#f-nap');
  const ST = ['Website', 'Onlinewerbung', 'KI-Assistent', 'SEO', 'KI-Video', 'Automatisierung', 'Social Media', 'App', 'Ich brauche Rat'];
  const CI = ['Mehr Anfragen', 'Mehr Buchungen', 'Schnellere Antworten an Kunden', 'Weniger Handarbeit', 'Besserer erster Eindruck', 'Online verkaufen', 'Neue Kunden über Google'];
  let n = 0, dan = null, ura = null, posilja = false;

  /* izbire */
  const cip = (el, seznam) => { el.innerHTML = seznam.map(s => `<button type="button" aria-pressed="false">${s}</button>`).join(''); $$('button', el).forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); javi(''); }); };
  const izbrano = el => $$('[aria-pressed=true]', el).map(b => b.textContent);
  const st = $('#f-st'), ci = $('#f-ci'); cip(st, ST); cip(ci, CI);
  const javi = (t, napaka) => { fn.textContent = t; fn.classList.toggle('err', !!napaka); };

  /* termini: naslednjih osem delovnih dni brez praznikov */
  function prazniki(l) {
    const a = l % 19, b = l / 100 | 0, c = l % 100, d = (19 * a + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, e = (32 + 2 * (b % 4) + 2 * (c >> 2) - d - c % 4) % 7, m = (a + 11 * d + 22 * e) / 451 | 0, q = d + e - 7 * m + 114;
    const pon = new Date(l, (q / 31 | 0) - 1, q % 31 + 2);
    return ['1.1', '2.1', '8.2', '27.4', '1.5', '2.5', '25.6', '15.8', '31.10', '1:11', '25.12', '26.12', `${pon.getDate()}.${pon.getMonth() + 1}`];
  }
  const dnevi = []; for (let d = new Date(), i = 0; dnevi.length < 8 && i < 40; i++) { d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); if (d.getDay() % 6 && !prazniki(d.getFullYear()).includes(`${d.getDate()}.${d.getMonth() + 1}`)) dnevi.push(d); }
  const IM = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], IMD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const ter = $('.ter'), dn = $('.dn'), ur = $('.ur'), pos = $('#f-pos');
  dn.innerHTML = dnevi.map(d => `<button type="button" aria-pressed="false" aria-label="${IMD[d.getDay()]}, ${d.getDate()}. ${d.getMonth() + 1}.">${IM[d.getDay()]} ${d.getDate()}. ${d.getMonth() + 1}.</button>`).join('');
  ur.innerHTML = (S.ure || ['9:00', '10:00', '13:00']).map(u => `<button type="button" aria-pressed="false">${u}</button>`).join('');
  const termin = () => dan && ura ? `${IMD[dan.getDay()]}, ${dan.getDate()}. ${dan.getMonth() + 1}. ${dan.getFullYear()} um ${ura}` : '';
  const povej = () => javi(termin() ? `Gewählt: ${termin()}. Den Termin bestätigen wir per E-Mail.` : '');
  $$('button', dn).forEach((b, i) => b.onclick = () => { dan = dnevi[i]; V.izberi($$('button', dn), b); povej(); });
  $$('button', ur).forEach(b => b.onclick = () => { ura = b.textContent; V.izberi($$('button', ur), b); povej(); });
  pos.onchange = () => { ter.hidden = !pos.checked; javi(''); if (pos.checked && !mir) gsap.from(ter, { height: 0, opacity: 0, duration: .45, ease: 'power3.out', clearProps: 'all' }); };

  /* koraki */
  function pojdi(i, fokus = true) {
    const smer = i > n ? 1 : -1; n = i; k.forEach((x, j) => x.hidden = j !== n); kor.forEach((x, j) => x.classList.toggle('on', j <= n));
    naz.hidden = !n; $('span', nap).textContent = n === 2 ? 'Anfrage senden' : 'Weiter'; javi('');
    if (!mir) gsap.from(k[n].children, { x: 46 * smer, opacity: 0, duration: .5, stagger: .05, ease: 'power3.out', clearProps: 'all' });
    if (fokus) { $('legend', k[n]).focus({ preventScroll: true }); const r = f.getBoundingClientRect(); if (r.top < 60) V.lenis ? V.lenis.scrollTo(f, { offset: -90, duration: .7 }) : f.scrollIntoView(); }
  }
  naz.onclick = () => pojdi(n - 1);
  const P = ['ime', 'email', 'telefon'].map(x => f.elements[x]);
  const veljaven = x => { const v = x.value.trim(); return x.name === 'ime' ? v.length > 1 : x.name === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) : !v || (/^[+\d\s()/.-]+$/.test(v) && v.replace(/\D/g, '').length >= 6); };
  fn.id = 'f-fn'; P.forEach(x => x.addEventListener('input', () => { if (x.getAttribute('aria-invalid') && veljaven(x)) { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); javi(''); } }));
  const NAP = { ime: 'Geben Sie Vor- und Nachnamen ein.', email: 'Prüfen Sie die E-Mail-Adresse, zum Beispiel name@firma.de.', telefon: 'Prüfen Sie die Telefonnummer oder lassen Sie das Feld leer.' };

  f.addEventListener('submit', async e => {
    e.preventDefault(); if (posilja) return;
    if (n === 0) return izbrano(st).length ? pojdi(1) : javi('Wählen Sie mindestens eine Option. Wenn Sie noch unsicher sind, wählen Sie „Ich brauche Rat“.', true);
    if (n === 1) return izbrano(ci).length || f.elements.sporocilo.value.trim() ? pojdi(2) : javi('Wählen Sie mindestens ein Ziel oder beschreiben Sie es kurz.', true);
    const slabo = P.filter(x => { const ok = veljaven(x); ok ? (x.removeAttribute('aria-invalid'), x.removeAttribute('aria-describedby')) : (x.setAttribute('aria-invalid', 'true'), x.setAttribute('aria-describedby', 'f-fn')); return !ok; });
    if (slabo.length) { javi(NAP[slabo[0].name], true); return slabo[0].focus(); }
    if (pos.checked && !termin()) { javi(dan ? 'Wählen Sie noch die Uhrzeit für das Gespräch.' : 'Wählen Sie Tag und Uhrzeit für das Gespräch.', true); return $('button', dan ? ur : dn).focus(); }
    if (f.elements.splet.value) return;
    f.elements.storitve.value = izbrano(st).join(', '); f.elements.cilji.value = izbrano(ci).join(', '); f.elements.termin.value = pos.checked ? termin() : '';
    const ime = f.elements.ime.value.trim(), stik = S.eposta ? ` Schreiben Sie uns an ${S.eposta}.` : S.telefon ? ` Rufen Sie uns an: ${S.telefon}.` : '';
    if (!S.obrazecUrl) {
      if (/^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname)) return vzlet('So wird Ihr Start aussehen.', 'Das ist eine Vorschau. Das Formular ist noch nicht verbunden, die Nachricht wurde nicht gesendet.', false);
      return javi('Das Formular ist noch nicht verbunden, wir haben die Nachricht nicht gesendet.' + stik, true);
    }
    posilja = true; nap.disabled = true; $('span', nap).textContent = 'Wird gesendet …'; javi('');
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 15000), fd = new FormData(f); fd.delete('splet'); fd.append('jezik', document.documentElement.lang);
    try {
      const r = await fetch(S.obrazecUrl, { method: 'POST', body: fd, headers: { Accept: 'application/json' }, signal: ac.signal }); if (!r.ok) throw r.status;
      vzlet('Ihre Anfrage ist abgehoben.', `Danke, ${ime}. ${f.elements.termin.value ? `Wunschtermin: ${termin()}. Wir bestätigen ihn per E-Mail.` : 'Wir antworten per E-Mail.'}`, true);
    } catch (x) { javi('Senden fehlgeschlagen. Ihre Angaben stehen noch im Formular, bitte versuchen Sie es erneut.' + stik, true); }
    finally { clearTimeout(t); posilja = false; nap.disabled = false; if (n === 2) $('span', nap).textContent = 'Anfrage senden'; }
  });
  function ponastavi() { f.reset(); $$('[aria-pressed=true]', f).forEach(b => b.setAttribute('aria-pressed', 'false')); dan = ura = null; ter.hidden = true; pojdi(0, false); }

  /* izbor iz drugih delov strani */
  V.prenesi = ({ storitve = [], sporocilo = '', podjetje = '', korak = 0 }) => {
    if (storitve.length) $$('button', st).forEach(b => { if (storitve.includes(b.textContent)) b.setAttribute('aria-pressed', 'true'); else if (korak) b.setAttribute('aria-pressed', 'false'); });
    const s = f.elements.sporocilo; if (sporocilo && !s.value.includes(sporocilo)) s.value = (s.value ? s.value.trim() + ' ' : '') + sporocilo;
    if (podjetje) f.elements.podjetje.value = podjetje;
    pojdi(korak && storitve.length ? 1 : 0, false);
    if (korak && storitve.length) javi(`Ihr System wurde übernommen: ${storitve.join(', ')}.`);
  };

  /* animacija vzleta */
  const v = $('.vzlet'), c = $('canvas', v), x = c.getContext('2d'), as = $('.vz-z', v), t = $('.vz-t', v), ostalo = $$('main>section:not(.kontakt),.nav,.noga,.kon-g'); document.body.append(v);
  let raf = 0, hit = 0, tl, nazaj, uspelo;
  function vzlet(naslov, opis, ok) {
    uspelo = ok; nazaj = document.activeElement; $('h3', t).textContent = naslov; $('p', t).textContent = opis;
    v.hidden = false; V.zakleni(true); ostalo.forEach(e => e.inert = true); t.focus({ preventScroll: true });
    if (mir) return;
    const W = c.width = innerWidth, H = c.height = innerHeight, zv = Array.from({ length: 150 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .25 + Math.random(), o: Math.random() < .22 }));
    hit = 0; const o = { h: 0 };
    const risi = () => {
      x.clearRect(0, 0, W, H); const g = x.createRadialGradient(W * .7, H * 1.25, 0, W * .7, H * 1.25, H * 1.1); g.addColorStop(0, 'rgba(255,87,34,.95)'); g.addColorStop(.45, 'rgba(255,87,34,.28)'); g.addColorStop(1, 'rgba(255,87,34,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      zv.forEach(s => { x.globalAlpha = s.x < W * .56 ? .22 : 1; s.y += (.3 + o.h * 34) * s.z; if (s.y > H + 80) { s.y = -80; s.x = Math.random() * W; } x.strokeStyle = s.o ? '#FFAA45' : 'rgba(247,246,242,.85)'; x.lineWidth = s.z * 1.7; x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(s.x, s.y - 1.5 - o.h * 90 * s.z); x.stroke(); });
      x.globalAlpha = 1; raf = requestAnimationFrame(risi);
    };
    risi();
    tl = gsap.timeline()
      .fromTo(v, { clipPath: `circle(0% at 70% 100%)` }, { clipPath: 'circle(150% at 70% 100%)', duration: .9, ease: 'power3.inOut' }, 0)
      .fromTo(as, { y: H * .62, rotate: 0, scale: 1 }, { y: H * .5, duration: .7, ease: 'power2.out' }, .35)
      .to(as, { x: 5, duration: .05, yoyo: true, repeat: 11 }, .9)
      .to(o, { h: 1, duration: 1.3, ease: 'power3.in' }, 1.3).to(as, { y: -H * .04, x: 0, duration: 1.5, ease: 'power3.inOut' }, 1.35)
      .from([...t.children], { y: 60, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out' }, 2.1)
      .to(o, { h: .16, duration: 2.4, ease: 'power2.out' }, 2.9).to(as, { y: '-=16', rotate: 3, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 2.9);
  }
  function zapri() { if (v.hidden) return; tl && tl.kill(); cancelAnimationFrame(raf); v.hidden = true; gsap.set([v, as, ...t.children], { clearProps: 'all' }); ostalo.forEach(e => e.inert = false); V.zakleni(false); if (uspelo) ponastavi(); (uspelo ? $('legend', f) : nazaj || nap).focus({ preventScroll: true }); }
  $('button', t).onclick = zapri; document.addEventListener('keydown', e => { if (e.key === 'Escape') zapri(); if (e.key === 'Tab' && !v.hidden) { e.preventDefault(); $('button', t).focus(); } });

  /* stik: pokaže se šele, ko so podatki vpisani v podatki.js */
  const a = $('.stik'), dodaj = (h, b) => { const l = document.createElement('a'); l.href = h; l.textContent = b; a.append(l); a.hidden = false; };
  if (S.telefon) dodaj('tel:' + S.telefon.replace(/[^+\d]/g, ''), S.telefon); if (S.eposta) dodaj('mailto:' + S.eposta, S.eposta);
})();
