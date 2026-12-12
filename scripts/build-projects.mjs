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

// ---------- Images WebP (générées automatiquement si cwebp est installé) ----------
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
/** Renvoie la version .webp d'une image locale (la crée au besoin). width = version réduite. */
function webp(src, width) {
    if (!/\.(jpe?g|png)$/i.test(src)) return src;
    const out = src.replace(/\.(jpe?g|png)$/i, width ? `-${width}.webp` : '.webp');
    const absIn = join(root, decodeURI(src)), absOut = join(root, decodeURI(out));
    if (!existsSync(absOut)) {
        try {
            const args = ['-quiet', '-q', '80', '-m', '6'];
            if (width) args.push('-resize', String(width), '0');
            execFileSync('cwebp', [...args, absIn, '-o', absOut]);
        } catch { return src; } // pas de cwebp : on garde l'original
    }
    return out;
}
const SITE = 'https://graphykha.fr';
const CSS_VERSION = 'v=13';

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

// « Intitulé : texte » -> intitulé en gras (puces des choix créatifs)
function bullet(text) {
    const m = text.match(/^([^:]{2,40}) : (.+)$/s);
    return m ? `<strong>${esc(m[1])}</strong> : ${esc(m[2])}` : esc(text);
}

function figure(img) {
    // width/height réels : pas de saut de mise en page, et jamais affichée
    // plus grande que sa taille native (max-width: 100% + width: auto en CSS)
    return `
                        <figure class="pp-figure">
                            <img src="${encodeURI(webp(img.src))}" alt="${esc(img.alt)}" width="${img.width}" height="${img.height}" style="max-width: min(100%, ${img.width}px)" loading="lazy" decoding="async">
                            ${img.caption ? `<figcaption>${esc(img.caption)}</figcaption>` : ''}
                        </figure>`;
}

function sectionsHtml(p) {
    return p.sections.map((s, i) => {
        const id = s.title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const paras = (s.paragraphs || []).map(t => `                        <p>${esc(t)}</p>`).join('\n');
        const list = s.bullets ? `                        <ul class="pp-list">\n${s.bullets.map(b => `                            <li>${bullet(b)}</li>`).join('\n')}\n                        </ul>` : '';
        const imgs = (s.images || []).map(figure).join('');
        return `
                    <section class="pp-section" id="${id}" aria-labelledby="${id}-t">
                        <p class="pp-section-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
                        <h2 class="pp-section-title" id="${id}-t">${esc(s.title)}</h2>
                        <div class="pp-section-text">
${paras}
${list}
                        </div>${imgs}
                    </section>`;
    }).join('\n');
}

/** Carte cliquable du portfolio (home), générée depuis `card` */
export function cardHtml(p) {
    const c = p.card;
    return `                    <article class="project-card" data-cat="${esc(p.filter || '')}">
                        <a class="project-card-link" href="/projets/${p.slug}/" aria-label="Découvrir le projet ${esc(p.title)}">
                            <div class="project-card-media">
                                <img src="${encodeURI(webp(c.image.src, 900))}" srcset="${encodeURI(webp(c.image.src, 900))} 900w, ${encodeURI(webp(c.image.src))} ${c.image.width}w" sizes="(max-width: 700px) 100vw, 480px" alt="${esc(c.image.alt)}" width="${c.image.width}" height="${c.image.height}" loading="lazy" decoding="async">
                            </div>
                            <div class="project-card-body">
                                <p class="project-card-cat">${esc(p.categories.join(' · '))}</p>
                                <h3 class="project-card-title">${esc(p.title)}</h3>
                                <p class="project-card-sub">${esc(c.subtitle)}</p>
                                <p class="project-card-excerpt">${esc(c.excerpt)}</p>
                                <span class="project-card-btn">Découvrir le projet
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                </span>
                            </div>
                        </a>
                    </article>`;
}

function page(p) {
    const cats = p.categories.join(' · ');
    const isCase = Array.isArray(p.sections);
    const galleryHtml = isCase ? '' : p.gallery.map(g => `
                <figure class="pp-media" data-reveal>
                    <img src="${encodeURI(webp(g.src))}" alt="${esc(g.alt)}" loading="lazy">
                    ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}
                </figure>`).join('\n');

    const blocksHtml = isCase ? '' : p.blocks.map(b => `                    <p>${esc(b)}</p>`).join('\n');

    const head = isCase
        ? `                <header class="pp-head">
                    <p class="eyebrow">${esc(p.kind || cats)} · ${esc(p.year)}</p>
                    <h1 class="section-title pp-title">${esc(p.title)}</h1>
                    <p class="pp-client">${esc(p.card ? p.card.subtitle : p.client)}</p>
                </header>`
        : `                <header class="pp-head">
                    <p class="eyebrow">${esc(cats)} · ${esc(p.year)}</p>
                    <h1 class="section-title pp-title">${esc(p.title)}</h1>
                    <p class="pp-client">Client : ${esc(p.client)}</p>
                </header>`;

    const body = isCase
        ? `                <div class="pp-sections">
${sectionsHtml(p)}
                </div>`
        : `                <figure class="pp-cover">
                    <img src="${encodeURI(webp(p.cover.src))}" alt="${esc(p.cover.alt)}">
                </figure>

                <div class="pp-body">
                    <p class="about-lead pp-lead">${esc(p.lead)}</p>
${blocksHtml}
                </div>

                <div class="pp-gallery">
${galleryHtml}
                </div>`;

    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(p.metaTitle)}</title>
    <meta name="description" content="${esc(p.metaDescription)}">
    <link rel="canonical" href="${SITE}/projets/${p.slug}/">
    <link rel="icon" href="/favicon.ico" sizes="48x48">
    <link rel="icon" type="image/png" sizes="32x32" href="/image/gk-icon-32.png">
    <link rel="apple-touch-icon" href="/image/gk-icon-180.png">
    <link rel="manifest" href="/site.webmanifest">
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
${head}

${body}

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

// Cartes du portfolio : injectées dans index.html entre deux repères
import { readFile } from 'node:fs/promises';
const indexPath = join(root, 'index.html');
const START = '<!-- PROJECT-CARDS:START (généré par npm run build:projets, ne pas éditer à la main) -->';
const END = '<!-- PROJECT-CARDS:END -->';
const html = await readFile(indexPath, 'utf8');
const s = html.indexOf(START), e = html.indexOf(END);
if (s === -1 || e === -1) {
    console.warn('Repères PROJECT-CARDS absents de index.html : cartes non générées.');
} else {
    const cards = projects.filter(p => p.card).map(cardHtml).join('\n');
    await writeFile(indexPath, html.slice(0, s + START.length) + '\n' + cards + '\n                    ' + html.slice(e), 'utf8');
    console.log(`${projects.filter(p => p.card).length} cartes injectées dans index.html.`);
}
