/**
 * Génère les pages projets statiques : projets/<slug>/index.html
 *
 * Usage : npm run build:projets
 * Source de vérité : content/projects.mjs
 */

import { projects } from '../content/projects.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://graphykha.fr';
const CSS_VERSION = 'v=9';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function jsonLd(p) {
    return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.title,
        url: `${SITE}/projets/${p.slug}/`,
        image: `${SITE}${encodeURI(p.cover.src)}`,
        description: p.metaDescription,
        dateCreated: p.year,
        genre: p.categories,
        creator: {
            '@type': 'Person',
            name: 'Graphykha',
            url: SITE,
            jobTitle: 'Graphiste Freelance'
        },
        sourceOrganization: { '@type': 'Organization', name: p.client }
    }, null, 2);
}

function page(p) {
    const cats = p.categories.join(' · ');
    const galleryHtml = p.gallery.map(g => `
                <figure class="pp-media" data-reveal>
                    <img src="${encodeURI(g.src)}" alt="${esc(g.alt)}" loading="lazy">
                    ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}
                </figure>`).join('\n');

    const blocksHtml = p.blocks.map(b => `                    <p>${esc(b)}</p>`).join('\n');

    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(p.metaTitle)}</title>
    <meta name="description" content="${esc(p.metaDescription)}">
    <link rel="canonical" href="${SITE}/projets/${p.slug}/">
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <link rel="icon" type="image/svg+xml" href="/logo-gk.svg">
    <meta property="og:type" content="article">
    <meta property="og:url" content="${SITE}/projets/${p.slug}/">
    <meta property="og:title" content="${esc(p.metaTitle)}">
    <meta property="og:description" content="${esc(p.metaDescription)}">
    <meta property="og:image" content="${SITE}${encodeURI(p.cover.src)}">
    <meta property="og:site_name" content="Graphykha">
    <meta property="og:locale" content="fr_FR">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(p.metaTitle)}">
    <meta name="twitter:description" content="${esc(p.metaDescription)}">
    <meta name="twitter:image" content="${SITE}${encodeURI(p.cover.src)}">
    <script type="application/ld+json">
${jsonLd(p)}
    </script>
    <link rel="stylesheet" href="/style.css?${CSS_VERSION}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,300;1,9..144,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>
<body class="project-page">
    <div class="grain" aria-hidden="true"></div>

    <header id="header">
        <nav class="navbar" aria-label="Navigation principale">
            <div class="nav-container">
                <a href="/" class="logo" aria-label="Graphykha - retour à l'accueil">
                    <img src="/image/logo-graphykha.png" alt="Logo Graphykha - GK" class="logo-img">
                </a>
                <a href="/#portfolio" class="pp-back">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                    Tous les projets
                </a>
            </div>
        </nav>
    </header>

    <main>
        <article class="pp">
            <div class="container">
                <header class="pp-head">
                    <p class="eyebrow">${esc(cats)} · ${esc(p.year)}</p>
                    <h1 class="section-title pp-title">${esc(p.title)}</h1>
                    <p class="pp-client">Client : ${esc(p.client)}</p>
                </header>

                <figure class="pp-cover">
                    <img src="${encodeURI(p.cover.src)}" alt="${esc(p.cover.alt)}">
                </figure>

                <div class="pp-body">
                    <p class="about-lead pp-lead">${esc(p.lead)}</p>
${blocksHtml}
                </div>

                <div class="pp-gallery">
${galleryHtml}
                </div>

                <aside class="pp-cta" aria-label="Contact">
                    <h2 class="case-title">Un projet du même genre en tête&nbsp;?</h2>
                    <div class="hero-buttons">
                        <a href="/#contact" class="cta-button primary">
                            <span class="cta-label">Démarrer un projet</span>
                            <span class="cta-arrow" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                            </span>
                        </a>
                        <a href="/#portfolio" class="link-underline">Voir les autres projets</a>
                    </div>
                </aside>
            </div>
        </article>
    </main>

    <footer id="footer" class="footer pp-footer">
        <div class="container">
            <div class="footer-bottom">
                <div class="footer-legal">
                    <a href="/mentions-legales.html">Mentions légales</a>
                    <a href="/politique-confidentialite.html">Politique de confidentialité</a>
                </div>
                <p class="footer-copyright">© 2026 Graphykha. Tous droits réservés. <span class="footer-credit">Créé par <a href="https://tblt.site" target="_blank" rel="noopener">tblt</a></span></p>
            </div>
        </div>
    </footer>
</body>
</html>
`;
}

for (const p of projects) {
    const dir = join(root, 'projets', p.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'index.html'), page(p), 'utf8');
    console.log(`✓ projets/${p.slug}/index.html`);
}
console.log(`${projects.length} pages générées.`);
