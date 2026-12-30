/* Pramen, demonstracijski frizerski salon */
(function () {
  'use strict';
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const mir = matchMedia('(prefers-reduced-motion:reduce)').matches, html = document.documentElement;
  const ez = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), izberi = (vsi, ta, a = 'aria-pressed') => vsi.forEach(b => b.setAttribute(a, String(b === ta)));
  const eur = n => n + ' €', cas = m => (m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m + ' min'), pojdi = s => $(s).scrollIntoView({ behavior: mir ? 'auto' : 'smooth' });

  /* ---------- barve: senca, sredina, sijaj ---------- */
  const B = [
    { id: 'cesnja', st: '6.66', ime: 'Kirsche', r: [[28, 3, 8], [122, 16, 38], [222, 92, 108]], tema: '#E9B4B9', za: 'Kirschrot' },
    { id: 'baker', st: '7:44', ime: 'Kupfer', r: [[40, 10, 3], [168, 62, 22], [246, 158, 98]], tema: '#F0BC9A', za: 'Kupfer' },
    { id: 'karamela', st: '7.3', ime: 'Karamell', r: [[42, 20, 7], [156, 94, 42], [242, 196, 126]], tema: '#F0D29F', za: 'Karamell' },
    { id: 'cokolada', st: '4.7', ime: 'Schokolade', r: [[14, 7, 5], [72, 40, 26], [158, 106, 78]], tema: '#C3C6A6', za: 'Schokoladenbraun' },
    { id: 'platina', st: '10.1', ime: 'Platin', r: [[84, 77, 70], [200, 192, 180], [253, 250, 244]], tema: '#B4C9DD', za: 'Platinblond' },
    { id: 'polnoc', st: '1.1', ime: 'Mitternacht', r: [[4, 5, 12], [26, 30, 60], [98, 112, 176]], tema: '#C7BBDD', za: 'Blauschwarz' }
  ];
  const rgb = c => `rgb(${c.join(',')})`, SL = { karamela: 'med' };
  let barva = B[0]; const poBarvi = [];
  const sl = $('.sl'), video = $('.sl video'), pavza = $('.pavza'); let plast = 1, ustavljen = false;
  const siroko = matchMedia('(min-width:761px) and (min-aspect-ratio:1001/1000)');

  $$('.karta').forEach(k => {
    k.innerHTML = B.map(b => `<button type="button" class="pr" role="radio" aria-checked="false" aria-label="${b.ime}" style="--p1:${rgb(b.r[0])};--p2:${rgb(b.r[1])};--p3:${rgb(b.r[2])}"></button>`).join('');
    const g = $$('.pr', k); g.forEach((x, i) => { x.onclick = () => nastavi(B[i]); x.addEventListener('pointerenter', () => slika(B[i])); });
    k.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (B.indexOf(barva) + d + 6) % 6; nastavi(B[i]); g[i].focus(); });
  });
  /* sliko barve pripravi šele, ko jo kdo pogleda */
  function slika(b) {
    let p = $(`picture[data-b=${b.id}]`, sl); if (p) return p;
    const n = SL[b.id] || b.id; p = document.createElement('picture'); p.dataset.b = b.id;
    p.innerHTML = `<source media="(max-width:760px),(max-aspect-ratio:1/1)" srcset="../../../demo/pramen/slike/hm-${n}.webp"><img srcset="../../../demo/pramen/slike/h-${n}-1600.webp 1600w, ../../../demo/pramen/slike/h-${n}-2560.webp 2560w, ../../../demo/pramen/slike/h-${n}-3840.webp 3840w" sizes="max(100vw,178vh)" src="../../../demo/pramen/slike/h-${n}-2560.webp" alt="Portret z dolgimi lasmi v ${b.za}" width="3840" height="2160">`;
    sl.insertBefore(p, video); return p;
  }
  let vrstni = 0;
  async function nastavi(b, prvic) {
    if (b === barva && !prvic) return; barva = b; const moj = ++vrstni;
    $$('.karta').forEach(k => $$('.pr', k).forEach((x, i) => { x.setAttribute('aria-checked', B[i] === b); x.tabIndex = B[i] === b ? 0 : -1; }));
    $('.ime').innerHTML = `${b.ime}<small>Ton ${b.st}</small>`; $('meta[name=theme-color]').content = b.tema; poBarvi.forEach(f => f(b));
    if (prvic) return;
    try { localStorage.pramenBarva = b.id; } catch (e) { /* brez shrambe */ }
    video.classList.remove('je'); const p = slika(b), i = $('img', p);
    try { await i.decode(); } catch (e) { /* prikaži vseeno */ }
    if (moj !== vrstni) return;
    html.dataset.barva = b.id; $$('picture', sl).forEach(x => x.style.zIndex = x === p ? 1 : 0); p.classList.add('je');
    const konec = () => { if (moj !== vrstni) return; $$('picture', sl).forEach(x => x !== p && x.classList.remove('je')); giba(); };
    if (mir) return konec();
    p.getAnimations().forEach(a => a.cancel()); p.animate({ clipPath: ['inset(0 0 0 100%)', 'inset(0)'] }, { duration: 760, easing: 'cubic-bezier(.77,0,.175,1)' }).finished.then(konec, () => {});
  }
  /* lasje v gibanju: samo na velikem zaslonu, samo pri prvi barvi, samo ko je uvod viden */
  let vidUvod = true;
  function giba() {
    const da = siroko.matches && !mir && !ustavljen && barva.id === 'cesnja' && vidUvod && !(navigator.connection && navigator.connection.saveData);
    pavza.hidden = !(siroko.matches && !mir && barva.id === 'cesnja' && video.src);
    if (!da) { video.pause(); return; }
    if (!video.src) { video.src = '../../../demo/pramen/slike/lasje.mp4'; video.addEventListener('playing', () => { if (barva.id === 'cesnja') { video.classList.add('je'); pavza.hidden = false; } }); }
    video.play().catch(() => {}); if (video.readyState > 2) video.classList.add('je');
  }
  pavza.onclick = () => { ustavljen = !ustavljen; pavza.textContent = ustavljen ? 'Bewegung starten' : 'Bewegung anhalten'; giba(); };
  new IntersectionObserver(([e]) => { vidUvod = e.isIntersecting; giba(); $('.dno').classList.toggle('je', !vidUvod); }).observe($('.hero'));
  new IntersectionObserver(([e]) => $('.gl').classList.toggle('dol', !e.isIntersecting)).observe($('.ht h1'));
  siroko.addEventListener('change', giba);

  /* ---------- poskus barve na sliki ---------- */
  const pc = $('.pz-o canvas'), px = pc.getContext('2d', { willReadFrequently: true }), pn = $('.pz-n'), moc = $('#moc');
  let vir = null, maska = null, stat = null, prej = false, ris = 0;
  const povej = t => { pn.hidden = !t; pn.textContent = t || ''; };
  const platno = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  function pripravi(img, mk) {
    const w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height, s = Math.min(1, 1300 / Math.max(w0, h0)), w = Math.round(w0 * s), h = Math.round(h0 * s);
    const c = platno(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h);
    const m = platno(w, h), y = m.getContext('2d', { willReadFrequently: true }); y.imageSmoothingQuality = 'high'; y.filter = `blur(${Math.max(1, w / 700)}px)`; y.drawImage(mk, 0, 0, w, h); const md = y.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
    let n = 0, v = 0, q = 0;
    for (let i = 0; i < a.length; i++) { a[i] = md[i * 4]; if (a[i] > 160) { const l = .3 * d.data[i * 4] + .59 * d.data[i * 4 + 1] + .11 * d.data[i * 4 + 2]; n++; v += l; q += l * l; } }
    if (n < a.length * .008) return false;
    const sr = v / n; stat = { sr, od: Math.max(14, Math.sqrt(q / n - sr * sr)) }; vir = d; maska = a; pc.width = w; pc.height = h; pc.style.aspectRatio = w / h; narisi(); return true;
  }
  function narisi() {
    cancelAnimationFrame(ris); ris = requestAnimationFrame(() => {
      if (!vir) return; if (prej) return px.putImageData(vir, 0, 0);
      const o = new ImageData(new Uint8ClampedArray(vir.data), vir.width, vir.height), d = o.data, [s, m, h] = barva.r, k = moc.value / 100, T = new Uint8ClampedArray(768);
      for (let l = 0; l < 256; l++) { const t = Math.max(0, Math.min(1, .46 + (l - stat.sr) / (4.4 * stat.od))); for (let c = 0; c < 3; c++) T[l * 3 + c] = t < .5 ? s[c] + (m[c] - s[c]) * t * 2 : m[c] + (h[c] - m[c]) * (t * 2 - 1); }
      for (let i = 0, j = 0; i < maska.length; i++, j += 4) { const a = maska[i] / 255 * k; if (a < .01) continue; const l = (.3 * d[j] + .59 * d[j + 1] + .11 * d[j + 2] | 0) * 3; d[j] += (T[l] - d[j]) * a; d[j + 1] += (T[l + 1] - d[j + 1]) * a; d[j + 2] += (T[l + 2] - d[j + 2]) * a; }
      px.putImageData(o, 0, 0);
    });
  }
  poBarvi.push(narisi); moc.oninput = () => { $('output', moc.parentNode).textContent = moc.value + ' %'; narisi(); };
  const nal = u => new Promise((d, n) => { const i = new Image(); i.onload = () => d(i); i.onerror = n; i.src = u; });
  let segm;
  const model = () => segm || (segm = (async () => {
    const osn = new URL('../../../demo/pramen/ai/', document.baseURI).href, V = await import('../../../demo/pramen/ai/vision_bundle.js?v=4587921b');
    return V.ImageSegmenter.createFromOptions({ wasmLoaderPath: osn + 'vision_wasm_internal.js', wasmBinaryPath: osn + 'vision_wasm_internal.wasm' }, { baseOptions: { modelAssetPath: osn + 'hair_segmenter.tflite' }, runningMode: 'IMAGE', outputConfidenceMasks: true, outputCategoryMask: false });
  })().catch(e => { segm = null; throw e; }));
  async function poisci(img) {
    const s = await model(), w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height, k = Math.min(1, 1024 / Math.max(w0, h0)), c = platno(Math.round(w0 * k), Math.round(h0 * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const r = s.segment(c), ms = r.confidenceMasks, m = ms[ms.length - 1], f = m.getAsFloat32Array(), o = platno(m.width, m.height), x = o.getContext('2d'), d = x.createImageData(m.width, m.height);
    for (let i = 0; i < f.length; i++) { const v = Math.max(0, Math.min(1, (f[i] - .25) / .5)) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0); r.close && r.close(); return o;
  }
  window.pramenMaska = async u => (await poisci(await nal(u))).toDataURL('image/png');
  async function svoja(e) {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return; const u = URL.createObjectURL(f);
    povej('Haar wird im Foto gesucht …'); $('.pz-o').scrollIntoView({ block: 'nearest', behavior: mir ? 'auto' : 'smooth' });
    try {
      const i = await nal(u); await new Promise(r => setTimeout(r, 60)); const m = await poisci(i);
      if (pripravi(i, m)) povej(''); else { povej('Im Foto wurde kein Haar gefunden. Versuchen Sie es mit einem Bild von vorn bei Tageslicht.'); setTimeout(() => povej(''), 4200); }
    } catch (x) { povej('Das Bild konnte nicht verarbeitet werden. Versuchen Sie ein anderes JPG oder PNG.'); setTimeout(() => povej(''), 4200); }
    URL.revokeObjectURL(u);
  }
  $('#slika').onchange = $('#kamera').onchange = svoja;
  const drzi = $('.drzi'), pokazi = v => { prej = v; drzi.textContent = v ? 'Das ist vorher' : 'Halten für Vorher'; narisi(); };
  drzi.addEventListener('pointerdown', e => { drzi.setPointerCapture(e.pointerId); pokazi(true); }); ['pointerup', 'pointercancel', 'blur'].forEach(t => drzi.addEventListener(t, () => prej && pokazi(false)));
  drzi.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); pokazi(true); } }); drzi.addEventListener('keyup', () => prej && pokazi(false)); drzi.addEventListener('contextmenu', e => e.preventDefault());
  const prenesi = (c, ime) => c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = ime; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
  $('#shrani').onclick = () => prenesi(pc, `pramen-${barva.id}.png`);
  new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); Promise.all([nal('../../../demo/pramen/slike/jaz.webp'), nal('../../../demo/pramen/slike/jaz-maska.png')]).then(([a, b]) => vir || pripravi(a, b)); }, { threshold: .15 }).observe(pc);

  /* ---------- lasje, ki jih počešete ---------- */
  const lp = $('.ob-l'), lc = $('canvas', lp), lx = lc.getContext('2d'), SEG = 15; let P = [], lw = 0, lh = 0, cilj = 46, dol = 46, tece = false, lv = false, zadnjic = 0, mx = -999, my = 0, vx = 0, vy = 0;
  const nak = a => a[Math.random() * a.length | 0], mesaj = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  function barvaPramenov() { const [a, b, c] = barva.r; P.forEach(p => p.c = rgb(p.t < .55 ? mesaj(a, b, .25 + p.t) : mesaj(b, c, (p.t - .55) * 1.1))); }
  function postavi() {
    const r = lp.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width) return; lw = r.width; lh = r.height; lc.width = lw * d; lc.height = lh * d; lx.setTransform(d, 0, 0, d, 0, 0);
    const n = lw < 700 ? 130 : 210; P = Array.from({ length: n }, (_, i) => { const x = lw * (-.02 + 1.04 * (i + Math.random() * .9) / n); return { x, f: .8 + Math.random() * .2, t: Math.random(), w: 2 + Math.random() * 4.5, k: Math.random() * 6.28, q: Array.from({ length: SEG }, (_, j) => ({ x, y: j * 10, a: x, b: j * 10 })) }; }).sort((a, b) => a.t - b.t);
    barvaPramenov(); for (let i = 0; i < 160; i++) korak(1); risi();
  }
  function korak(kor) {
    dol += (cilj - dol) * .12; const L = (lh * .93) * (.1 + .9 * (dol - 8) / 62) / (SEG - 1), t = performance.now() / 1000; let gib = Math.abs(cilj - dol);
    for (const p of P) {
      const q = p.q, l = L * p.f;
      for (let j = 1; j < SEG; j++) {
        const o = q[j], ux = (o.x - o.a) * .93, uy = (o.y - o.b) * .93; o.a = o.x; o.b = o.y; o.x += ux + (mir ? 0 : Math.sin(t * .9 + p.k * .25 + j * .2) * .018 * j); o.y += uy + .9;
        const dx = o.x - mx, dy = o.y - my, r2 = dx * dx + dy * dy; if (r2 < 6400) { const s = (1 - Math.sqrt(r2) / 80); o.x += vx * s * .42 + (dx < 0 ? -1 : 1) * s * 1.6; o.y += vy * s * .2; }
        gib += Math.abs(ux) * .01;
      }
      for (let k = 0; k < 5; k++) { q[0].x = p.x; q[0].y = -4; for (let j = 1; j < SEG; j++) { const a = q[j - 1], b = q[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, s = (d - l) / d; if (j === 1) { b.x -= dx * s; b.y -= dy * s; } else { a.x += dx * s * .5; a.y += dy * s * .5; b.x -= dx * s * .5; b.y -= dy * s * .5; } } }
    }
    vx *= .8; vy *= .8; return gib;
  }
  function risi() {
    lx.clearRect(0, 0, lw, lh); lx.lineCap = 'round';
    for (const p of P) { const q = p.q; lx.strokeStyle = p.c; lx.lineWidth = p.w; lx.beginPath(); lx.moveTo(q[0].x, q[0].y); for (let j = 1; j < SEG - 1; j++) lx.quadraticCurveTo(q[j].x, q[j].y, (q[j].x + q[j + 1].x) / 2, (q[j].y + q[j + 1].y) / 2); lx.lineTo(q[SEG - 1].x, q[SEG - 1].y); lx.stroke(); }
  }
  let ost = 0;
  function zanka(t) { if (!tece) return; const dt = Math.min(50, t - (zadnjic || t)); zadnjic = t; ost += dt; let n = 0; while (ost >= 16 && n < 3) { korak(); ost -= 16.67; n++; } if (n) risi(); requestAnimationFrame(zanka); }
  const zazeni = () => { if (lv && !mir && !tece) { tece = true; zadnjic = 0; requestAnimationFrame(zanka); } else if (mir && P.length) { for (let i = 0; i < 60; i++) korak(); risi(); } };
  new IntersectionObserver(([e]) => { lv = e.isIntersecting; if (lv && !P.length) postavi(); lv ? zazeni() : tece = false; }).observe(lp);
  let rw = 0; new ResizeObserver(() => { const w = lp.clientWidth; if (P.length && Math.abs(w - rw) > 2) postavi(); rw = w; }).observe(lp);
  lc.addEventListener('pointermove', e => { const r = lc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (mx > -900) { vx = Math.max(-40, Math.min(40, x - mx)); vy = Math.max(-30, Math.min(30, y - my)); if (Math.abs(vx) > 3) lp.classList.add('cesal'); } mx = x; my = y; if (mir) zazeni(); });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(t => lc.addEventListener(t, e => { if (t === 'pointerup' && e.pointerType === 'mouse') return; mx = -999; }));
  poBarvi.push(() => { if (P.length) { barvaPramenov(); if (!tece) risi(); } });

  /* ---------- cenik ---------- */
  const C = {
    z: [['strizenje', 'Schnitt', [32, 38, 44], [45, 45, 60]], ['barva', 'Färben, ganzes Haar', [58, 72, 92], [90, 105, 120]], ['balayage', 'Balayage', [95, 125, 155], [150, 180, 210]], ['preliv', 'Glanztönung', [35, 42, 49], [30, 30, 45]], ['fen', 'Föhnfrisur', [24, 29, 36], [30, 30, 45]], ['maska', 'Pflege mit Maske', [18, 22, 26], [15, 15, 15]], ['svecana', 'Festfrisur', [55, 65, 75], [60, 60, 75]]],
    m: [['m-striz', 'Schnitt', [24], [30]], ['m-brada', 'Bart formen', [16], [15]], ['m-sivi', 'Graukaschierung', [34], [45]], ['m-masaza', 'Kopfmassage', [12], [15]]],
    o: [['o-6', 'Schnitt bis 6 Jahre', [14], [30]], ['o-14', 'Schnitt bis 14 Jahre', [19], [30]], ['o-kitke', 'Zöpfe für besondere Tage', [22], [30]]]
  };
  const S = { kat: 'z', izb: new Set(['strizenje']), kdo: 'kdorkoli', dan: null, ura: null, foto: null };
  const dolzRaz = () => cilj0 < 25 ? 0 : cilj0 < 50 ? 1 : 2; let cilj0 = 46;
  const vrst = () => C[S.kat].filter(s => S.izb.has(s[0])).map(s => { const i = S.kat === 'z' ? dolzRaz() : 0; return { id: s[0], ime: s[1], c: s[2][i], m: s[3][i] }; });
  const skupaj = () => vrst().reduce((a, s) => ({ c: a.c + s.c, m: a.m + s.m }), { c: 0, m: 0 });
  const stL = $('.st'), vs = $('#vsota'); let kaze = 0, sa;
  function cenik(znova) {
    const i = S.kat === 'z' ? dolzRaz() : 0;
    if (znova) { stL.innerHTML = C[S.kat].map(s => `<li><button type="button" data-s="${s[0]}"><i></i>${s[1]}<span></span><em></em></button></li>`).join(''); $$('button', stL).forEach(b => b.onclick = () => { S.izb.has(b.dataset.s) ? S.izb.delete(b.dataset.s) : S.izb.add(b.dataset.s); S.ura = null; cenik(); }); }
    $$('button', stL).forEach((b, n) => { const s = C[S.kat][n]; b.setAttribute('aria-pressed', S.izb.has(s[0])); $('span', b).textContent = cas(s[3][i]); $('em', b).textContent = eur(s[2][i]); });
    const { c, m } = skupaj(); $('#cas').textContent = c ? `etwa ${cas(m)}` : 'Wählen Sie mindestens eine Leistung.';
    cancelAnimationFrame(sa); const od = kaze, t0 = performance.now(); if (mir || document.hidden) vs.textContent = eur(kaze = c); else (function k(t) { const p = Math.min(1, Math.max(0, (t - t0) / 280)); kaze = Math.round(od + (c - od) * (1 - (1 - p) ** 3)); vs.textContent = eur(kaze); if (p < 1) sa = requestAnimationFrame(k); })(t0);
    termin();
  }
  const zk = $$('.zav button'); function katerih(k, izb) { S.kat = k; S.izb = new Set(izb || [C[k][0][0]]); S.ura = null; if (S.kdo !== 'kdorkoli' && !E.find(e => e.id === S.kdo).zna.includes(k)) S.kdo = 'kdorkoli'; izberi(zk, zk.find(b => b.dataset.k === k)); $('#dolz-o').hidden = k !== 'z'; cilj = k === 'z' ? cilj0 : k === 'm' ? 13 : 30; zazeni(); cenik(true); }
  zk.forEach(b => b.onclick = () => S.kat !== b.dataset.k && katerih(b.dataset.k));
  const dz = $('#dolz'), dzI = () => { cilj0 = cilj = +dz.value; const t = `${cilj0} cm, ${['kurz', 'mittel', 'lang'][dolzRaz()]}`; $('output', dz.parentNode).textContent = t; dz.setAttribute('aria-valuetext', t); };
  dz.oninput = () => { const p = dolzRaz(); dzI(); if (mir) zazeni(); if (p !== dolzRaz()) { S.ura = null; cenik(); } }; dzI();
  $$('[data-storitev]').forEach(a => a.addEventListener('click', () => { if (S.kat !== 'z') katerih('z', ['barva']); else { S.izb.add('barva'); S.ura = null; cenik(); } S.barva = barva; termin(); }));
  $('#pp-daj').onclick = () => { katerih('z', ['strizenje', 'balayage']); pojdi('#obisk'); };

  /* ---------- ekipa ---------- */
  const E = [
    { id: 'vida', ime: 'Vida', k: 'Vida', o: 'Leitet den Salon. Schneidet am liebsten kurz und präzise, auch die Jüngsten.', d: [2, 3, 4, 5], pt: 'Dienstag bis Freitag', zna: 'zmo' },
    { id: 'aleks', ime: 'Aleks', k: 'Aleks', o: 'Fades, Bärte und Locken, die Locken bleiben dürfen.', d: [2, 4, 5, 6], pt: 'Dienstag, Donnerstag, Freitag und Samstag', zna: 'mo' },
    { id: 'neza', ime: 'Neža', k: 'Neža', o: 'Farben. Macht vor jeder Balayage einen Test an einer Strähne.', d: [3, 4, 5, 6], pt: 'Mittwoch bis Samstag', zna: 'z' }
  ];
  $('.ek-g').innerHTML = E.map((e, i) => `<article class="cl"><figure><img src="../../../demo/pramen/slike/t${i + 1}-700.webp" srcset="../../../demo/pramen/slike/t${i + 1}-700.webp 700w, ../../../demo/pramen/slike/t${i + 1}-1400.webp 1400w" sizes="(max-width:760px) 90vw, 32vw" alt="${e.ime} in Arbeitsschürze" width="1400" height="1750" loading="lazy"></figure><h3>${e.ime}</h3><p>${e.o}</p><p class="pt">${e.pt}</p><button type="button" class="g2">Buchen bei ${e.k}</button></article>`).join('');
  $$('.cl .g2').forEach((b, i) => b.onclick = () => { const e = E[i]; if (!e.zna.includes(S.kat)) katerih(e.zna[0]); S.kdo = e.id; S.ura = null; termin(); pojdi('#termin'); });

  /* ---------- prosti termini ---------- */
  const DNI = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], KR = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], MES = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const ODP = { 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [8, 14] }, hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const danes = new Date(); danes.setHours(0, 0, 0, 0); const dni = Array.from({ length: 14 }, (_, i) => { const d = new Date(danes); d.setDate(d.getDate() + i); return d; });
  const kljuc = d => d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate();
  const zaseden = (d, kdo, m) => { let h = 2166136261; for (const c of kljuc(d) + kdo + (m / 60 | 0)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h ^ h >>> 13) >>> 0) % 100 < 38; };
  function prosti(d, kdo, traj) {
    const o = ODP[d.getDay()]; if (!o) return []; const kdoL = E.filter(e => e.zna.includes(S.kat) && e.d.includes(d.getDay()) && (kdo === 'kdorkoli' || e.id === kdo)), zd = new Date(), L = [];
    for (let m = o[0] * 60; m + traj <= o[1] * 60; m += 30) { if (+d === +danes && m < zd.getHours() * 60 + zd.getMinutes() + 45) continue; const e = kdoL.find(e => { for (let x = m; x < m + traj; x += 30) if (zaseden(d, e.id, x)) return false; return true; }); if (e) L.push({ m, e }); }
    return L;
  }
  const dn = $('.dnevi'), ur = $('.ure'), kd = $('.kdo');
  function termin() {
    const v = vrst(), { c, m } = skupaj(), tr = Math.max(30, Math.ceil(m / 30) * 30);
    $('.te-s').innerHTML = v.map(s => `<li><span>${s.ime}${s.id === 'barva' && S.barva ? `, ${S.barva.ime}` : ''}</span><span>${eur(s.c)}</span></li>`).join('') + (S.foto ? `<li><span>Angehängtes Bild: ${S.foto}</span></li>` : ''); $('.te-v').textContent = v.length ? `${eur(c)}, etwa ${cas(m)}` : 'Wählen Sie zuerst eine Leistung.';
    const kdoji = [{ id: 'kdorkoli', ime: 'Egal wer', pt: 'Die meisten freien Termine' }, ...E];
    kd.innerHTML = kdoji.map((e, i) => `<button type="button" aria-pressed="${S.kdo === e.id}" ${i && !e.zna.includes(S.kat) ? 'disabled' : ''}><span class="kr"${i ? ` style="background-image:url(../../../demo/pramen/slike/t${i}-700.webp)"` : ''}></span><span>${e.ime}<small>${i && !e.zna.includes(S.kat) ? 'Macht diese Leistung nicht' : e.pt}</small></span></button>`).join('');
    $$('button', kd).forEach((b, i) => b.onclick = () => { S.kdo = kdoji[i].id; S.ura = null; termin(); $$('button', kd)[i].focus({ preventScroll: true }); });
    const st = dni.map(d => v.length ? prosti(d, S.kdo, tr) : []); if (S.dan === null || !st[S.dan].length) { const n = st.findIndex(x => x.length); S.dan = n < 0 ? null : n; S.ura = null; }
    dn.innerHTML = dni.map((d, i) => `<button type="button" aria-pressed="${S.dan === i}" ${st[i].length ? '' : 'disabled'} aria-label="${KR[d.getDay()]} ${d.getDate()} ${st[i].length ? 'frei' : ODP[d.getDay()] ? 'voll' : 'zu'}, ${DNI[d.getDay()]}, ${d.getDate()}. ${MES[d.getMonth()]}">${KR[d.getDay()]}<b>${d.getDate()}</b>${st[i].length ? 'frei' : ODP[d.getDay()] ? 'voll' : 'zu'}</button>`).join('');
    $$('button', dn).forEach((b, i) => b.onclick = () => { S.dan = i; S.ura = null; const x = dn.scrollLeft; termin(); dn.scrollLeft = x; $$('button', dn)[i].focus({ preventScroll: true }); });
    const u = S.dan === null ? [] : st[S.dan]; ur.innerHTML = u.length ? u.map(x => `<button type="button" aria-pressed="${!!S.ura && S.ura.m === x.m}">${hm(x.m)}</button>`).join('') : `<p>${v.length ? 'In den nächsten zwei Wochen gibt es keinen so langen freien Termin. Wählen Sie jemand anderen oder einen kürzeren Besuch.' : 'Uhrzeiten erscheinen, sobald Sie eine Leistung wählen.'}</p>`;
    $$('button', ur).forEach((b, i) => b.onclick = () => { S.ura = u[i]; izberi($$('button', ur), b); napaka(''); });
  }
  const fo = $('.te form'), te = $('#te-p'), tk = $('#te-k'), napaka = (t, p) => { $('.nap', fo).textContent = t; $$('[aria-invalid]', fo).forEach(x => x.removeAttribute('aria-invalid')); if (p) { p.setAttribute('aria-invalid', 'true'); p.focus(); } };
  const shr = v => { try { v === undefined ? 0 : v ? localStorage.pramenTermin = JSON.stringify(v) : localStorage.removeItem('pramenTermin'); return JSON.parse(localStorage.pramenTermin || 'null'); } catch (e) { return v || null; } };
  fo.onsubmit = e => {
    e.preventDefault(); const p = fo.elements, v = vrst(), t = skupaj(); if (!v.length) return napaka('Wählen Sie mindestens eine Leistung.'); if (!S.ura) return napaka('Wählen Sie eine Uhrzeit.'); if (p.ime.value.trim().length < 2) return napaka('Geben Sie Ihren Namen ein.', p.ime); if (p.tel.value.replace(/\D/g, '').length < 8) return napaka('Geben Sie eine Telefonnummer ein, unter der wir Sie erreichen.', p.tel);
    napaka(''); const d = new Date(dni[S.dan]); d.setMinutes(S.ura.m); const x = { t: +d, m: t.m, c: t.c, kdo: S.ura.e.id, s: v.map(s => s.ime), ime: p.ime.value.trim(), opom: p.opom.checked }; shr(x); potrjeno(x, true);
  };
  function potrjeno(x, zdaj) {
    const d = new Date(x.t), k = E.find(e => e.id === x.kdo); te.hidden = true; tk.hidden = false;
    tk.innerHTML = `<h3>${ez(x.ime.split(' ')[0])}, wir sehen uns am ${{ 0: 'Sonntag', 1: 'Montag', 2: 'Dienstag', 3: 'Mittwoch', 4: 'Donnerstag', 5: 'Freitag', 6: 'Samstag' }[d.getDay()]} um ${hm(d.getHours() * 60 + d.getMinutes())}.</h3><p>${d.getDate()}. ${MES[d.getMonth()]}, ${k.ime}. ${x.s.map(ez).join(', ')}. ${eur(x.c)}, etwa ${cas(x.m)}.${x.opom ? ' Am Vortag erhalten Sie eine SMS.' : ''}</p><div class="gu"><button type="button" class="g">Zum Kalender</button><button type="button" class="g2">Verschieben</button><button type="button" class="g2">Absagen</button></div><p class="op">Demo: Der Termin ist nur in Ihrem Browser gespeichert, es wird keine SMS gesendet.</p>`;
    const [a, b, c] = $$('button', tk); a.onclick = () => koledar(x); b.onclick = () => { shr(null); nazaj(); }; c.onclick = () => { shr(null); nazaj(); napaka('Der Termin ist abgesagt. Wenn Sie es sich anders überlegen, wählen Sie einen neuen.'); };
    if (zdaj) { tk.focus({ preventScroll: true }); $('#termin').scrollIntoView({ behavior: mir ? 'auto' : 'smooth' }); if (!mir) tk.animate({ opacity: [0, 1], transform: ['translateY(14px)', 'none'] }, { duration: 380, easing: 'cubic-bezier(.23,1,.32,1)' }); }
  }
  const nazaj = () => { te.hidden = false; tk.hidden = true; S.ura = null; termin(); $('button', dn).closest('.te-2').scrollIntoView({ block: 'nearest' }); };
  function koledar(x) {
    const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`, a = new Date(x.t), b = new Date(x.t + x.m * 6e4);
    const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pramen//demo//SL', 'BEGIN:VEVENT', `UID:${x.t}@pramen.example`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(a)}`, `DTEND:${f(b)}`, `SUMMARY:Friseur Pramen (Demo): ${x.s.join('\\, ')}`, 'LOCATION:Trg pod lipo 4', 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Friseur', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); l.download = 'pramen-termin.ics'; l.click();
  }

  /* ---------- prej, potem ---------- */
  const pp = $('.pp-s'), ppi = $('input', pp); ppi.oninput = () => pp.style.setProperty('--p', ppi.value + '%');

  /* ---------- frizure ---------- */
  const F = [
    { i: 1, n: 'Scharfer Bob', o: 'Gerade Linie bis zum Kinn. Hält sechs Wochen, braucht morgens fünf Minuten.', k: 'z', s: ['strizenje', 'preliv'], a: 'Schwarzer kinnlanger Bob im Profil' },
    { i: 2, n: 'Freie Locken', o: 'Wir schneiden sie trocken, Locke für Locke. Zu Hause nur Creme und Luft.', k: 'z', s: ['strizenje', 'maska'], a: 'Volle Naturlocken' },
    { i: 3, n: 'Mittlerer Fade', o: 'Übergang ab Kopfmitte, oben genug Länge für Textur.', k: 'm', s: ['m-striz'], a: 'Herrenfrisur mit Fade' },
    { i: 4, n: 'Geflochtener Dutt', o: 'Für Hochzeiten und Abschlussbälle. Hält bis zum letzten Tanz.', k: 'z', s: ['svecana'], a: 'Flechtfrisur von hinten' },
    { i: 5, n: 'Natürliches Silber', o: 'Der Übergang zum eigenen Grau ohne harte Linie. Eine Tönung nimmt den Gelbstich.', k: 'z', s: ['strizenje', 'preliv'], a: 'Silbernes, schulterlanges Haar' }
  ];
  const tr = $('.trak'), dl = $('.po-d'); tr.innerHTML = F.map(f => `<button type="button" class="fr"><img src="../../../demo/pramen/slike/g${f.i}-700.webp" srcset="../../../demo/pramen/slike/g${f.i}-700.webp 700w, ../../../demo/pramen/slike/g${f.i}.webp 1760w" sizes="(max-width:760px) 300px, 31vw" alt="${f.a}" width="1760" height="2352" loading="lazy" draggable="false"><b>${f.n}</b></button>`).join('');
  let odprta; $$('.fr', tr).forEach((b, i) => b.onclick = () => { odprta = F[i]; const g = $('img', dl); g.src = `../../../demo/pramen/slike/g${odprta.i}.webp`; g.alt = odprta.a; $('h2', dl).textContent = odprta.n; $('p', dl).textContent = odprta.o; dl.showModal(); });
  $('.x', dl).onclick = () => dl.close(); dl.addEventListener('click', e => e.target === dl && dl.close()); $('.g', dl).onclick = () => { dl.close(); S.foto = odprta.n; katerih(odprta.k, odprta.s); pojdi('#termin'); };
  const [gl, gd] = $$('.gv-p button'), kraj = () => { gl.disabled = tr.scrollLeft < 4; gd.disabled = tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 4; }; gl.onclick = () => tr.scrollBy({ left: -innerWidth * .6, behavior: mir ? 'auto' : 'smooth' }); gd.onclick = () => tr.scrollBy({ left: innerWidth * .6, behavior: mir ? 'auto' : 'smooth' }); tr.addEventListener('scroll', kraj, { passive: true }); addEventListener('resize', kraj); gl.disabled = true; new IntersectionObserver(([e]) => e.isIntersecting && kraj()).observe(tr);
  /* vlečenje z miško; na dotik drsi brskalnik sam */
  let vl = null; tr.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) vl = { x: e.clientX, s: tr.scrollLeft, v: 0, z: e.clientX }; });
  addEventListener('pointermove', e => { if (!vl) return; const d = e.clientX - vl.x; if (Math.abs(d) > 6) tr.classList.add('vl'); if (tr.classList.contains('vl')) { tr.scrollLeft = vl.s - d; vl.v = .7 * vl.v + .3 * (e.clientX - vl.z); } vl.z = e.clientX; });
  addEventListener('pointerup', () => { if (!vl) return; let v = vl.v; vl = null; if (!tr.classList.contains('vl')) return; addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); }, { capture: true, once: true }); setTimeout(() => { if (mir) return tr.classList.remove('vl'); (function k() { if (vl) return; v *= .94; tr.scrollLeft -= v; Math.abs(v) > .5 ? requestAnimationFrame(k) : tr.classList.remove('vl'); })(); }, 0); });

  /* ---------- nega ---------- */
  const I = [{ id: 'sampon', n: 'Shampoo', c: 19, x: 24.7, y: 60 }, { id: 'maska', n: 'Maske', c: 26, x: 44.6, y: 76 }, { id: 'olje', n: 'Öl', c: 22, x: 61.7, y: 74 }, { id: 'krtaca', n: 'Bürste', c: 31, x: 75.6, y: 34 }];
  const V = [['Wie ist Ihr Haar nach zwei Tagen?', [['Fettig am Ansatz', { sampon: 2 }], ['Trocken in den Spitzen', { maska: 2, olje: 1 }], ['Irgendwo dazwischen', { sampon: 1 }]]], ['Färben Sie es?', [['Ja', { maska: 2, sampon: 1 }], ['Nein', { krtaca: 1 }]]], ['Was ärgert Sie morgens am meisten?', [['Knoten', { krtaca: 3 }], ['Es fliegt in alle Richtungen', { olje: 3 }], ['Kein Volumen', { sampon: 2, krtaca: 1 }]]]];
  const kz = $('.kviz'), kos = {}; let kk = 0, toc = {};
  $('.ne-s').insertAdjacentHTML('beforeend', I.map(i => `<button type="button" class="tk" style="left:${i.x}%;top:${i.y}%" aria-pressed="false" aria-label="${i.n}, ${i.c} Euro, für mich zurücklegen">+<span>${i.n}, ${i.c} €</span></button>`).join('')); const tg = $$('.tk');
  tg.forEach((b, n) => b.onclick = () => { const i = I[n].id; kos[i] ? delete kos[i] : kos[i] = 1; kosara(); });
  function kviz(fok) {
    if (kk < V.length) { kz.innerHTML = `<p>${V[kk][0]}</p><div>${V[kk][1].map(o => `<button type="button">${o[0]}</button>`).join('')}</div>`; $$('button', kz).forEach((b, i) => b.onclick = e => { const o = V[kk][1][i][1]; for (const x in o) toc[x] = (toc[x] || 0) + o[x]; kk++; kviz(!e.detail); }); }
    else { const n = I.slice().sort((a, b) => (toc[b.id] || 0) - (toc[a.id] || 0)).slice(0, 2); tg.forEach((b, i) => b.classList.toggle('pri', n.includes(I[i]))); kz.innerHTML = `<p>Für Sie: ${n[0].n} und ${n[1].n}. Reicht zwei Monate.</p><div><button type="button">Beides zurücklegen, ${n[0].c + n[1].c} €</button><button type="button">Neu beginnen</button></div>`; const [a, b] = $$('button', kz); a.onclick = () => { n.forEach(x => kos[x.id] = kos[x.id] || 1); kosara(); }; b.onclick = e => { kk = 0; toc = {}; tg.forEach(x => x.classList.remove('pri')); kviz(!e.detail); }; }
    fok && $('button', kz).focus(); if (!mir && kk) kz.animate({ opacity: [0, 1], transform: ['translateX(18px)', 'none'] }, { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
  }
  function kosara() {
    const L = I.filter(i => kos[i.id]), v = L.reduce((a, i) => a + i.c * kos[i.id], 0); tg.forEach((b, n) => { const da = !!kos[I[n].id]; b.setAttribute('aria-pressed', da); b.firstChild.data = da ? '✓' : '+'; });
    $('.kos ul').innerHTML = L.map(i => `<li>${i.n}, ${i.c} €<span><button type="button" data-i="${i.id}" data-d="-1" aria-label="${i.n}: eins weniger">−</button>${kos[i.id]}<button type="button" data-i="${i.id}" data-d="1" aria-label="${i.n}: eins mehr">+</button></span></li>`).join(''); $('.kos-v').textContent = v ? eur(v) : 'Noch nichts. Tippen Sie auf ein Produkt im Bild.'; $('#odlozi').disabled = !v; $('#kos-s').textContent = '';
    $$('.kos li button').forEach(b => b.onclick = () => { const { i, d } = b.dataset; kos[i] = Math.min(9, kos[i] + +d); if (kos[i] < 1) delete kos[i]; kosara(); const n = $(`.kos [data-i="${i}"][data-d="${d}"]`); n && n.focus(); });
  }
  $('#odlozi').onclick = () => { const n = Object.values(kos).reduce((a, b) => a + b, 0); for (const k in kos) delete kos[k]; kosara(); $('#kos-s').textContent = `Zurückgelegt (${n}). Sie zahlen und holen es beim Besuch ab. Demo: Die Bestellung ist nicht echt.`; };
  kviz(); kosara();

  /* ---------- darilni bon ---------- */
  const zz = $('.zn-z'), bon = $('.bon'), bi = $('#b-ime'), bs = $('#b-spor'); let znes = 50;
  zz.insertAdjacentHTML('beforeend', [30, 50, 80, 120].map(z => `<button type="button" aria-pressed="${z === 50}">${z} €</button>`).join('')); $$('button', zz).forEach(b => b.onclick = () => { znes = parseInt(b.textContent); izberi($$('button', zz), b); bonI(); });
  const crte = Array.from({ length: 46 }, (_, i) => { const y = 158 + i * 2.5, a = Math.sin(i * .9) * 13; return { d: [[-20, y + a], [150, y - 75 + a], [300, y + 85 - a], [470, y], [580, y - 60 + a], [660, y - 25 - a]], t: (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1, w: 1.5 + (i * 7 % 5) * .8 }; });
  const pot = d => `M${d[0]}C${d[1]} ${d[2]} ${d[3]}S${d[4]} ${d[5]}`;
  const crtB = c => rgb(mesaj(barva.r[1], barva.r[2], .1 + c.t * .8));
  function bonI() { $('.bz').textContent = eur(znes); $('.bi').textContent = bi.value.trim() ? `Za: ${bi.value.trim()}` : 'Für jemand Besonderen'; $('.bs').textContent = bs.value.trim() || 'Alles Gute!'; $('svg', bon).innerHTML = crte.map(c => `<path d="${pot(c.d)}" fill="none" stroke="${crtB(c)}" stroke-width="${c.w}"/>`).join(''); }
  bi.oninput = bs.oninput = bonI; poBarvi.push(bonI);
  if (!mir && matchMedia('(hover:hover) and (pointer:fine)').matches) { const o = $('.bo-o'); let cx = 0, cy = 0, tx = 0, ty = 0, r = 0; const k = () => { cx += (tx - cx) * .12; cy += (ty - cy) * .12; bon.style.transform = `rotateX(${cy}deg) rotateY(${cx}deg)`; r = Math.abs(tx - cx) + Math.abs(ty - cy) > .02 ? requestAnimationFrame(k) : 0; }; const v = (x, y) => { tx = x; ty = y; r = r || requestAnimationFrame(k); }; o.addEventListener('pointermove', e => { const q = o.getBoundingClientRect(); v(((e.clientX - q.left) / q.width - .5) * 16, -((e.clientY - q.top) / q.height - .5) * 12); }); o.addEventListener('pointerleave', () => v(0, 0)); }
  $('#b-pre').onclick = async () => {
    await Promise.all([document.fonts.load('850 100px Ysabeau'), document.fonts.load('850 74px "Ysabeau Stevke"', '0 €')]); const c = platno(1920, 1200), x = c.getContext('2d'); x.scale(3, 3); x.fillStyle = getComputedStyle(bon).backgroundColor; x.fillRect(0, 0, 640, 400); crte.forEach(l => { x.strokeStyle = crtB(l); x.lineWidth = l.w; x.stroke(new Path2D(pot(l.d))); });
    x.fillStyle = '#fff'; x.textBaseline = 'top'; x.font = '900 34px Ysabeau'; x.fillText('Pramen', 45, 32); x.textAlign = 'right'; x.font = '850 74px "Ysabeau Stevke"'; x.fillText(eur(znes), 595 - Math.max(0, x.measureText(eur(znes)).actualBoundingBoxRight), 24); x.textAlign = 'left'; x.font = '800 28px Ysabeau'; x.fillText($('.bi').textContent, 45, 312, 550); x.font = '650 18px Ysabeau'; x.fillText($('.bs').textContent, 45, 346, 550); x.font = '600 11px Ysabeau'; x.fillText('Demogutschein, nicht einlösbar.', 45, 374); prenesi(c, 'pramen-darilni-bon.png');
  };

  /* ---------- odpiralni čas ---------- */
  const zd = new Date(), mi = zd.getHours() * 60 + zd.getMinutes(), od = ODP[zd.getDay()];
  const naslOdp = () => { for (let i = 1; i < 8; i++) { const d = (zd.getDay() + i) % 7; if (ODP[d]) return i === 1 ? `morgen um ${ODP[d][0]}:00` : `am ${['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][d]} um ${ODP[d][0]}:00`; } };
  const stanje = od && mi >= od[0] * 60 && mi < od[1] * 60 ? `Geöffnet bis ${od[1]}:00` : od && mi < od[0] * 60 ? `Wir öffnen heute um ${od[0]}:00` : `Wir öffnen ${naslOdp()}`;
  $('#stanje').textContent = stanje; $('.kj tbody').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<tr${d === zd.getDay() ? ' class="da"' : ''}><th scope="row">${DNI[d][0].toUpperCase() + DNI[d].slice(1)}</th><td>${ODP[d] ? `${ODP[d][0]}:00–${ODP[d][1]}:00` : 'zu'}</td></tr>`).join('');

  /* ---------- klepet ---------- */
  const kl = $('.klepet'), kp = $('.kp'), kh = $('.kh'), kf = $('form', kl), ki = $('input', kf); let odKje;
  const prvi = () => { for (let i = 0; i < 14; i++) { const p = prosti(dni[i], 'kdorkoli', 60); if (p.length) return `${i === 0 ? 'Heute' : i === 1 ? 'Morgen' : DNI[dni[i].getDay()][0].toUpperCase() + DNI[dni[i].getDay()].slice(1)}, ${dni[i].getDate()}. ${MES[dni[i].getMonth()]}, ob ${hm(p[0].m)}. Dela ${p[0].e.ime}.`; } return 'In den nächsten zwei Wochen sind wir ausgebucht.'; };
  const cena = t => { const s = [[/schnitt|schneid/i, 0], [/balayage|strähn/i, 2], [/tönung|glanz/i, 3], [/föhn|fön/i, 4], [/mask|pflege/i, 5], [/fest|hochsteck|hochzeit/i, 6]].find(x => x[0].test(t)); if (/bart/i.test(t)) return `Bart formen kostet ${C.m[1][2][0]} €.`; const c = C.z[s ? s[1] : 1]; return `${c[1]} kostet von ${c[2][0]} bis ${c[2][2]} €, je nach Haarlänge.${s && !s[1] ? ` Ein Herrenschnitt kostet ${C.m[0][2][0]} €, ein Kinderschnitt ab ${C.o[0][2][0]} €.` : ''}`; };
  const O = [
    [/termin|frei|buch|wann/i, 'Wann ist der nächste freie Termin?', () => [prvi(), 'Termin wählen', '#termin']], [/preis|kost|wie ?viel|teuer/i, 'Was kostet Färben?', t => [cena(t), 'Besuch zusammenstellen', '#obisk']],
    [/allerg|empfindlich|schwanger/i, 'Ich habe empfindliche Kopfhaut', () => ['Vor dem Färben machen wir 48 Stunden vorher einen Hauttest. Schreiben Sie uns das bei der Buchung. Bei einer bekannten Allergie sprechen Sie vorher mit Ihrem Arzt.', 'Termin buchen', '#termin']], [/absag|verschieb|verspät|storn/i, 'Wie verschiebe ich einen Termin?', () => ['Tippen Sie im bestätigten Termin auf Verschieben oder Absagen. Bis 24 Stunden vorher ist es kostenlos.', 'Termin ansehen', '#termin']],
    [/park|wo\b|adresse|auto|fahrrad/i, 'Wo sind Sie?', () => ['Trg pod lipo 4. Die Stadt ist erfunden, das Navi bringt Sie also nicht hin.', 'Salon ansehen', '#kje']], [/geöffnet|offen|uhr|öffnung|lange/i, 'Wie lange haben Sie geöffnet?', () => [stanje + '.', 'Alle Öffnungszeiten', '#kje']], [/gutschein|geschenk/i, 'Haben Sie Gutscheine?', () => ['Ja, von 30 bis 120 €. Name und Glückwunsch schreiben Sie selbst.', 'Gutschein erstellen', '#bon']]
  ];
  const rec = (t, j) => { const p = document.createElement('p'); if (j) p.className = 'j'; p.textContent = t; kp.append(p); if (!mir) p.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 200, easing: 'cubic-bezier(.23,1,.32,1)' }); kp.scrollTop = 1e6; };
  function odgovori(t, o) { rec(t, true); const r = (o || O.find(x => x[0].test(t)) || [0, 0, () => ['Das weiß ich nicht. Schreiben Sie die Frage in die Buchung, ein Mensch antwortet Ihnen.', 'Zur Buchung', '#termin']])[2](t); setTimeout(() => { rec(r[0]); const a = document.createElement('a'); a.href = r[2]; a.textContent = r[1]; a.onclick = () => zapriK(); kp.append(a); kp.scrollTop = 1e6; }, mir ? 0 : 450); }
  kh.innerHTML = O.map(o => `<button type="button">${o[1]}</button>`).join(''); $$('button', kh).forEach((b, i) => b.onclick = () => odgovori(O[i][1], O[i])); kf.onsubmit = e => { e.preventDefault(); const t = ki.value.trim(); if (t) { ki.value = ''; odgovori(t); } };
  function zapriK(f) { kl.hidden = true; $('.vpr').setAttribute('aria-expanded', 'false'); f && odKje && odKje.focus(); }
  $$('.vp').forEach(b => b.onclick = () => { if (!kl.hidden) return zapriK(true); odKje = b; kl.hidden = false; $('.vpr').setAttribute('aria-expanded', 'true'); if (!kp.children.length) rec('Guten Tag! Was möchten Sie wissen?'); (matchMedia('(pointer:fine)').matches ? ki : $('.x', kl)).focus({ preventScroll: true }); });
  $('.x', kl).onclick = () => zapriK(true); kl.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); zapriK(true); } });

  /* ---------- začetek ---------- */
  nastavi(barva, true); katerih('z'); bonI();
  const star = shr(); if (star && star.t > Date.now() && E.some(e => e.id === star.kdo)) potrjeno(star);
  if (!html.classList.contains('v-okvirju')) { let b; try { b = B.find(x => x.id === localStorage.pramenBarva); } catch (e) { /* brez shrambe */ } if (b && b !== barva) nastavi(b); }
})();
