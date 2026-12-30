/* Zaporedje slik, ki ga premika drsenje. Uporabljata ga strani Gladina in Barber. */
window.kadri = (platno, o) => {
  const x = platno.getContext('2d', { alpha: false }), slike = Array(o.n); let zac = 0, zad = '', W = 0, H = 0, p = 0, prvaOk = false;
  const blizu = i => { for (let k = 0; k < o.n; k++) { if (slike[i - k]) return i - k; if (slike[i + k]) return i + k; } return -1; };
  const nar = i => { const g = slike[i], w = g.naturalWidth, h = g.naturalHeight, s = Math.max(W / w, H / h); x.drawImage(g, (W - w * s) * (o.fx ? o.fx(p) : .5), (H - h * s) * (o.fy ?? .5), w * s, h * s); };
  const t = {
    velikost() { const g = Math.min(devicePixelRatio || 1, Math.max(1, (o.naj || 1600) / platno.clientWidth)); W = platno.width = Math.round(platno.clientWidth * g); H = platno.height = Math.round(platno.clientHeight * g); zad = ''; t.risi(p); },
    risi(q) {
      p = q; const f = Math.max(0, Math.min(o.n - 1, q * (o.n - 1))), a = Math.floor(f), d = f - a; let i = a, k = ((o.fx ? o.fx(p) : 0) * 999 | 0) + '|';
      if (o.mesaj && slike[a] && slike[a + 1] && d > .02) k += f.toFixed(2); else { i = blizu(Math.round(f)); k += i; }
      if (i < 0 || k === zad || !W) return; zad = k; x.globalAlpha = 1; nar(i);
      if (o.mesaj && slike[a] && slike[a + 1] && d > .02) { x.globalAlpha = d; nar(a + 1); x.globalAlpha = 1; }
    },
    nalozi() {
      if (zac++) return; const v = [], s = new Set(); [32, 16, 8, 4, 2, 1].forEach(k => { for (let i = 0; i < o.n; i += k) if (!s.has(i)) { s.add(i); v.push(i); } });
      const en = () => { if (!v.length) return; const i = v.shift(), g = new Image(); g.decoding = 'async'; g.onload = () => { const go = () => { const f = p * (o.n - 1), nov = blizu(Math.round(f)); slike[i] = g; if (nov < 0 || Math.abs(i - f) < Math.abs(nov - f) || Math.abs(i - f) < 1.01) { zad = ''; t.risi(p); } if (!prvaOk) { prvaOk = true; o.prva?.(); } en(); }; g.decode ? g.decode().then(go, go) : go(); }; g.onerror = en; g.src = o.pot(i); };
      for (let i = 0; i < 6; i++) en();
    }
  };
  return t;
};
