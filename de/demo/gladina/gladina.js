(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], om = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mes = (a, b, t) => a + (b - a) * t, gl = t => t * t * (3 - 2 * t);
  const mir = matchMedia('(prefers-reduced-motion:reduce)').matches, kor = document.documentElement, st = (n, d = 0) => n.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  if (mir) kor.classList.add('mir');
  const zaslon = (e, f, m = '0px') => { let v = false; new IntersectionObserver(a => { v = a.at(-1).isIntersecting; f?.(v); }, { rootMargin: m }).observe(e); return () => v; };

  /* glava */
  const gla = $('.gl'), men = $('.men');
  const zapri = () => { gla.classList.remove('od'); men.setAttribute('aria-expanded', false); men.textContent = 'Menü'; };
  men.onclick = () => { const o = gla.classList.toggle('od'); men.setAttribute('aria-expanded', o); men.textContent = o ? 'Schließen' : 'Menü'; };
  $$('.gl nav a').forEach(a => a.onclick = zapri); addEventListener('keydown', e => e.key === 'Escape' && zapri());

  /* od travnika do bazena */
  const film = $('.film'), oder = $('.oder'), pok = matchMedia('(max-aspect-ratio:1/1)'), bes = $$('.b').map(e => ({ e, a: +e.dataset.a, b: +e.dataset.b })), traka = $('.dnevi i'), dan = $('.dnevi b'), danS = $('span', dan);
  const N = pok.matches ? 73 : 109, trak = kadri($('canvas', oder), { n: N, naj: pok.matches ? 900 : 1600, mesaj: true, fx: () => .5, fy: .6, pot: i => `../../../demo/gladina/film/${pok.matches ? 'm' : 'd'}/${String(i).padStart(3, '0')}.webp` });
  const DNI = [[0, 1], [.19, 9], [.37, 27], [.6, 58], [.78, 62], [1, 70]]; let fp = 0, fc = mir ? 1 : 0;
  const odsek = q => { const k = [[0, 0], [.1, .02], [.32, .235], [.4, .26], [.56, .49], [.62, .5], [.78, .75], [.82, .76], [.97, 1], [1, 1]]; for (let i = 1; i < k.length; i++) if (q <= k[i][0]) return mes(k[i - 1][1], k[i][1], (q - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return 1; };
  function risiFilm(q) {
    trak.risi(odsek(q));
    bes.forEach(({ e, a, b }, i) => { const v = mir ? i === bes.length - 1 : q >= a && q < b, n = mir ? 1 : Math.min(a ? om((q - a) / .035) : 1, om((b - q) / .035)); e.style.visibility = v ? 'visible' : 'hidden'; e.style.opacity = n; e.style.transform = mir ? '' : `translateY(${(q - a < .04 ? 1 - n : n - 1) * 26}px)`; });
    let d = 70; for (let i = 1; i < DNI.length; i++) if (q <= DNI[i][0]) { d = mes(DNI[i - 1][1], DNI[i][1], (q - DNI[i - 1][0]) / (DNI[i][0] - DNI[i - 1][0])); break; }
    const x = d / 70; danS.textContent = Math.round(d); traka.style.transform = `scaleX(${x})`; dan.style.transform = `translateX(${x * (traka.parentNode.clientWidth - dan.offsetWidth)}px)`;
    oder.style.setProperty('--noc', om((q - .8) / .14)); gla.classList.toggle('noc', q > .84);
  }
  trak.nalozi();

  /* kras */
  const kras = $('.kras'), krI = $('.kr-s img');

  /* napis, ki se potopi */
  const crta = $('.crta'), cv = $('.cr-o canvas'), cx = cv.getContext('2d'), vid = $('.cr-o video'), crL = $$('.cr-l li'); let nad, pod, cW, cH, cg, nh = 0;
  function napis() {
    cg = Math.min(devicePixelRatio || 1, 2); cW = cv.clientWidth; cH = cv.clientHeight; cv.width = cW * cg; cv.height = cH * cg;
    const vr = cW < 760 ? ['Unter', 'Wasser wird', 'die Welt still'] : ['Unter Wasser wird', 'die Welt still'], f = Math.min(cW * (cW < 760 ? .165 : .112), cH * .19);
    const nar = b => { const c = document.createElement('canvas'), g = c.getContext('2d'); nh = f * 1.02 * vr.length + f * .3; c.width = cW * cg; c.height = nh * cg; g.scale(cg, cg); g.font = `400 ${f}px Marcellus,serif`; g.textAlign = 'center'; g.letterSpacing = -f * .02 + 'px'; g.fillStyle = b; vr.forEach((v, i) => g.fillText(v, cW / 2, f * (.92 + i * 1.02))); return c; };
    nad = nar('#07323A'); pod = nar('#E9FFFA');
  }
  function risiCrto(q, t) {
    if (!nad) return; const iH = Math.max(cH, cW * 9 / 16), L = (cH - iH) / 2 + iH * .468, y0 = mes(L - nh * 1.12, L + iH * .035, gl(om(q / .52))); cx.clearRect(0, 0, cv.width, cv.height);
    cx.save(); cx.beginPath(); cx.rect(0, 0, cv.width, L * cg); cx.clip(); cx.drawImage(nad, 0, y0 * cg); cx.restore();
    const k = 3, z = Math.max(0, L - y0); const zg = 1 - om((q - .54) / .12); cx.globalAlpha = .94 * zg;
    for (let y = z; y < nh; y += k) { const g = y0 + y - L, a = Math.min(1, g / 30) * (cW < 760 ? 5 : 11), dx = Math.sin(g * .034 - t * 1.5) * a + Math.sin(g * .087 + t * 2.1) * a * .4, s = 1 + .035 * Math.min(1, g / 60); cx.drawImage(pod, 0, y * cg, cv.width, k * cg, (dx - (s - 1) * cW / 2) * cg, (y0 + y) * cg, cv.width * s, k * cg + .6); }
    cx.globalAlpha = 1; crL.forEach((e, i) => { const v = om((q - .66 - i * .05) / .1); e.style.opacity = v; e.style.transform = `translateY(${(1 - v) * 24}px)`; });
  }
  document.fonts.load('400 90px Marcellus').then(() => { napis(); if (mir) risiCrto(1, 0); });
  const vCrti = zaslon(crta, v => { if (v && !vid.src) vid.src = vid.dataset.src; if (mir) return; v ? vid.play().catch(() => { }) : vid.pause(); }, '300px');

  /* prava gladina: višinsko polje v WebGL */
  const PL = [['morska', 'Meeresblau', '#2F8C8E', null], ['pesek', 'Sand', '#CDBB94', [.93, .82, .6]], ['graf', 'Schiefer', '#3C4A52', [.3, .38, .44]], ['oljka', 'Olive', '#6E8156', [.5, .62, .36]], ['bela', 'Weiß', '#DDE6E4', [.95, 1, 1]]];
  $('.bar').insertAdjacentHTML('beforeend', PL.map(([, n, c], i) => `<label><input type="radio" name="plo" value="${i}" ${i ? '' : 'checked'}><i style="--c:${c}"></i>${n}</label>`).join(''));
  const voda = (() => {
    const c = $('.pr-v canvas'), pr = $('.pr-v'), g = mir ? null : c.getContext('webgl2', { antialias: false, alpha: false });
    if (!g || !g.getExtension('EXT_color_buffer_float') && !g.getExtension('EXT_color_buffer_half_float')) { c.remove(); $('.pr-n').remove(); return null; }
    const V = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`, H = `#version 300 es
precision highp float;in vec2 v;out vec4 o;`;
    const prog = f => { const p = g.createProgram(); [[g.VERTEX_SHADER, V], [g.FRAGMENT_SHADER, H + f]].forEach(([t, s]) => { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); }); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); const u = {}; return { p, u: n => u[n] ??= g.getUniformLocation(p, n) }; };
    const kor = prog(`uniform sampler2D t;uniform vec2 d;uniform vec4 k;uniform float r;void main(){vec2 s=texture(t,v).rg;float a=(texture(t,v+vec2(d.x,0)).r+texture(t,v-vec2(d.x,0)).r+texture(t,v+vec2(0,d.y)).r+texture(t,v-vec2(0,d.y)).r)*.25;s.g+=(a-s.r)*1.9;s.g*=.988;s.r+=s.g;s.r*=.999;if(k.w>0.){vec2 q=(v-k.xy)*vec2(r,1);s.r-=k.w*exp(-dot(q,q)/(k.z*k.z));}o=vec4(s,0,1);}`);
    const ris = prog(`uniform sampler2D t,m;uniform vec2 d,mm;uniform float T,r,n;uniform vec4 b;
float ka(vec2 p){vec2 i=p;float c=1.;for(int k=0;k<4;k++){float t=T*.5*(1.-3.2/float(k+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
void main(){float l=texture(t,v-vec2(d.x,0)).r,R=texture(t,v+vec2(d.x,0)).r,D=texture(t,v-vec2(0,d.y)).r,U=texture(t,v+vec2(0,d.y)).r,C=texture(t,v).r;vec2 q=vec2(l-R,D-U);float lap=(l+R+D+U-4.*C);
vec2 w=vec2(sin(v.y*21.+T*1.1)+sin(v.x*13.-T*.8),cos(v.x*17.+T)+cos(v.y*11.-T*.7))*.0016;vec2 x=(v+w+q*.16-.5)*mm+.5;vec3 k=texture(m,vec2(x.x,1.-x.y)).rgb;float y=dot(k,vec3(.3,.59,.11));k=mix(k,b.rgb*(.35+y*1.35),b.a);
vec2 e=mod((v+q*.2)*vec2(r,1.)*8.,6.2831)-250.;float a=ka(e);vec3 dn=k*(.86+a*.95+clamp(-lap*7.,-.35,1.6))+vec3(.02,.09,.1);
float g1=exp(-pow(length((v+q*.3-vec2(.12,.5))*vec2(r,1.)),2.)*2.6)+exp(-pow(length((v+q*.3-vec2(.9,.44))*vec2(r,1.)),2.)*2.6);vec3 no=k*vec3(.05,.12,.17)+k*vec3(.62,1.2,1.25)*g1*(1.+a*.7+clamp(-lap*9.,-.4,2.))+vec3(.18,.42,.42)*g1*.28;
vec3 N=normalize(vec3(q*9.,1.));float s=pow(max(0.,dot(N,normalize(vec3(-.35,.5,.8)))),90.);o=vec4(mix(dn,no,n)+s*mix(.75,.3,n),1);}`);
    const B = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, B); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    let A, S, sw, sh, W, Hh, sl = null, st = { b: [1, 1, 1, 0], n: 0 }, ci = { b: [1, 1, 1, 0], n: 0 }, kap = [], zad = 0, dot = false;
    const cil = () => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, sw, sh, 0, g.RGBA, g.HALF_FLOAT, null); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(a => g.texParameteri(g.TEXTURE_2D, ...a)); const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); return { t, f }; };
    const vel = () => { const k = Math.min(devicePixelRatio || 1, 1.5); W = c.width = c.clientWidth * k | 0; Hh = c.height = c.clientHeight * k | 0; const r = W / Hh; sh = 220; sw = Math.round(sh * r); A = cil(); S = cil(); };
    const kaplja = (x, y, m = .05, r = .035) => kap.length < 12 && kap.push([x, y, r, m]);
    const tocka = (e, m) => { const r = c.getBoundingClientRect(); kaplja((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, m); if (!dot) { dot = true; $('.pr-n').classList.add('st'); } zad = performance.now(); };
    let pz = 0; pr.addEventListener('pointermove', e => { if (e.timeStamp - pz > 24) { pz = e.timeStamp; tocka(e, .035); } }); pr.addEventListener('pointerdown', e => tocka(e, .16));
    const im = new Image(); im.src = `../../../demo/gladina/slike/mozaik-${innerWidth > 1100 ? 2048 : 1024}.webp`;
    const vidno = zaslon(pr, v => { if (v && !sl && im.complete && im.naturalWidth) naloz(); }, '200px'), naloz = () => { vel(); sl = g.createTexture(); g.bindTexture(g.TEXTURE_2D, sl); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.MIRRORED_REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.MIRRORED_REPEAT); };
    addEventListener('resize', () => sl && vel());
    return {
      nast: (b, n) => { if (b !== undefined) ci.b = b ? [...b, 1] : [...ci.b.slice(0, 3), 0]; if (n !== undefined) ci.n = n; },
      risi(t) {
        if (!vidno()) return; if (!sl) { if (im.complete && im.naturalWidth) naloz(); else return; } if (t - zad > 2600) { zad = t - 900 * Math.random(); kaplja(.15 + Math.random() * .7, .2 + Math.random() * .6, .1); }
        st.b = st.b.map((v, i) => mes(v, ci.b[i], .07)); st.n = mes(st.n, ci.n, .06);
        g.useProgram(kor.p); g.viewport(0, 0, sw, sh); g.uniform2f(kor.u('d'), 1 / sw, 1 / sh); g.uniform1f(kor.u('r'), sw / sh); g.activeTexture(g.TEXTURE0);
        for (let i = 0; i < 2; i++) { g.bindFramebuffer(g.FRAMEBUFFER, S.f); g.bindTexture(g.TEXTURE_2D, A.t); const k = kap.shift() || [0, 0, 1, 0]; g.uniform4f(kor.u('k'), ...k); g.drawArrays(g.TRIANGLES, 0, 3);[A, S] = [S, A]; }
        g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, W, Hh); g.useProgram(ris.p); g.bindTexture(g.TEXTURE_2D, A.t); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, sl); g.uniform1i(ris.u('m'), 1); g.uniform2f(ris.u('d'), 1 / sw, 1 / sh); const r = W / Hh, ri = 16 / 9; g.uniform2f(ris.u('mm'), r > ri ? 1 : r / ri, r > ri ? ri / r : 1); g.uniform1f(ris.u('T'), t / 1000 % 600); g.uniform1f(ris.u('r'), r); g.uniform1f(ris.u('n'), st.n); g.uniform4f(ris.u('b'), ...st.b); g.drawArrays(g.TRIANGLES, 0, 3);
      }
    };
  })();
  $$('[name=plo]').forEach(e => e.onchange = () => { voda?.nast(PL[e.value][3]); stanje.plo = +e.value; racun(); }); $$('[name=ura]').forEach(e => e.onchange = () => voda?.nast(undefined, +e.value));

  /* konfigurator */
  const OB = [['pravokoten', 'Rechteck', '0'], ['mehak', 'Weich', '9px'], ['kapsula', 'Kapsel', '99px'], ['okrogel', 'Rund', '50%']], DO = [['pok', 'Abdeckung', 0], ['crp', 'Wärmepumpe', 4900], ['sol', 'Salzelektrolyse', 1900], ['tok', 'Gegenstromanlage', 5200], ['luc', 'Unterwasserlicht', 1300], ['cis', 'Regenwasserzisterne', 6400]];
  const f = $('.ko-n'), rc = $('.ko-r canvas'), rx = rc.getContext('2d'), stanje = { o: 0, l: 9, w: 3.75, d: 1.5, plo: 0, dod: new Set(['pok']) }; let ziv = { l: 9, w: 3.75, d: 1.5, r: .02 }, risanje = 0;
  $('.obl').insertAdjacentHTML('beforeend', OB.map(([v, n, r], i) => `<label><input type="radio" name="o" value="${i}" ${i ? '' : 'checked'}><span><i style="--r:${r};${i === 3 ? 'width:26px;height:26px' : ''}"></i>${n}</span></label>`).join('')); $('.dod').insertAdjacentHTML('beforeend', DO.map(([v, n]) => `<label><input type="checkbox" name="${v}" ${v === 'pok' ? 'checked' : ''}><span>${n}</span></label>`).join(''));
  const mere = () => { const { o, l, w, d } = stanje; if (o === 3) return { l: w, w, r: w / 2, d }; return { l: Math.max(l, w), w, d, r: [.02, .7, w / 2][o] }; };
  function izracun() {
    const m = mere(), A = m.l * m.w - (4 - Math.PI) * m.r * m.r, O = 2 * (m.l + m.w) - 8 * m.r + 2 * Math.PI * m.r, v = A * (m.d - .12), c = 11500 + A * 390 + O * m.d * 265 + v * 120 + (stanje.o === 3 ? 2400 : stanje.o === 2 ? 1700 : 0) + DO.reduce((s, [k, , p]) => s + (stanje.dod.has(k) ? p || 2600 + A * 145 : 0), 0);
    return { m, A, v, c, h: v / 1.3, t: Math.round(7 + A / 16 + stanje.dod.size * .35) };
  }
  let cenaZ = 0, cenaR = 0;
  function racun() {
    const r = izracun(); $('#k-v').textContent = st(r.v) + ' m³'; $('#k-p').textContent = r.h < 30 ? st(r.h) + ' Std.' : st(r.h / 24, 1) + ' Tage'; $('#k-g').textContent = r.t + ' Wochen'; if (r.t === 5) $('#k-g').textContent = '5 Wochen';
    const c = [Math.round(r.c * .94 / 500) * 500, Math.round(r.c * 1.07 / 500) * 500], od = cenaZ || c[0], raz = c[1] / c[0], z = performance.now(), pisi = n => $('#cena').textContent = `${st(Math.round(n / 500) * 500)} bis ${st(Math.round(n * raz / 500) * 500)} €`; cancelAnimationFrame(cenaR);
    const ko = t => { const k = mir ? 1 : om((t - z) / 350); cenaZ = mes(od, c[0], 1 - (1 - k) ** 3); pisi(cenaZ); if (k < 1) cenaR = requestAnimationFrame(ko); else $('#cena').textContent = `${st(c[0])} bis ${st(c[1])} €`; }; ko(z);
    $$('.dr', f).forEach(e => { const i = $('input', e); $('output', e).textContent = st(+i.value, i.name === 'w' && +i.value * 4 % 2 ? 2 : 1) + ' m'; i.style.setProperty('--d', (i.value - i.min) / (i.max - i.min) * 100 + '%'); i.setAttribute('aria-valuetext', $('output', e).textContent); });
    const lz = stanje.o === 3; f.l.disabled = lz; f.l.closest('label').style.opacity = lz ? .4 : 1; $('.dr span', f).firstChild.textContent = 'Länge '; f.w.closest('label').querySelector('span').firstChild.textContent = lz ? 'Durchmesser ' : 'Breite ';
    rc.setAttribute('aria-label', `Zeichnung des Pools: ${OB[stanje.o][1]}, ${st(r.m.l, 1)} mal ${st(r.m.w, 1)} Meter, Tiefe ${st(r.m.d, 1)} Meter`); if (!risanje) risanje = requestAnimationFrame(korak);
  }
  const TON = ['#2F8C8E', '#CDBB94', '#4A5A62', '#7F9166', '#DCE6E4'];
  function obris(l, w, r, z) { const p = [], n = 18, a = l / 2, b = w / 2; r = Math.min(r, a, b); [[a - r, b - r, 0], [r - a, b - r, 1], [r - a, r - b, 2], [a - r, r - b, 3]].forEach(([x, y, k]) => { for (let i = 0; i <= n; i++) { const u = (k + i / n) * Math.PI / 2; p.push([x + Math.cos(u) * r, y + Math.sin(u) * r, z]); } }); return p; }
  let vt = 0;
  function risba() {
    const W = rc.clientWidth, H = rc.clientHeight, g = Math.min(devicePixelRatio || 1, 2); if (rc.width !== Math.round(W * g)) { rc.width = Math.round(W * g); rc.height = Math.round(H * g); } rx.setTransform(g, 0, 0, g, 0, 0); rx.clearRect(0, 0, W, H);
    const { l, w, r, d } = ziv, s = Math.min(W / ((l + w) * .866 + 3.4), H / ((l + w) * .46 + d * .4 + 3.2)), P = ([x, y, z]) => [W / 2 + (x - y) * .866 * s, H * .5 + (x + y) * .46 * s - z * .86 * s], pot = t => { rx.beginPath(); t.forEach((p, i) => rx[i ? 'lineTo' : 'moveTo'](...P(p))); rx.closePath(); };
    const ton = TON[stanje.plo]; pot(obris(l + 2.2, w + 2.2, .05, 0)); rx.fillStyle = '#ECEBE4'; rx.fill(); pot(obris(l + 2.2, w + 2.2, .05, 0).map(p => p)); rx.strokeStyle = 'rgba(7,50,58,.18)'; rx.lineWidth = 1; rx.stroke();
    rx.save(); pot(obris(l + 2.2, w + 2.2, .05, 0)); rx.clip(); rx.strokeStyle = 'rgba(7,50,58,.1)'; for (let i = -12; i <= 12; i++) { rx.beginPath(); rx.moveTo(...P([i, -9, 0])); rx.lineTo(...P([i, 9, 0])); rx.moveTo(...P([-12, i, 0])); rx.lineTo(...P([12, i, 0])); rx.stroke(); } rx.restore();
    pot(obris(l + .7, w + .7, r + .35, 0)); rx.fillStyle = '#fff'; rx.fill();
    const rob = obris(l, w, r, 0); rx.save(); pot(rob); rx.clip(); pot(rob); rx.fillStyle = ton; rx.fill();
    rob.forEach((p, i) => { const q = rob[(i + 1) % rob.length], nx = q[1] - p[1], sv = om(.5 + (nx * .7 - (q[0] - p[0]) * .4) / (Math.hypot(q[0] - p[0], nx) || 1) * .5); rx.beginPath(); rx.moveTo(...P(p)); rx.lineTo(...P(q)); rx.lineTo(...P([q[0], q[1], -d])); rx.lineTo(...P([p[0], p[1], -d])); rx.closePath(); rx.fillStyle = `rgba(4,30,36,${.08 + sv * .34})`; rx.fill(); });
    pot(obris(l, w, r, -d)); rx.fillStyle = ton; rx.fill(); rx.fillStyle = 'rgba(255,255,255,.12)'; rx.fill(); rx.save(); rx.clip(); rx.strokeStyle = 'rgba(255,255,255,.28)'; for (let i = -16; i <= 16; i++) { rx.beginPath(); rx.moveTo(...P([i / 2, -4, -d])); rx.lineTo(...P([i / 2, 4, -d])); rx.moveTo(...P([-8, i / 2, -d])); rx.lineTo(...P([8, i / 2, -d])); rx.stroke(); } rx.restore();
    pot(obris(l, w, r, -.12)); const [, y1] = P([-l / 2, -w / 2, 0]), [, y2] = P([l / 2, w / 2, 0]), gr = rx.createLinearGradient(0, y1, 0, y2); gr.addColorStop(0, 'rgba(150,222,218,.42)'); gr.addColorStop(1, 'rgba(18,110,122,.66)'); rx.fillStyle = gr; rx.fill(); rx.clip(); rx.strokeStyle = 'rgba(255,255,255,.5)'; rx.lineWidth = 1.4;
    for (let k = 0; k < 7; k++) { const y = -w / 2 + (k + .5) * w / 7; rx.beginPath(); for (let i = 0; i <= 26; i++) { const x = -l / 2 + l * (.1 + (k * .37 % .5)) + i / 26 * l * .34; const p = P([x, y + Math.sin(i * .7 + vt * 1.6 + k) * .05, -.12]); rx[i ? 'lineTo' : 'moveTo'](...p); } rx.stroke(); }
    if (stanje.dod.has('pok')) { rx.beginPath(); const a = -l / 2, b = -l / 2 + l * .16;[[a - 1, -w, -.08], [b, -w, -.08], [b, w, -.08], [a - 1, w, -.08]].forEach((p, i) => rx[i ? 'lineTo' : 'moveTo'](...P(p))); rx.fillStyle = 'rgba(244,246,242,.95)'; rx.fill(); rx.strokeStyle = 'rgba(7,50,58,.25)'; for (let i = 0; i < 5; i++) { rx.beginPath(); rx.moveTo(...P([a + (b - a) * i / 5, -w, -.08])); rx.lineTo(...P([a + (b - a) * i / 5, w, -.08])); rx.stroke(); } }
    if (stanje.dod.has('luc')) [-.25, .25].forEach(k => { const [x, y] = P([l * k, -w / 2 + .05, -d * .5]), q = rx.createRadialGradient(x, y, 0, x, y, s * 1.3); q.addColorStop(0, 'rgba(255,240,200,.95)'); q.addColorStop(.15, 'rgba(255,225,160,.5)'); q.addColorStop(1, 'rgba(255,225,160,0)'); rx.fillStyle = q; rx.fillRect(x - s * 2, y - s * 2, s * 4, s * 4); }); rx.restore();
    /* človek za merilo */ const [hx, hy] = P([l / 2 + .75, -w / 2 - .2, 0]), h = 1.75 * .86 * s; rx.fillStyle = '#07323A'; rx.beginPath(); rx.arc(hx, hy - h * .92, h * .075, 0, 7); rx.fill(); rx.beginPath(); rx.roundRect(hx - h * .1, hy - h * .82, h * .2, h * .42, h * .07); rx.fill(); rx.beginPath(); rx.roundRect(hx - h * .085, hy - h * .48, h * .075, h * .48, h * .03); rx.roundRect(hx + h * .01, hy - h * .48, h * .075, h * .48, h * .03); rx.fill();
    /* kote */ rx.strokeStyle = rx.fillStyle = '#07323A'; rx.lineWidth = 1; rx.font = '600 15px "Instrument Sans",sans-serif'; rx.textAlign = 'center'; const kota = (a, b, t, ox, oy) => { const p = P(a), q = P(b); rx.beginPath(); rx.moveTo(...p); rx.lineTo(...q); rx.stroke();[p, q].forEach(e => { rx.beginPath(); rx.arc(...e, 2.5, 0, 7); rx.fill(); }); rx.fillText(t, (p[0] + q[0]) / 2 + ox, (p[1] + q[1]) / 2 + oy); };
    const e = 1.4; kota([-l / 2, w / 2 + e, 0], [l / 2, w / 2 + e, 0], st(l, 1) + ' m', -22, 20); kota([l / 2 + e, w / 2, 0], [l / 2 + e, -w / 2, 0], st(w, w * 4 % 2 > .01 && w * 4 % 2 < 1.99 ? 2 : 1) + ' m', 26, 18);
  }
  const vRisbi = zaslon(rc, v => v && !risanje && (risanje = requestAnimationFrame(korak)));
  function korak(t) { risanje = 0; vt = t / 1000; const m = mere(); let g = 0; for (const k in ziv) { const n = mir ? m[k] : mes(ziv[k], m[k], .16); if (Math.abs(n - m[k]) > .002) g = 1; else ziv[k] = m[k]; if (g) ziv[k] = n; } risba(); if (g || !mir && vRisbi()) risanje = requestAnimationFrame(korak); }
  f.addEventListener('input', e => { const n = e.target.name; if (n === 'o') stanje.o = +e.target.value; else if ('lwd'.includes(n)) stanje[n] = +e.target.value; else e.target.checked ? stanje.dod.add(n) : stanje.dod.delete(n); racun(); });
  const izb = $('.izb'); let zelja = '';
  const pojdi = t => { izb.hidden = false; izb.textContent = zelja = t; $('#ogled').scrollIntoView({ behavior: mir ? 'auto' : 'smooth' }); };
  $('#prenesi').onclick = () => { const r = izracun(), d = DO.filter(([k]) => stanje.dod.has(k)).map(([, n]) => n); pojdi(`${OB[stanje.o][1]} Pool, ${stanje.o === 3 ? 'Durchmesser ' + st(r.m.w, 1) : st(r.m.l, 1) + ' × ' + st(r.m.w, 1)} m, globina ${st(r.m.d, 1)} m, mozaik ${PL[stanje.plo][1]}${d.length ? ', ' + d.join(', ') : ''}. ${$('#cena').textContent}.`); };
  racun();

  /* potek gradnje */
  $('.ga').innerHTML = [['Besichtigung und Probebohrungen', 'Wir messen Gelände, Sonne und Wind.', 0, 1.2, 'Woche 1'], ['Aushub im Fels', 'Der Stein aus der Grube bleibt bei Ihnen, für eine Trockenmauer.', 1.2, 1.3, 'Wochen 2 und 3'], ['Becken aus einem Stück', 'Den Beton spritzen wir an einem Tag, er reift vier Wochen.', 2.5, 4, 'Wochen 3 bis 7'], ['Mosaik und Steinrand', 'Zwei Leger, ohne Eile.', 6, 2.8, 'Wochen 7 bis 9'], ['Wasser und Einweisung', 'Wir zeigen, wie der Pool von allein läuft.', 8.8, 1.2, 'Woche 10']].map(([a, b, z, t, k]) => `<div><div style="display:block;border:0;padding:0"><h3>${a}</h3><p>${b}</p></div><div class="pr" style="display:block;padding:0;border:0;--z:${z};--t:${t}"><i></i><b>${k}</b></div></div>`).join('');
  const pas = $$('.pr', $('.ga')).map(e => ({ e, z: +e.style.getPropertyValue('--z') / 10 })), ga = $('.ga');

  /* izvedbe */
  const IZ = [['kras', 'Haus zwischen Reben', 'Karst, 9 × 3,75 m', 'Der Boden spiegelt den Himmel, der Rand liegt bündig mit der Terrasse. Nur die Sonne heizt das Wasser.', '34vw', '1.500', ['Mosaik', 'meergrün'], ['Stein', 'Karst-Kalkstein'], ['Besonderheit', 'Zisterne unter der Terrasse']], ['atrij', 'Tauchbecken unter dem Feigenbaum', 'Atrium im alten Ortskern, Durchmesser 2,6 m', 'Für einen Garten war kein Platz, für einen Sprung ins kalte Wasser schon. Das Becken gossen wir vor Ort, durch die Tür hätte es nicht gepasst.', '21vw', '.74', ['Wasser', '9 m³'], ['Stein', 'altes Hofpflaster'], ['Besonderheit', 'Aushub von Hand']], ['alpe', 'Bahn am Wald', 'Am Fuß der Berge, 25 × 2,5 m', 'Ein Pool für jemanden, der jeden Morgen schwimmt. Der dunkle Boden trinkt tagsüber die Sonne.', '38vw', '1.400', ['Belag', 'grauer Schiefer'], ['Abdeckung', 'bündig mit dem Holzdeck'], ['Besonderheit', 'Schwimmen im Winter']], ['ribnik', 'Pool ohne Chemie', 'Am Waldrand, 60 m²', 'Pflanzen und Kies reinigen das Wasser. Die Seerosen gehören zur Technik.', '30vw', '1.200', ['Reinigung', 'Pflanzenzone'], ['Einstieg', 'Steg aus Lärchenholz'], ['Besonderheit', 'die Frösche sind gratis']], ['mrak', 'Derselbe Pool, eine andere Welt', 'Karst, neun Uhr abends', 'Drei Lampen unter Wasser reichen. Eine vierte würde schon die Sterne stören.', '34vw', '1.600', ['Licht', '3 × 12 W'], ['Einschalten', 'bei Dämmerung, von selbst'], ['Besonderheit', 'Schatten der Reben auf dem Wasser']]];
  const SR = { kras: [1000, 1920, 2880], mrak: [1000, 1920, 2880], alpe: [800, 1600, 2600], ribnik: [800, 1600, 2600], atrij: [800, 1600, 2400] }, sr = k => SR[k].map(w => `../../../demo/gladina/slike/${k}-${w}.webp ${w}w`).join(',');
  const tr = $('.tr'); tr.innerHTML = IZ.map(([k, n, m, , w, a], i) => `<li><button type="button" data-i="${i}" style="--w:max(${w},${+a < 1 ? 230 : 320}px);--a:${a}"><span class="ok"><img src="../../../demo/gladina/slike/${k}-${SR[k][0]}.webp" srcset="${sr(k)}" sizes="${w}" alt="" loading="lazy" draggable="false"></span><b>${n}</b><small>${m}</small></button></li>`).join('');
  let vl = null, prem = 0; tr.onpointerdown = e => { if (e.pointerType !== 'mouse') return; vl = { x: e.clientX, s: tr.scrollLeft, v: 0, t: e.timeStamp, z: e.clientX }; prem = 0; };
  addEventListener('pointermove', e => { if (!vl) return; const d = e.clientX - vl.x; prem = Math.max(prem, Math.abs(d)); if (prem > 5) tr.classList.add('vl'); tr.scrollLeft = vl.s - d; vl.v = mes(vl.v, (e.clientX - vl.z) / Math.max(1, e.timeStamp - vl.t), .4); vl.z = e.clientX; vl.t = e.timeStamp; });
  addEventListener('pointerup', () => { if (!vl) return; let v = vl.v * 16; vl = null; const k = () => { if (vl) return; if (Math.abs(v) < .4 || mir) return tr.classList.remove('vl'); tr.scrollLeft -= v; v *= .94; requestAnimationFrame(k); }; k(); });
  const dl = $('dialog'); tr.onclick = e => { const b = e.target.closest('button'); if (!b || prem > 5) return prem = 0; const [k, n, m, o, , , ...p] = IZ[b.dataset.i]; const im = $('img', dl); im.srcset = sr(k); im.sizes = '(max-width:900px) 94vw, 700px'; im.src = `../../../demo/gladina/slike/${k}-${SR[k][1]}.webp`; im.alt = n; $('h2', dl).textContent = n; $('p', dl).textContent = o; $('dl', dl).innerHTML = `<div><dt>Wo</dt><dd>${m}</dd></div>` + p.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); dl.dataset.n = n; dl.showModal(); };
  tr.onkeydown = e => { if (e.target === tr && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); tr.scrollBy({ left: e.key.endsWith('t') && e.key.includes('Right') ? 360 : -360, behavior: 'smooth' }); } };
  $('.x', dl).onclick = () => dl.close(); dl.onclick = e => e.target === dl && dl.close(); $('.g', dl).onclick = () => { dl.close(); pojdi(`Mir gefällt der Pool „${dl.dataset.n}«.`); };

  /* sezona */
  const ME = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], MK = 'jfmamjjasond', MM = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], sg = $('.se-g svg'), mi = $('#mes'), sp = $('[name=pok]', $('.sez')), sc = $('[name=crp]', $('.sez'));
  const temp = () => ME.map((_, i) => { let t = 15 + 11 * Math.cos((i - 6.4) / 12 * 2 * Math.PI); if (sp.checked) t += 2.6 + (i > 2 && i < 10 ? 1 : 0); if (sc.checked && i > 2 && i < 10) t = Math.max(t, 28 - (sp.checked ? 0 : 1.5)); return Math.min(t, 29.5); }), X = i => 30 + i * 60, Y = t => 330 - t * 9.4;
  let te = temp(), tC = te.slice(), sR = 0;
  sg.innerHTML = `<defs><linearGradient id="vv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC7C3"/><stop offset="1" stop-color="#0F4A53"/></linearGradient></defs><rect x="0" y="${Y(24)}" width="720" height="1" fill="#07323A" opacity=".45"/><text x="0" y="${Y(24) - 8}">24 °C, angenehm</text><path class="pl" fill="url(#vv)"/><line class="cr" y1="0" y2="330" stroke="#07323A"/><circle class="kr" r="9" fill="#F0B35B" stroke="#07323A" stroke-width="2"/><text class="ve"></text>` + [...MK].map((m, i) => `<text x="${X(i)}" y="358" text-anchor="middle">${m}</text>`).join('');
  const krivulja = a => { const p = a.map((t, i) => [X(i), Y(t)]); let d = `M0 330L0 ${p[0][1]}L${p[0]}`; for (let i = 1; i < 12; i++) d += `C${p[i - 1][0] + 30} ${p[i - 1][1]} ${p[i][0] - 30} ${p[i][1]} ${p[i]}`; return d + `L720 ${p[11][1]}L720 330Z`; };
  function risiS() { $('.pl', sg).setAttribute('d', krivulja(te)); const m = +mi.value, y = Y(te[m]); $('.cr', sg).setAttribute('x1', X(m)); $('.cr', sg).setAttribute('x2', X(m)); $('.kr', sg).setAttribute('cx', X(m)); $('.kr', sg).setAttribute('cy', y); const v = $('.ve', sg); v.textContent = Math.round(te[m]) + ' °C'; v.setAttribute('x', om(X(m) + (m > 7 ? -16 : 16), 0, 720)); v.setAttribute('text-anchor', m > 7 ? 'end' : 'start'); v.setAttribute('y', Math.max(34, y - 34)); }
  function sezona() { tC = temp(); const d = tC.map((t, i) => t >= 24 ? i : -1).filter(i => i >= 0), m = +mi.value; $('#se-t').textContent = `Das Wasser hat im ${MM[m]} etwa ${Math.round(tC[m])} °C. Bei 24 °C oder mehr schwimmen Sie von ${MM[d[0]]} bis ${MM[d.at(-1)]}, das sind ${d.length} ${d.length < 5 ? 'Monate' : 'Monate'} im Jahr.`; mi.setAttribute('aria-valuetext', `${ME[m]}, ${Math.round(tC[m])} Grad`); mi.style.setProperty('--d', m / 11 * 100 + '%'); cancelAnimationFrame(sR); const k = () => { let g = 0; te = te.map((t, i) => { if (Math.abs(t - tC[i]) < .02) return tC[i]; g = 1; return mir ? tC[i] : mes(t, tC[i], .15); }); risiS(); if (g) sR = requestAnimationFrame(k); }; k(); }
  [mi, sp, sc].forEach(e => e.addEventListener('input', sezona)); sezona();

  /* ogled */
  const df = $('.og-k form'), dn = $('.dan'); { let d = new Date(), h = ''; for (let i = 0; i < 10;) { d = new Date(+d + 864e5); if (d.getDay() % 6 === 0) continue; const z = i === 1 || i === 4 || i === 7; h += `<label><input type="radio" name="dan" value="${d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}" ${z ? 'disabled' : ''}><span>${d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')}<b>${d.getDate()}.</b>${d.getMonth() + 1}.</span></label>`; i++; } dn.insertAdjacentHTML('beforeend', h); }
  df.onsubmit = e => {
    e.preventDefault(); const n = $('.nap', df), d = new FormData(df), na = (t, p) => { n.textContent = t; p?.focus(); }; if (!d.get('dan')) return na('Wählen Sie einen Tag.', $('[name=dan]:not(:disabled)', df)); if (!d.get('ime').trim()) return na('Geben Sie Ihren Namen ein, damit wir wissen, wen wir besuchen.', df.ime); if (d.get('tel').replace(/\D/g, '').length < 8) return na('Geben Sie eine Telefonnummer mit mindestens acht Ziffern ein.', df.tel); if (!d.get('kraj').trim()) return na('Geben Sie den Ort ein, damit wir die Fahrt einschätzen können.', df.kraj); n.textContent = '';
    const hv = $('.hv'); df.hidden = true; hv.hidden = false; hv.innerHTML = `<svg viewBox="0 0 440 110" aria-hidden="true"><defs><clipPath id="va"><path d="M0 60q28-16 55 0t55 0 55 0 55 0 55 0 55 0 55 0 55 0v60H0z"/></clipPath></defs><g clip-path="url(#va)"><rect y="30" width="440" height="80" fill="#7CC7C3"/></g></svg><h3>Bis dann, ${d.get('dan')}</h3><p></p><button type="button" class="g">Ändern</button>`; $('p', hv).textContent = `${d.get('ime').trim()}, wir kommen nach ${d.get('kraj').trim()} um neun Uhr. ${zelja ? 'Wir bringen mit: ' + zelja : 'Wir bringen Muster von Mosaik und Stein mit.'} Dies ist eine Demo, der Termin ist nicht echt.`; $('button', hv).onclick = () => { hv.hidden = true; df.hidden = false; df.ime.focus(); }; hv.focus();
    if (!mir) $('svg path', hv).animate([{ transform: 'translate(0,60px)' }, { transform: 'translate(-60px,0)' }], { duration: 1100, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'both' });
  };

  /* drsenje */
  const vFilmu = zaslon(film, null, '100px'), vKrasu = zaslon(kras), vGa = zaslon(ga, null, '100px'); let zadY = -1;
  const del = (e, dol) => { const r = e.getBoundingClientRect(); return om(-r.top / (r.height - innerHeight || 1)); };
  function zanka(t) {
    const y = scrollY; if (vFilmu()) { if (!mir) { fp = del(film); fc = Math.abs(fp - fc) < .0004 ? fp : mes(fc, fp, .16); } risiFilm(fc); }
    if (y !== zadY) { gla.classList.toggle('trd', film.getBoundingClientRect().bottom < 64); if (vKrasu() && !mir) krI.style.transform = `translateY(${-del(kras) * 10.7}%) scale(${1 + del(kras) * .06})`; if (vGa()) pas.forEach(({ e, z }) => { const r = e.getBoundingClientRect(); e.style.setProperty('--p', mir ? 1 : gl(om((innerHeight * .92 - r.top) / (innerHeight * .38)))); }); zadY = y; }
    if (vCrti() && !mir) risiCrto(del(crta), t / 1000); voda?.risi(t); requestAnimationFrame(zanka);
  }
  const vel = () => { trak.velikost(); if (nad) { napis(); if (mir) risiCrto(1, 0); } zadY = -1; if (!risanje) risanje = requestAnimationFrame(korak); };
  let vw = 0, vh = 0; new ResizeObserver(() => { if (oder.clientWidth === vw && Math.abs(oder.clientHeight - vh) < 2) return; vw = oder.clientWidth; vh = oder.clientHeight; vel(); }).observe(oder);
  requestAnimationFrame(zanka);
})();
/* na vrhu strani pas demo skrije spodnji rob prvega zaslona */
{ const v = document.querySelector('.vz-demo'), f = () => document.documentElement.style.setProperty('--zg', Math.max(0, v.offsetHeight - scrollY) + 'px'); let zad = -1; addEventListener('scroll', () => { const a = Math.min(scrollY, 60); if (a !== zad) { zad = a; f(); } }, { passive: true }); f(); }
