/**
 * Gabarit commun à toutes les pages du site (accueil, pages, projets).
 * Un seul endroit pour l'en-tête, le menu, le pied de page et les scripts.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://graphykha.fr';
/** Incrémenter à chaque modification de style.css / script.js / animations.js (vide les caches) */
export const ASSET_VERSION = 'v=20';
export const SHARE_IMAGE = `${SITE}/image/graphykha-partage.jpg`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NAV = [
    { href: '/services/', label: 'Services', key: 'services' },
    { href: '/portfolio/', label: 'Portfolio', key: 'portfolio' },
    { href: '/a-propos/', label: 'À propos', key: 'a-propos' },
    { href: '/contact/', label: 'Contact', key: 'contact' }
];

function header(active) {
    const items = NAV.map(n => {
        const cur = n.key === active ? ' aria-current="page"' : '';
        return `                    <li class="nav-item">
                        <a href="${n.href}" class="nav-link"${cur}>${n.label}</a>
                    </li>`;
    }).join('\n');
    return `    <!-- Header -->
    <header id="header">
        <nav class="navbar" aria-label="Navigation principale">
            <div class="nav-container">
                <a href="/" class="logo" aria-label="Graphykha, retour à l'accueil">
                    <img src="/image/logo-graphykha.webp" alt="Logo Graphykha - GK" class="logo-img">
                </a>
                <ul class="nav-menu" id="nav-menu">
${items}
                </ul>
                <a href="/contact/" class="cta-button primary nav-cta">
                    <span class="cta-label">Demander un devis</span>
                </a>
                <button class="hamburger" id="hamburger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav-menu">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </button>
            </div>
        </nav>
    </header>`;
}

/** Bandeau de fin de page qui renvoie vers la page Contact */
export const CTA = `
        <!-- Appel à me contacter -->
        <section class="cta-band">
            <div class="container cta-band-inner" data-reveal>
                <p class="eyebrow">Un projet en tête&nbsp;?</p>
                <h2 class="section-title">Parlons de votre projet</h2>
                <p class="section-subtitle">Racontez-moi votre activité et ce dont vous avez besoin : on construit ensemble une image qui vous ressemble.</p>
                <div class="hero-buttons cta-band-actions">
                    <a href="/contact/" class="cta-button primary">
                        <span class="cta-label">Demander un devis</span>
                        <span class="cta-arrow" aria-hidden="true">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                        </span>
                    </a>
                    <a href="tel:0778638195" class="link-underline">07 78 63 81 95</a>
                </div>
            </div>
        </section>`;

const footer = () => readFileSync(join(root, 'src/partials/footer.html'), 'utf8').replace(/\s+$/, '');

/**
 * @param {object} o
 * @param {string} o.path         Chemin public ("/", "/services/"...)
 * @param {string} o.title        Balise title
 * @param {string} o.description  Meta description
 * @param {string} o.body         Contenu de <main>
 * @param {string} [o.active]     Clé du menu actif
 * @param {string} [o.bodyClass]
 * @param {string} [o.ogType]
 * @param {string} [o.ogImage]
 * @param {string} [o.ogImageAlt]
 * @param {string} [o.headExtra]  JSON-LD, preload...
 * @param {string} [o.robots]     Surcharge de la balise robots (ex. noindex)
 */
export function renderPage(o) {
    const url = SITE + o.path;
    const img = o.ogImage || SHARE_IMAGE;
    const imgAlt = o.ogImageAlt || 'Logo Graphykha : monogramme GK et logotype GRAPHYKHA sur fond beige';
    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(o.title)}</title>
    <meta name="description" content="${esc(o.description)}">
    <meta name="author" content="Graphykha">
    <meta name="robots" content="${o.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
    <link rel="canonical" href="${url}">

    <!-- Icônes -->
    <link rel="icon" href="/favicon.ico" sizes="48x48">
    <link rel="icon" type="image/png" sizes="32x32" href="/image/gk-icon-32.png">
    <link rel="apple-touch-icon" href="/image/gk-icon-180.png">
    <link rel="manifest" href="/site.webmanifest">

    <!-- Partage (Open Graph / Twitter) -->
    <meta property="og:type" content="${o.ogType || 'website'}">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(o.title)}">
    <meta property="og:description" content="${esc(o.description)}">
    <meta property="og:image" content="${img}">${img === SHARE_IMAGE ? `
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">` : ''}
    <meta property="og:image:alt" content="${esc(imgAlt)}">
    <meta property="og:site_name" content="Graphykha">
    <meta property="og:locale" content="fr_FR">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(o.title)}">
    <meta name="twitter:description" content="${esc(o.description)}">
    <meta name="twitter:image" content="${img}">

    <!-- SEO local -->
    <meta name="geo.region" content="FR-30">
    <meta name="geo.placename" content="Nîmes">
    <meta name="geo.position" content="43.8367;4.3601">
    <meta name="ICBM" content="43.8367, 4.3601">
${o.headExtra ? o.headExtra.replace(/\s+$/, '') + '\n' : ''}    <link rel="stylesheet" href="/style.css?${ASSET_VERSION}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,300;1,9..144,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>
<body${o.bodyClass ? ` class="${o.bodyClass}"` : ''}>
    <a href="#contenu" class="skip-link">Aller au contenu</a>
    <!-- Grain papier (overlay fixe) -->
    <div class="grain" aria-hidden="true"></div>

${header(o.active)}

    <main id="contenu" tabindex="-1">
${o.body.replace(/\s+$/, '')}
    </main>

${footer()}

    <!-- Animations : GSAP (ScrollTrigger + SplitText) et Lenis, en amélioration progressive -->
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js"></script>
    <script src="/animations.js?${ASSET_VERSION}"></script>
    <script src="/script.js?${ASSET_VERSION}"></script>
</body>
</html>
`;
}
