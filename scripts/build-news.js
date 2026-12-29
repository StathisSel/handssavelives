/* Φτιάχνει τη σελίδα «Νέα» και μία σελίδα για κάθε άρθρο.
   Κάθε άρθρο είναι ένα αρχείο content/news/<όνομα>.json και οι φωτογραφίες
   του βρίσκονται στο images/news/<όνομα>/. Η πρώτη είναι η κεντρική.
   Τρέξτε το μετά από κάθε αλλαγή:  node scripts/build-news.js */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const SITE = 'https://www.handssavelives.gr/';
const LATEST = 4; // πόσα νέα φαίνονται πριν το κουμπί «Παλαιότερα νέα»

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const both = (o, tag = 'span', cls = '') => ['el', 'en']
  .map((l) => `<${tag}${cls ? ` class="${cls}"` : ''} data-lang="${l}"${l === 'en' ? ' lang="en"' : ''}>${esc(o[l])}</${tag}>`).join('');
const t = (el, en, tag) => both({ el, en }, tag);

const dir = path.join(root, 'content/news');
const news = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => {
  const slug = f.slice(0, -5);
  const n = { slug, ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) };
  const fail = (m) => { throw new Error(`${f}: ${m}`); };
  if (!/^[a-z0-9-]+$/.test(slug)) fail('το όνομα θέλει μόνο a-z, 0-9 και παύλες');
  if (!/^\d{4}-\d\d-\d\d(T\d\d:\d\d:\d\d[+-]\d\d:\d\d)?$/.test(n.published || '')) fail('λάθος ημερομηνία published');
  if (n.source && !/^https:\/\/www\.facebook\.com\//.test(n.source)) fail('το source πρέπει να είναι σύνδεσμος Facebook');
  for (const k of ['title', 'summary', 'body']) for (const l of ['el', 'en']) if (!n[k]?.[l]?.length) fail(`λείπει το ${k}.${l}`);
  if (n.body.el.length !== n.body.en.length) fail('ελληνικά και αγγλικά δεν έχουν ίδιο αριθμό παραγράφων');
  if (!n.photos?.length) fail('χρειάζεται τουλάχιστον μία φωτογραφία');
  for (const p of n.photos) {
    if (!/^[\w-]+\.jpg$/.test(p.file) || !fs.existsSync(path.join(root, 'images/news', slug, p.file))) fail(`δεν βρέθηκε η φωτογραφία ${p.file}`);
    if (!p.alt?.el || !p.alt?.en) fail(`λείπει περιγραφή στη φωτογραφία ${p.file}`);
  }
  return n;
}).sort((a, b) => Date.parse(b.published) - Date.parse(a.published));

