/** After a build: every local link and picture exists, and the addresses the apps open still work. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const bad = [];
const pages = readdirSync(dist, { recursive: true }).map((p) => String(p).replace(/\\/g, '/')).filter((p) => p.endsWith('.html'));
const file = (path) => `${dist}${path.slice(1)}${path.endsWith('/') ? 'index.html' : ''}`;

// Installed apps and App Store Connect hold these. They are for ever.
for (const p of ['quakesafe-privacy', 'quakesafe-terms', 'privacy', 'terms']) {
  if (!pages.includes(`${p}.html`)) bad.push(`${p}.html is gone`);
}
for (const page of pages) {
  const html = readFileSync(dist + page, 'utf8');
  const urls = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const set of html.matchAll(/srcset="([^"]+)"/gi)) urls.push(...set[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const url of urls) {
    if (/^(https:|mailto:)/.test(url)) continue;
    const [path, id] = url.split('#');
    if (path && !existsSync(file(path))) bad.push(`${page}: ${url} does not exist`);
    else if (id && !readFileSync(path ? file(path) : dist + page, 'utf8').includes(`id="${id}"`)) bad.push(`${page}: nothing is called #${id}`);
  }
  for (const img of html.matchAll(/<img [^>]*>/g)) if (!/ alt="/.test(img[0])) bad.push(`${page}: a picture without alt`);
  if (/kandilli|koeri/i.test(html)) bad.push(`${page}: names a source we may not use`);
  if (/<!--(app|head)-->/.test(html)) bad.push(`${page}: not filled in`);
}
console.log(bad.length ? bad.join('\n') : `${pages.length} pages, all links and pictures exist`);
process.exit(bad.length ? 1 : 0);
