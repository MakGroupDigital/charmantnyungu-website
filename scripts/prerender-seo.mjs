// Écrit, après `vite build`, un fichier HTML par page du site (dist/a-propos.html,
// dist/recherche/pe2m2e.html, etc.). Chaque fichier sert dès le HTML initial
// le titre, la description, la canonique et les balises Open Graph de sa page,
// au lieu de ceux de l'accueil. Avec `cleanUrls`, Vercel sert ces fichiers
// directement sur /a-propos, /recherche/pe2m2e…, sans dépendre d'une réécriture.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const seo = JSON.parse(readFileSync(join(root, 'data/seoPages.json'), 'utf8'));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const setMeta = (html, attr, name, value) => {
  const pattern = new RegExp(`(<meta\\s+${attr}="${name.replace(/[:.]/g, '\\$&')}"\\s+content=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`Balise introuvable dans index.html : ${attr}="${name}"`);
  return html.replace(pattern, `$1${escapeAttr(value)}$2`);
};

const navLinks = Object.values(seo.pages)
  .map((page) => `<li><a href="${page.path}">${escapeText(page.h1)}</a></li>`)
  .join('');

const render = (page) => {
  const url = `${seo.siteUrl}${page.path}`;
  const image = new URL(page.image || seo.defaultImage, seo.siteUrl).href;
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(page.title)}</title>`);
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'name', 'keywords', page.keywords);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:secure_url', image);
  html = setMeta(html, 'name', 'twitter:url', url);
  html = setMeta(html, 'name', 'twitter:title', page.title);
  html = setMeta(html, 'name', 'twitter:description', page.description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  html = html.replace(
    /<!--seo-noscript-->[\s\S]*?<!--\/seo-noscript-->/,
    `<!--seo-noscript-->
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h1>${escapeText(page.h1)}</h1>
        <p>${escapeText(page.intro)}</p>
        <nav aria-label="Pages du site"><ul>${navLinks}</ul></nav>
        <p>Contact : consultant@charmantnyungu.com | WhatsApp : +243 835 137 837</p>
      </div>
      <!--/seo-noscript-->`,
  );
  return html;
};

for (const [key, page] of Object.entries(seo.pages)) {
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, `${page.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(page));
  console.log(`prerender-seo: ${key.padEnd(10)} → ${file.replace(root + '/', '')}`);
}
