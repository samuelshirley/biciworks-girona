// Expo's static export leaves out the per-page <Head> tags, so crawlers and link
// previews saw no title. This writes them into each exported HTML file.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const seo = JSON.parse(readFileSync(new URL('../src/content/seo.json', import.meta.url), 'utf8'));

const files = {
  '/': 'index.html',
  '/workshop': 'workshop.html',
  '/custom-bikes': 'custom-bikes.html',
  '/social-rides': 'social-rides.html',
  '/contact': 'contact.html',
  '/404': ['404.html', '+not-found.html'],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const [path, names] of Object.entries(files)) {
  const page = seo.pages[path];
  const url = `${seo.siteUrl}${path}`;
  const image = `${seo.siteUrl}${seo.image}`;
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}"/>`,
    page.noindex ? `<meta name="robots" content="noindex"/>` : `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="${esc(seo.siteName)}"/>`,
    `<meta property="og:title" content="${esc(page.title)}"/>`,
    `<meta property="og:description" content="${esc(page.description)}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${image}"/>`,
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta property="og:image:alt" content="${esc(seo.imageAlt)}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>`,
    `<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"/>`,
  ].join('');

  for (const name of [names].flat()) {
    const file = new URL(`../dist/${name}`, import.meta.url);
    if (!existsSync(file)) throw new Error(`Missing dist/${name}`);
    const html = readFileSync(file, 'utf8');
    if (html.includes('<title>')) continue; // already there
    writeFileSync(file, html.replace('</head>', `${tags}</head>`));
    console.log(`head tags -> dist/${name}`);
  }
}
