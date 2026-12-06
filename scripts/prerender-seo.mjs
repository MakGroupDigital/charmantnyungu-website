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
const expertiseDomains = JSON.parse(readFileSync(join(root, 'data/expertiseDomains.json'), 'utf8'));
const projects = JSON.parse(readFileSync(join(root, 'data/projects.json'), 'utf8'));

const pageTypes = { home: 'WebPage', about: 'AboutPage', projects: 'CollectionPage', gallery: 'CollectionPage', legal: 'WebPage' };

// Données structurées propres à chaque page : type de page, fil d'Ariane,
// et selon la page le catalogue de services ou la liste des projets.
const structuredData = (key, page, url) => {
  const site = seo.siteUrl;
  const graph = [
    {
      '@type': pageTypes[key] || 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'fr-FR',
      isPartOf: { '@id': `${site}/#website` },
      about: { '@id': `${site}/#person` },
      ...(key === 'home' ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
    },
  ];
  if (key !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: page.h1, item: url },
      ],
    });
  }
  if (key === 'expertise') {
    graph.push({
      '@type': 'OfferCatalog',
      '@id': `${url}#services`,
      name: 'Services de conseil de Charmant Nyungu K.',
      itemListElement: expertiseDomains.map((domain) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: domain.title,
          description: domain.desc,
          serviceType: domain.points.join(', '),
          provider: { '@id': `${site}/#person` },
          areaServed: ['Kinshasa', 'Dakar', 'République démocratique du Congo', 'Sénégal', 'Afrique'],
        },
      })),
    });
  }
  if (key === 'projects') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#projets`,
      name: 'Projets de Charmant Nyungu K.',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: { '@type': 'CreativeWork', name: project.title, description: project.desc, genre: project.category, creator: { '@id': `${site}/#person` } },
      })),
    });
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">\n${json}\n</script>`;
};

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

const render = (key, page) => {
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
  const extra = key === 'expertise'
    ? `<h2>Domaines d'intervention</h2><ul>${expertiseDomains.map((d) => `<li><strong>${escapeText(d.title)}</strong> : ${escapeText(d.desc)}</li>`).join('')}</ul>`
    : key === 'projects'
      ? `<h2>Projets</h2><ul>${projects.map((p) => `<li><strong>${escapeText(p.title)}</strong> : ${escapeText(p.desc)}</li>`).join('')}</ul>`
      : '';
  html = html.replace('<nav aria-label="Pages du site">', `${extra}<nav aria-label="Pages du site">`);
  html = html.replace('</head>', `    ${structuredData(key, page, url)}\n</head>`);
  return html;
};

for (const [key, page] of Object.entries(seo.pages)) {
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, `${page.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(key, page));
  console.log(`prerender-seo: ${key.padEnd(10)} → ${file.replace(root + '/', '')}`);
}
