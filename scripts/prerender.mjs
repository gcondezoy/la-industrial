// Se ejecuta después de "vite build": escribe un HTML completo por página, con su
// propio título, descripción y contenido, y genera el sitemap y la página 404.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { pages, render, SITE_URL } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);

// El CSS va dentro del HTML: el navegador pinta sin esperar otro archivo
const template = readFileSync(join(dist, 'index.html'), 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
  (_, href) => `<style>${readFileSync(join(dist, href), 'utf8')}</style>`
);
if (!template.includes('<style>')) throw new Error('No se encontró el CSS para incluirlo en el HTML');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html ya no contiene ${pattern}`);
  return html.replace(pattern, () => value);
}

function buildPage(path) {
  const { html, seo } = render(path);
  if (!seo) throw new Error(`${path} no usa el componente <Seo>`);
  let out = template;
  out = replaceOnce(out, /<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  out = replaceOnce(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(seo.description)}" />`);
  out = replaceOnce(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(seo.title)}" />`);
  out = replaceOnce(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.description)}" />`);
  out = replaceOnce(out, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${esc(seo.imageUrl)}" />\n    <meta property="og:url" content="${seo.url}" />`);
  out = replaceOnce(out, /<link rel="canonical"[^>]*>/, seo.noindex
    ? '<meta name="robots" content="noindex" />'
    : `<link rel="canonical" href="${seo.url}" />`);
  if (seo.jsonLdText) {
    out = replaceOnce(out, /<\/head>/, `<script type="application/ld+json" id="page-jsonld">${seo.jsonLdText.replace(/</g, '\\u003c')}</script>\n  </head>`);
  }
  return replaceOnce(out, /<div id="root"><\/div>/, `<div id="root">${html}</div>`);
}

function save(file, content) {
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

for (const { path } of pages) save(path === '/' ? 'index.html' : `${path.slice(1)}.html`, buildPage(path));
save('404.html', buildPage('/404'));

const urls = pages.map(({ path, images }) => [
  '  <url>',
  `    <loc>${SITE_URL}${path}</loc>`,
  ...images.map((img) => `    <image:image><image:loc>${esc(encodeURI(SITE_URL + img))}</image:loc></image:image>`),
  '  </url>'
].join('\n'));
save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`);

// Versiones livianas de cada foto, las que pide el componente <Img>
const fotos = readdirSync(dist).filter((f) => f.endsWith('.webp'));
for (const ancho of [480, 800]) {
  mkdirSync(join(dist, 's', String(ancho)), { recursive: true });
  await Promise.all(fotos.map((f) => sharp(join(dist, f))
    .resize({ width: ancho, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(join(dist, 's', String(ancho), f))));
}

rmSync(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-renderizadas ${pages.length} páginas + 404 + sitemap; ${fotos.length} fotos optimizadas`);