const src = (n, p) => `/images/news/${n.slug}/${p.file}`;
const url = (n) => `/pages/news/${n.slug}.html`;
const date = (n) => {
  const f = (l) => new Intl.DateTimeFormat(l, { timeZone: 'Europe/Athens', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(n.published));
  return `<time datetime="${n.published.slice(0, 10)}">${t(f('el-GR'), f('en-GB'))}</time>`;
};
const img = (n, p, extra = '') =>
  `<img src="${src(n, p)}" alt="${esc(p.alt.el)}"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ''}${extra}/>`;

const card = (n, lead) => `
      <a class="nw-card${lead ? ' nw-lead' : ''}" href="${url(n)}">
        <div class="nw-img">${img(n, n.photos[0], lead ? '' : ' loading="lazy"')}</div>
        <div class="nw-txt">
          ${date(n)}
          <h2>${both(n.title)}</h2>
          ${both(n.summary, 'p')}
          <div class="nw-more">${t('Διαβάστε περισσότερα', 'Read more')}</div>
        </div>
      </a>`;

const head = ({ title, desc, canonical, image, type, ld }) => `<!DOCTYPE html>
<html lang="el">
<head>
  <!-- Google Tag Manager -->
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WGPMPMFL"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>
  <!-- End Google Tag Manager -->
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${esc(title)} | Hands Save Lives</title>
  <meta name="description" content="${esc(desc)}"/>
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"/>
  <link rel="canonical" href="${canonical}"/>
  <meta property="og:type" content="${type}"/>
  <meta property="og:locale" content="el_GR"/>
  <meta property="og:site_name" content="Hands Save Lives"/>
  <meta property="og:title" content="${esc(title)}"/>
  <meta property="og:description" content="${esc(desc)}"/>
  <meta property="og:url" content="${canonical}"/>
  <meta property="og:image" content="${image}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2).replace(/</g, '\\u003c')}
  </script>
  <link rel="stylesheet" href="/css/main.css"/>
  <link rel="stylesheet" href="/css/news.css"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
</head>
<body>
`;
const org = { '@type': 'Organization', '@id': SITE + '#organization', name: 'Hands Save Lives', url: SITE, logo: SITE + 'images/logo.png' };

// ---- Σελίδα «Νέα» ----
const [first, ...rest] = news;
const recent = rest.slice(0, LATEST - 1);
const older = rest.slice(LATEST - 1);
const list = head({
  title: 'Νέα και Δράσεις',
  desc: 'Τα τελευταία νέα της Hands Save Lives: σεμινάρια πρώτων βοηθειών, εκπαιδεύσεις ΚΑΡΠΑ και δράσεις, με φωτογραφίες.',
  canonical: SITE + 'pages/news.html',
  image: first ? SITE + src(first, first.photos[0]).slice(1) : SITE + 'images/logo.png',
  type: 'website',
  ld: {
    '@context': 'https://schema.org', '@type': 'Blog', name: 'Νέα της Hands Save Lives', url: SITE + 'pages/news.html', publisher: org,
    blogPost: news.slice(0, 20).map((n) => ({ '@type': 'BlogPosting', headline: n.title.el, datePublished: n.published, url: SITE + url(n).slice(1) }))
  }
}) + `
<section class="page-hero">
  <div class="container">
    ${t('Νέα', 'News', 'h1')}
    ${t('Σεμινάρια και δράσεις μας, όπως έγιναν.', 'Our seminars and events, as they happened.', 'p')}
  </div>
</section>

<section class="page-body">
  <div class="container">
    ${first ? card(first, true) : t('Σύντομα θα βρείτε εδώ τα νέα μας.', 'Our news will appear here soon.', 'p')}
    <div class="nw-grid">${recent.map((n) => card(n)).join('')}
    </div>${older.length ? `
    <details class="nw-older">
      <summary class="btn btn-outline">${t('Παλαιότερα νέα', 'Older news')}</summary>
      <div class="nw-grid">${older.map((n) => card(n)).join('')}
      </div>
    </details>` : ''}
  </div>
</section>

<script src="/js/components.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, 'pages/news.html'), list);

// ---- Σελίδες άρθρων ----
const out = path.join(root, 'pages/news');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.html')) fs.unlinkSync(path.join(out, f));

const body = (blocks) => blocks.map((b) => Array.isArray(b)
  ? `<ul>${b.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : `<p>${esc(b)}</p>`).join('\n        ');

for (const n of news) {
  const others = news.filter((o) => o !== n).slice(0, 3);
  const canonical = SITE + url(n).slice(1);
  const images = n.photos.map((p) => SITE + src(n, p).slice(1));
  fs.writeFileSync(path.join(out, n.slug + '.html'), head({
    title: n.title.el, desc: n.summary.el, canonical, image: images[0], type: 'article',
    ld: {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: n.title.el, description: n.summary.el,
      datePublished: n.published, image: images, inLanguage: ['el', 'en'], mainEntityOfPage: canonical, author: org, publisher: org
    }
  }) + `
<section class="page-hero nw-hero">
  <div class="container">
    ${both(n.title, 'h1')}
    <div class="nw-date">${date(n)}</div>
  </div>
</section>

<section class="page-body">
  <article class="container nw-article">
    <a class="nw-back" href="/pages/news.html">${t('← Όλα τα νέα', '← All news')}</a>
    <button class="nw-photo nw-main" type="button" data-i="0">${img(n, n.photos[0])}</button>
    <div class="nw-body">
      <div data-lang="el">
        ${body(n.body.el)}
      </div>
      <div data-lang="en" lang="en">
        ${body(n.body.en)}
      </div>
    </div>
    ${n.photos.length > 1 ? `<div class="nw-photos">
      ${n.photos.slice(1).map((p, i) => `<button class="nw-photo" type="button" data-i="${i + 1}">${img(n, p, ' loading="lazy"')}</button>`).join('\n      ')}
    </div>` : ''}
    ${n.credit ? both(n.credit, 'p', 'nw-credit') : ''}
    <div class="nw-act">
      <a class="btn btn-primary" href="/pages/upcoming-seminars.html">${t('Δείτε τα επόμενα σεμινάρια', 'See upcoming seminars')}</a>
      ${n.source ? `<a class="nw-fb" href="${esc(n.source)}" target="_blank" rel="noopener">${t('Η ανάρτηση στο Facebook', 'View the Facebook post')}</a>` : ''}
    </div>
  </article>
</section>
${others.length ? `
<section class="nw-others">
  <div class="container">
    ${t('Περισσότερα νέα', 'More news', 'h2')}
    <div class="nw-grid">${others.map((o) => card(o)).join('')}
    </div>
  </div>
</section>
` : ''}
<dialog class="nw-box" id="nwBox" aria-label="Φωτογραφίες">
  <button class="nw-x" type="button" aria-label="Κλείσιμο">✕</button>
  <button class="nw-prev" type="button" aria-label="Προηγούμενη">‹</button>
  <img src="${src(n, n.photos[0])}" alt=""/>
  <button class="nw-next" type="button" aria-label="Επόμενη">›</button>
</dialog>

<script src="/js/components.js"></script>
<script src="/js/news.js"></script>
</body>
</html>
`);
}

// ---- sitemap.xml ----
const mapFile = path.join(root, 'sitemap.xml');
const entry = (loc, day, freq, prio) =>
  `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${day}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>\n`;
let map = fs.readFileSync(mapFile, 'utf8').replace(/ {2}<url>\s*<loc>[^<]*\/pages\/news(\.html|\/)[\s\S]*?<\/url>\n/g, '');
map = map.replace('</urlset>', (first ? entry('pages/news.html', first.published.slice(0, 10), 'weekly', '0.8') : '') +
  news.map((n) => entry(url(n).slice(1), n.published.slice(0, 10), 'yearly', '0.6')).join('') + '</urlset>');
fs.writeFileSync(mapFile, map);
console.log(`Γράφτηκαν ${news.length} νέα.`);
