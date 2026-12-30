/* ------------------------------------------------------------------
   NASTAVITVE. Pred objavo izpolnite ta del.
   ------------------------------------------------------------------ */
window.VZLETIO = {
  // Naslov, kamor obrazec pošlje povpraševanje (metoda POST), npr. iz storitve za obrazce.
  // Dokler je prazen, stran pove, da sporočilo ni bilo poslano.
  obrazecUrl: '',

  // Dokler sta prazna, na strani ni ne telefona ne e-pošte.
  telefon: '',   // npr. '+386 1 234 56 78'
  eposta: '',    // npr. 'info@vase-podjetje.si'

  // Pravi projekti. V galeriji so vedno pred demo projekti.
  // { ime: 'Podjetje', kaj: 'Mizarstvo', vrsta: 'One Page', opis: '...', tocke: ['...'], url: 'https://...',
  //   slika: 'assets/projekti/ime.webp' (1440 × 900), telefon: 'assets/projekti/ime-tel.webp' (480 × 1039), barva: '#DDE6EA', pisava: '#17171C' }
  projekti: [],

  // Ure, ki jih ponudi rezervacija posveta (delovni dnevi brez praznikov).
  ure: ['9:00', '10:00', '11:00', '13:00', '14:00', '15:00'],

  // Razdelek »Rezultati« kaže simulacijo, zato je skrit. Z true se spet pokaže.
  pokaziRezultate: false,

  // Resnična mnenja strank. Ko dodate vsaj eno, zamenjajo sekcijo z načeli dela.
  // Besedilo vpišite brez narekovajev, stran jih doda sama.
  // { ime: 'Ime Priimek', podjetje: 'Podjetje', besedilo: '...', foto: '../assets/img/ime.webp', dolgo: true }
  mnenja: []
};
