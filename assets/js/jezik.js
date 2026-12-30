/* Jezik strani glede na državo obiskovalca (po IP naslovu, zato deluje tudi z VPN-om).
   Slovenija: slovensko. Nemčija, Avstrija, Švica, Lihtenštajn: nemško. Povsod drugje: angleško.
   Ročna izbira velja, dokler obiskovalec ostane v isti državi. */
(function () {
  'use strict';
  var DRZAVE = { SI: 'sl', DE: 'de', AT: 'de', CH: 'de', LI: 'de' }, DRUGJE = 'en', JEZIKI = ['sl', 'de', 'en'];
  var STORITVE = [['https://api.country.is/', 'country'], ['https://get.geojs.io/v1/ip/country.json', 'country']];
  var kor = document.documentElement, zdaj = kor.lang, K = new URL('../../', document.currentScript.src).pathname.replace(/^\/+/, '/'), IME = { sl: 'Slovenščina', de: 'Deutsch', en: 'English' };
  var beri = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, pisi = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* zasebni način */ } };
  var naslov = function (j) { var p = location.pathname.slice(K.length).replace(/^\/*(?:(?:de|en)(?=\/|$))?\/*/, ''); return K + (j === 'sl' ? '' : j + '/') + p + location.search + location.hash; };
  var cilj = function (d) { var r = beri('vz-jezik'); return r && r.d === d && JEZIKI.indexOf(r.j) > -1 ? r.j : d ? DRZAVE[d] || DRUGJE : brskalnik(); };
  var brskalnik = function () { var j = (navigator.language || '').slice(0, 2).toLowerCase(); return JEZIKI.indexOf(j) > -1 ? j : DRUGJE; };
  var drzava = beri('vz-drzava'), dotik = false, konec = false;

  function pokazi() { kor.style.visibility = ''; }
  function uveljavi(d) { var j = cilj(d); if (j !== zdaj && !konec) { konec = true; location.replace(naslov(j)); return true; } return false; }
  function vprasaj(i) {
    if (i >= STORITVE.length) return Promise.reject();
    var a = new AbortController(), t = setTimeout(function () { a.abort(); }, 1500);
    return fetch(STORITVE[i][0], { signal: a.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) { var d = o[STORITVE[i][1]]; if (!/^[A-Z]{2}$/.test(d)) throw 0; clearTimeout(t); return d; }).catch(function () { clearTimeout(t); return vprasaj(i + 1); });
  }

  /* samo ob prihodu ali osvežitvi; ne med klikanjem po strani, v predogledu galerije in za iskalnike */
  var nav = (performance.getEntriesByType('navigation')[0] || {}).type, notranje = document.referrer && new URL(document.referrer).origin === location.origin && nav !== 'reload';
  if (self === top && /^http/.test(location.protocol) && !notranje && nav !== 'back_forward' && !/bot|crawl|spider|slurp|lighthouse|facebookexternalhit|preview/i.test(navigator.userAgent)) {
    if (!drzava || !uveljavi(drzava)) {
      if (!drzava) { kor.style.visibility = 'hidden'; setTimeout(pokazi, 700); }
      ['pointerdown', 'keydown', 'wheel'].forEach(function (e) { addEventListener(e, function () { dotik = true; }, { once: true, passive: true }); });
      vprasaj(0).then(function (d) { var nova = d !== drzava; drzava = d; pisi('vz-drzava', d); if (!dotik && nova && uveljavi(d)) return; pokazi(); }, function () { if (!drzava && !dotik && uveljavi(null)) return; pokazi(); });
    }
  }

  /* ročna izbira */
  function izberi(j) { pisi('vz-jezik', { j: j, d: drzava }); if (j !== zdaj) { konec = true; location.href = naslov(j); } }
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.jz a'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); izberi(a.lang); } });
  document.addEventListener('DOMContentLoaded', function () {
    var pas = document.querySelector('.vz-demo'); if (!pas) return;
    var s = document.createElement('select'); s.className = 'vz-jezik'; s.setAttribute('aria-label', { sl: 'Jezik', de: 'Sprache', en: 'Language' }[zdaj] || 'Language');
    JEZIKI.forEach(function (j) { var o = new Option(j.toUpperCase(), j, j === zdaj, j === zdaj); o.title = IME[j]; s.add(o); });
    s.onchange = function () { izberi(s.value); }; pas.after(s);
  });
  addEventListener('pageshow', function (e) { if (e.persisted) { konec = false; pokazi(); var s = document.querySelector('.vz-jezik'); if (s) s.value = zdaj; } });
})();
