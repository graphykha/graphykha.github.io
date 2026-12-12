/**
 * Génère tout le site statique à partir du gabarit commun (scripts/layout.mjs) :
 *   - les pages : /, /services/, /portfolio/, /a-propos/, /contact/  (src/pages/*.html)
 *   - une page par projet : /projets/<slug>/                         (content/projects.mjs)
 *
 * Usage : npm run build
 */

import { projects } from '../content/projects.mjs';
import { root, SITE, esc, renderPage, CTA } from './layout.mjs';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

// ---------- Images WebP (générées automatiquement si cwebp est installé) ----------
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

async function write(rel, html) {
    const abs = join(root, rel);
    await mkdir(join(abs, '..'), { recursive: true });
    await writeFile(abs, html, 'utf8');
    console.log(`✓ ${rel}`);
}

// ======================================================================
// Cartes de projets (accueil + portfolio)
// ======================================================================
function cardHtml(p) {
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
const CARDS = projects.filter(p => p.card).map(cardHtml).join('\n');

// ======================================================================
// Pages
// ======================================================================
// Anciennes adresses à ancre (graphykha.fr/#contact…) : redirigées vers les nouvelles pages
const HASH_REDIRECT = `    <script>(function(){var m={'#services':'/services/','#portfolio':'/portfolio/','#about':'/a-propos/','#contact':'/contact/'};var t=m[location.hash];if(t)location.replace(t);})();</script>`;

const PAGES = [
    {
        src: 'accueil', out: 'index.html', path: '/', bodyClass: 'page-home',
        title: 'Graphykha | Graphiste freelance à Nîmes · Logo, identité visuelle, print et web',
        description: 'Graphiste freelance à Nîmes (Gard) : création de logos, identités visuelles, cartes de visite, flyers et sites web pour artisans, commerces et entrepreneurs. Contactez Graphykha pour votre projet.',
        headExtra: async () => HASH_REDIRECT + '\n' + await readFile(join(root, 'src/partials/jsonld-person.html'), 'utf8')
    },
    {
        src: 'services', out: 'services/index.html', path: '/services/', active: 'services', bodyClass: 'page-inner',
        title: 'Services : logo, identité visuelle, print et web | Graphykha, graphiste à Nîmes',
        description: "Identité visuelle complète, logo sur-mesure, site vitrine, cartes de visite, flyers et brochures, QR codes design : les services de Graphykha, graphiste freelance à Nîmes, et sa méthode de travail."
    },
    {
        src: 'portfolio', out: 'portfolio/index.html', path: '/portfolio/', active: 'portfolio', bodyClass: 'page-inner',
        title: 'Portfolio : logos, identités visuelles et print | Graphykha, graphiste à Nîmes',
        description: "Les réalisations de Graphykha, graphiste freelance à Nîmes : identités visuelles, logos, cartes de visite, flyers et signalétique pour R'Toiture, 2i Gestion, Classy Caftan, Noisette et d'autres."
    },
    {
        src: 'a-propos', out: 'a-propos/index.html', path: '/a-propos/', active: 'a-propos', bodyClass: 'page-inner',
        title: 'Qui suis-je ? | Graphykha, graphiste freelance à Nîmes',
        description: "Graphykha, graphiste freelance à Nîmes, passionnée d'art visuel et de communication : j'accompagne entreprises, entrepreneurs et associations dans la création de leur identité visuelle."
    },
    {
        src: 'contact', out: 'contact/index.html', path: '/contact/', active: 'contact', bodyClass: 'page-inner',
        title: 'Contact et devis | Graphykha, graphiste freelance à Nîmes',
        description: 'Un projet de logo, d\'identité visuelle, de cartes de visite ou de site ? Contactez Graphykha, graphiste freelance à Nîmes, par téléphone au 07 78 63 81 95 ou via le formulaire.'
    },
    {
        src: 'mentions-legales', out: 'mentions-legales.html', path: '/mentions-legales.html', bodyClass: 'page-inner',
        title: 'Mentions légales | Graphykha',
        description: "Mentions légales du site graphykha.fr : éditeur, adresse, hébergement, propriété intellectuelle et droit applicable."
    },
    {
        src: 'politique-confidentialite', out: 'politique-confidentialite.html', path: '/politique-confidentialite.html', bodyClass: 'page-inner',
        title: 'Politique de confidentialité | Graphykha',
        description: "Comment Graphykha collecte, utilise et protège les données envoyées via le formulaire de contact de graphykha.fr, et comment exercer vos droits."
    },
    {
        src: 'merci', out: 'thank-you.html', path: '/thank-you.html', bodyClass: 'page-inner page-message',
        robots: 'noindex, follow',
        title: 'Merci pour votre message | Graphykha',
        description: 'Votre demande a bien été transmise à Graphykha.'
    },
    {
        src: '404', out: '404.html', path: '/404.html', bodyClass: 'page-inner page-message',
        robots: 'noindex, follow',
        title: 'Page introuvable | Graphykha',
        description: "Cette page n'existe pas ou a changé d'adresse."
    }
];

for (const pg of PAGES) {
    let body = await readFile(join(root, 'src/pages', pg.src + '.html'), 'utf8');
    body = body.replace('{{PROJECT_CARDS}}', CARDS).replace('{{CTA}}', CTA);
    const headExtra = typeof pg.headExtra === 'function' ? await pg.headExtra() : pg.headExtra;
    await write(pg.out, renderPage({ ...pg, body, headExtra }));
}

// ======================================================================
// Pages projet
// ======================================================================
function jsonLd(p) {
    const crumbs = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE}/portfolio/` },
            { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE}/projets/${p.slug}/` }
        ]
    };
    return `    <script type="application/ld+json">
${JSON.stringify(crumbs, null, 2)}
    </script>
    <script type="application/ld+json">
${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.title,
        url: `${SITE}/projets/${p.slug}/`,
        image: `${SITE}${encodeURI(p.cover.src)}`,
        description: p.metaDescription,
        dateCreated: p.year,
        genre: p.categories,
        creator: { '@type': 'Person', name: 'Graphykha', url: SITE, jobTitle: 'Graphiste freelance' },
        sourceOrganization: { '@type': 'Organization', name: p.client }
    }, null, 2)}
    </script>`;
}

