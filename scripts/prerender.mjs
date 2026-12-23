/**
 * After the Vite build: writes the two home pages with their words already in them, and the
 * legal pages from legal/*.html, all wearing the same stylesheet.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist/`;
const SITE = 'https://www.yenersolutions.com';
const { LANGS, meta, render } = await import(pathToFileURL(`${root}.ssr/entry-server.js`).href);
const template = readFileSync(`${dist}index.html`, 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const css = template.match(/<link rel="stylesheet"[^>]*>/)[0];
const icons = template.match(/<meta name="theme-color"[^]*?apple-touch-icon\.png" \/>/)[0];

const home = { en: '/', tr: '/tr/' };
for (const lang of LANGS) {
  const { title, description } = meta(lang);
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${SITE}${home[lang]}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${home[l]}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${SITE}${home[lang]}" />`,
    `<meta property="og:image" content="${SITE}/og-${lang}.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ');
  const html = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => render(lang));
  mkdirSync(`${dist}${home[lang].slice(1)}`, { recursive: true });
  writeFileSync(`${dist}${home[lang].slice(1)}index.html`, html);
}

/**
 * The first path is the page's own address. The others are older addresses that the App Store
 * and installed apps still open: THEY MUST KEEP WORKING, so never drop one.
 */
const DOCS = [
  { doc: 'earthsafe-privacy', app: 'EarthSafe', paths: ['earthsafe-privacy', 'quakesafe-privacy'] },
  { doc: 'earthsafe-terms', app: 'EarthSafe', paths: ['earthsafe-terms', 'quakesafe-terms'] },
  { doc: 'starslicer-privacy', app: 'Star Slicer', paths: ['starslicer-privacy'] },
  { doc: 'starslicer-terms', app: 'Star Slicer', paths: ['starslicer-terms'] },
  { doc: 'starslicer-support', app: 'Star Slicer', paths: ['starslicer-support'] },
  { doc: 'cosmic-privacy', app: 'Cosmic Birth Chart', paths: ['privacy'] },
  { doc: 'cosmic-terms', app: 'Cosmic Birth Chart', paths: ['terms'] },
];
const mark =
  '<svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3H14.2L7.9 21H6.5A3.5 3.5 0 0 1 3 17.5V6.5A3.5 3.5 0 0 1 6.5 3Z"/><path d="M17.5 3H16.8L10.5 21H17.5A3.5 3.5 0 0 0 21 17.5V6.5A3.5 3.5 0 0 0 17.5 3Z" opacity=".5"/></svg>';
/** One language at a time: the address's (#en, #tr), else the reader's. Without script, both show. */
const pick = `(function(){var d=document,m=d.querySelector('.doc');function show(){var h=location.hash.slice(1),l=h==='en'||h==='tr'?h:/^tr/.test(navigator.language)?'tr':'en';m.classList.add('one');d.documentElement.lang=l;d.querySelectorAll('article').forEach(function(a){a.hidden=a.lang!==l});d.querySelectorAll('nav [data-l]').forEach(function(a){a.dataset.l===l?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});d.title=d.querySelector('article[lang='+l+']').dataset.title}addEventListener('hashchange',function(){show();scrollTo(0,0)});show();if(location.hash)scrollTo(0,0)})()`;

for (const { doc, app, paths } of DOCS) {
  const text = Object.fromEntries(LANGS.map((l) => [l, readFileSync(`${root}legal/${doc}.${l}.html`, 'utf8')]));
  const title = (l) => {
    const h = text[l].match(/<h1>(.*?)<\/h1>/)[1];
    return h.includes(app) ? h : `${app}: ${h}`;
  };
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${esc(title('en'))}</title>
    <link rel="canonical" href="${SITE}/${paths[0]}.html" />
    ${icons}
    ${css}
  </head>
  <body>
    <header>
      <nav aria-label="Yener Solutions">
        <a class="brand" href="/">${mark}Yener Solutions</a>
        <a class="lang" data-l="en" href="#en" hreflang="en">English</a>
        <a class="lang" data-l="tr" href="#tr" hreflang="tr">Türkçe</a>
      </nav>
    </header>
    <main class="doc">
${LANGS.map((l) => `<article id="${l}" lang="${l}" data-title="${esc(title(l))}">\n${text[l]}</article>`).join('\n')}
    </main>
    <script>${pick}</script>
  </body>
</html>
`;
  for (const p of paths) {
    if (existsSync(`${dist}${p}.html`)) throw new Error(`${p}.html is written twice`);
    writeFileSync(`${dist}${p}.html`, html);
  }
}

const pages = [...Object.values(home), ...DOCS.map((d) => `/${d.paths[0]}.html`)];
writeFileSync(
  `${dist}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
);
rmSync(`${root}.ssr`, { recursive: true, force: true });
console.log(`${LANGS.length} home pages, ${DOCS.flatMap((d) => d.paths).length} legal pages`);
