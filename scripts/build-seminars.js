/* Γράφει τα σεμινάρια του js/upcoming-seminars-data.js ως απλό κείμενο και
   δομημένα δεδομένα μέσα στο pages/upcoming-seminars.html, ώστε να τα διαβάζουν
   μηχανές αναζήτησης και AI που δεν εκτελούν JavaScript.
   Τρέξτε το μετά από κάθε αλλαγή:  node scripts/build-seminars.js */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const SITE = 'https://www.handssavelives.gr/';
const PAGE = SITE + 'pages/upcoming-seminars.html';

const data = fs.readFileSync(path.join(root, 'js/upcoming-seminars-data.js'), 'utf8');
const { SEMINAR_TYPES, SEMINARS } = new Function(data + '\nreturn { SEMINAR_TYPES, SEMINARS };')();

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Athens' }).format(new Date());
const list = SEMINARS.filter((s) => s.date >= today)
  .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

const longDate = (s) => new Intl.DateTimeFormat('el-GR', {
  timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
}).format(new Date(s.date + 'T12:00:00Z'));

// Διαφορά ώρας Ελλάδας (+02:00 χειμώνα, +03:00 καλοκαίρι)
const offset = (s) => new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Athens', timeZoneName: 'longOffset' })
  .formatToParts(new Date(s.date + 'T12:00:00Z')).find((p) => p.type === 'timeZoneName').value.replace('GMT', '');

const html = list.map((s) => {
  const k = SEMINAR_TYPES[s.type];
  return `      <article class="us-row">
        <div class="us-info">
          <div class="us-org">${k.org}</div>
          <h2>${k.title.el}</h2>
          <p>${longDate(s)}, ώρα ${s.time}, ${s.place.el}. ${s.price ? `Τιμή ${s.price}€ ανά άτομο. ` : ''}Διάρκεια: ${k.duration.el}. Πιστοποιητικό: ${k.certificate.el}. Κοινό: ${k.audience.el}.${s.full ? ' Πλήρες.' : ''}</p>
          ${s.full ? '' : `<a class="us-more" href="?s=${s.id}">Δήλωση συμμετοχής</a>`}
        </div>
      </article>`;
}).join('\n');

const ld = {
  '@context': 'https://schema.org',
  '@graph': list.map((s) => {
    const k = SEMINAR_TYPES[s.type];
    return {
      '@type': 'EducationEvent',
      name: `${k.title.el} – ${s.place.el}`,
      description: `Πιστοποιημένο σεμινάριο ${k.org}. Διάρκεια: ${k.duration.el}. Κοινό: ${k.audience.el}.`,
      startDate: `${s.date}T${s.time}:00${offset(s)}`,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      url: `${PAGE}?s=${s.id}`,
      image: SITE + 'images/logo.png',
      inLanguage: 'el',
      location: {
        '@type': 'Place', name: s.place.el,
        address: { '@type': 'PostalAddress', addressLocality: s.place.el, addressCountry: 'GR' }
      },
      organizer: { '@type': 'Organization', '@id': SITE + '#organization', name: 'Hands Save Lives', url: SITE },
      ...(s.price ? {
        offers: {
          '@type': 'Offer', price: String(s.price), priceCurrency: 'EUR', url: `${PAGE}?s=${s.id}`,
          availability: 'https://schema.org/' + (s.full ? 'SoldOut' : 'InStock')
        }
      } : {})
    };
  })
};

const file = path.join(root, 'pages/upcoming-seminars.html');
let page = fs.readFileSync(file, 'utf8');
const put = (name, body) => {
  const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?([ \\t]*<!-- ${name}:end -->)`);
  if (!re.test(page)) throw new Error('Λείπει το σημάδι ' + name);
  page = page.replace(re, (_, a, b) => `${a}\n${body}\n${b}`);
};
put('seminars', html || '      <p>Δεν υπάρχουν αυτή τη στιγμή προγραμματισμένα σεμινάρια. Τηλέφωνο: +30 693 689 8320.</p>');
put('events', list.length ? `  <script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n  </script>` : '');
fs.writeFileSync(file, page);
console.log(`Γράφτηκαν ${list.length} σεμινάρια.`);
