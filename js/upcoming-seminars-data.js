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
  },
  'pbls-erc': {
    org: 'ERC',
    title: { el: 'Παιδιατρική Βασική Υποστήριξη Ζωής & AED (PBLS)', en: 'Pediatric Basic Life Support / AED (PBLS)' },
    duration: { el: 'Περίπου 4 ώρες', en: 'Approx. 4 hours' },
    audience: { el: 'Γονείς, παιδαγωγοί, φροντιστές', en: 'Parents, educators, caregivers' },
    certificate: { el: 'ERC, ισχύς 3 χρόνια', en: 'ERC, valid for 3 years' },
    more: 'erc-seminars.html',
    form: 'fMgy6JAB6PoispEG7tUl',
    dateField: 'pbls_preferable_seminar'
  }
};

/* Προγραμματισμένα σεμινάρια.
   id         = μοναδικό όνομα με λατινικά (μπαίνει στον σύνδεσμο)
   date       = ΕΕΕΕ-ΜΜ-ΗΗ
   formOption = η επιλογή ΑΚΡΙΒΩΣ όπως είναι γραμμένη στη φόρμα
   full       = true όταν κλείσουν οι θέσεις */
const SEMINARS = [
  {
    id: 'bls-tripoli-21-01-2027',
    type: 'bls-erc',
    date: '2027-01-21',
    time: '17:30',
    place: { el: 'Τρίπολη', en: 'Tripoli' },
    formOption: 'Τρίπολη 21 Ιανουαρίου (17:30)',
    full: false
  },
  {
    id: 'pbls-tripoli-21-01-2027',
    type: 'pbls-erc',
    date: '2027-01-21',
    time: '17:30',
    place: { el: 'Τρίπολη', en: 'Tripoli' },
    formOption: 'Τρίπολη 21 Ιανουαρίου (17:30)',
    full: false
  },
  {
    id: 'bls-argos-30-01-2027',
    type: 'bls-erc',
    date: '2027-01-30',
    time: '17:00',
    place: { el: 'Άργος', en: 'Argos' },
    formOption: 'Άργος 30 Ιανουαρίου (17:00)',
    full: false
  },
  {
    id: 'pbls-argos-31-01-2027',
    type: 'pbls-erc',
    date: '2027-01-31',
    time: '12:00',
    place: { el: 'Άργος', en: 'Argos' },
    formOption: 'Άργος 31 Ιανουαρίου (12:00)',
    full: false
  }
];