// « Intitulé : texte » -> intitulé en gras (puces des choix créatifs)
function bullet(text) {
    const m = text.match(/^([^:]{2,40}) : (.+)$/s);
    return m ? `<strong>${esc(m[1])}</strong> : ${esc(m[2])}` : esc(text);
}

function figure(img) {
    // width/height réels : pas de saut de mise en page, jamais plus grande que sa taille native
    return `
                        <figure class="pp-figure">
                            <button type="button" class="pp-zoom" data-zoom aria-label="Agrandir l'image : ${esc(img.alt)}" style="max-width: min(100%, ${img.width}px)">
                                <img src="${encodeURI(webp(img.src))}" alt="${esc(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy" decoding="async">
                            </button>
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

/** Liens vers le projet précédent et le suivant (la liste boucle) */
function pagerHtml(i) {
    const n = projects.length;
    const prev = projects[(i - 1 + n) % n], next = projects[(i + 1) % n];
    const thumb = (q) => q.card ? q.card.image.src : q.cover.src;
    const link = (q, dir, label) => `                    <a class="pp-pager-link pp-pager-${dir}" href="/projets/${q.slug}/">
                        <img src="${encodeURI(webp(thumb(q), 900))}" alt="" width="120" height="80" loading="lazy" decoding="async">
                        <span class="pp-pager-text">
                            <span class="pp-pager-label">${label}</span>
                            <span class="pp-pager-title">${esc(q.title)}</span>
                        </span>
                    </a>`;
    return `                <nav class="pp-pager" aria-label="Autres projets">
${link(prev, 'prev', 'Projet précédent')}
${link(next, 'next', 'Projet suivant')}
                </nav>`;
}

function projectBody(p, i) {
    const cats = p.categories.join(' · ');
    const isCase = Array.isArray(p.sections);
    const back = `                    <a href="/portfolio/" class="pp-back">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                        Tous les projets
                    </a>`;
    const head = `                <header class="pp-head">
${back}
                    <p class="eyebrow">${esc(isCase ? (p.kind || cats) : cats)} · ${esc(p.year)}</p>
                    <h1 class="section-title pp-title">${esc(p.title)}</h1>
                    <p class="pp-client">${isCase ? esc(p.card ? p.card.subtitle : p.client) : 'Client : ' + esc(p.client)}</p>
                    <dl class="pp-facts">
                        <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
                        <div><dt>Mission</dt><dd>${esc(p.kind || cats)}</dd></div>
                        <div><dt>Domaine</dt><dd>${esc(cats)}</dd></div>
                        <div><dt>Année</dt><dd>${esc(p.year)}</dd></div>
                    </dl>
                </header>`;

    const content = isCase
        ? `                <div class="pp-sections">
${sectionsHtml(p)}
                </div>`
        : `                <figure class="pp-cover">
                    <img src="${encodeURI(webp(p.cover.src))}" alt="${esc(p.cover.alt)}">
                </figure>

                <div class="pp-body">
                    <p class="about-lead pp-lead">${esc(p.lead)}</p>
${p.blocks.map(b => `                    <p>${esc(b)}</p>`).join('\n')}
                </div>

                <div class="pp-gallery">
${p.gallery.map(g => `
                <figure class="pp-media" data-reveal>
                    <button type="button" class="pp-zoom" data-zoom aria-label="Agrandir l'image : ${esc(g.alt)}">
                        <img src="${encodeURI(webp(g.src))}" alt="${esc(g.alt)}" loading="lazy">
                    </button>
                    ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ''}
                </figure>`).join('\n')}
                </div>`;

    return `        <article class="pp">
            <div class="container">
${head}

${content}

${pagerHtml(i)}

                <aside class="pp-cta" aria-label="Contact">
                    <h2 class="case-title">Un projet du même genre en tête&nbsp;?</h2>
                    <div class="hero-buttons">
                        <a href="/contact/" class="cta-button primary">
                            <span class="cta-label">Démarrer un projet</span>
                            <span class="cta-arrow" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                            </span>
                        </a>
                        <a href="/portfolio/" class="link-underline">Voir les autres projets</a>
                    </div>
                </aside>
            </div>
        </article>`;
}

for (const [i, p] of projects.entries()) {
    await write(`projets/${p.slug}/index.html`, renderPage({
        path: `/projets/${p.slug}/`,
        title: p.metaTitle,
        description: p.metaDescription,
        active: 'portfolio',
        bodyClass: 'project-page',
        ogType: 'article',
        ogImage: SITE + encodeURI(p.cover.src),
        ogImageAlt: p.cover.alt,
        headExtra: jsonLd(p),
        body: projectBody(p, i)
    }));
}

console.log(`\n${PAGES.length} pages + ${projects.length} pages projet générées (${projects.filter(p => p.card).length} cartes).`);
