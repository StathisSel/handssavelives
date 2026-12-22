/* ============================================================
   upcoming-seminars-data.js — ΠΡΟΓΡΑΜΜΑ ΣΕΜΙΝΑΡΙΩΝ
   Για νέο σεμινάριο: αντιγράψτε ένα μπλοκ { ... }, από κάτω.
   Μετά την ημερομηνία του, το σεμινάριο κρύβεται μόνο του.
   ============================================================ */

/* Είδη σεμιναρίων και η φόρμα GoHighLevel του καθενός.
   dateField = το query key του πεδίου με τις ημερομηνίες στη φόρμα. */
const SEMINAR_TYPES = {
  'bls-erc': {
    org: 'ERC',
    title: { el: 'Βασική Υποστήριξη Ζωής & AED (BLS)', en: 'Basic Life Support / AED (BLS)' },
    duration: { el: 'Περίπου 4 ώρες', en: 'Approx. 4 hours' },
    audience: { el: 'Όλοι, όλες οι ηλικίες', en: 'Everyone, all ages' },
    certificate: { el: 'ERC, ισχύς 3 χρόνια', en: 'ERC, valid for 3 years' },
    more: 'erc-seminars.html',
    form: '9tEJnj4lvqghlgVy68Su',
    dateField: 'bls_preferable_seminar'
  }
};

/* Προγραμματισμένα σεμινάρια.
   id         = μοναδικό όνομα με λατινικά (μπαίνει στον σύνδεσμο)
   date       = ΕΕΕΕ-ΜΜ-ΗΗ
   formOption = η επιλογή ΑΚΡΙΒΩΣ όπως είναι γραμμένη στη φόρμα
   full       = true όταν κλείσουν οι θέσεις */
const SEMINARS = [
  {
    id: 'bls-argos-30-01-2027',
    type: 'bls-erc',
    date: '2027-01-30',
    time: '17:00',
    place: { el: 'Άργος', en: 'Argos' },
    price: 30,
    formOption: 'Άργος 30 Ιανουαρίου (17:00)',
    full: false
  }
];
