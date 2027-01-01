// build-seo.mjs — يحقن الميتا والـ JSON-LD في كل صفحة، ويولّد sitemap.xml و robots.txt و manifest.
// التشغيل:  node build-seo.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { site, pages, jsonLd } from './seo.config.mjs';

const START = '<!-- SEO:START -->';
const END = '<!-- SEO:END -->';

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function headBlock(key) {
  const p = pages[key];
  const url = site.url + p.path;
  const img = site.url + site.ogImage;
  return `${START}
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="${site.themeColor}">
<meta name="format-detection" content="telephone=no">

<!-- Open Graph -->
<meta property="og:type" content="${p.type}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.name)} — ${esc(site.tagline)}">

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${img}">
<meta name="twitter:image:alt" content="${esc(site.name)} — ${esc(site.tagline)}">

<!-- أيقونات وmanifest -->
<link rel="icon" href="/assets/brand/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/assets/brand/favicon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">

<!-- خطوط: preload + font-display: swap -->
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Alexandria:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Alexandria:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Alexandria:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"></noscript>

<!-- بيانات منظمة -->
<script type="application/ld+json">
${JSON.stringify(jsonLd(key), null, 2)}
</script>
${END}`;
}

for (const key of Object.keys(pages)) {
  let html = readFileSync(key, 'utf8');
  // شيل البلوك القديم لو موجود
  html = html.replace(new RegExp(START + '[\\s\\S]*?' + END), '').trim();
  // شيل أي title أو description قديم قبل الحقن
  html = html.replace(/<title>[\s\S]*?<\/title>\s*/g, '');
  html = html.replace(/<meta name="description"[^>]*>\s*/g, '');
  html = html.replace(/<meta charset="utf-8">/, '<meta charset="utf-8">\n' + headBlock(key));
  writeFileSync(key, html);
  console.log('seo →', key);
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = Object.entries(pages).map(([k, p]) => `  <url>
    <loc>${site.url}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n');
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);

// robots.txt
writeFileSync('robots.txt', `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`);

// manifest
writeFileSync('manifest.webmanifest', JSON.stringify({
  name: site.name + ' — ' + site.nameEn,
  short_name: site.name,
  description: pages['index.html'].description,
  lang: site.lang,
  dir: site.dir,
  start_url: '/',
  display: 'standalone',
  background_color: '#FFFCF2',
  theme_color: site.themeColor,
  icons: [
    { src: '/assets/brand/favicon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/assets/brand/favicon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
  ]
}, null, 2) + '\n');

console.log('sitemap.xml · robots.txt · manifest.webmanifest — done');
