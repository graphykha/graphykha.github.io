/**
 * Graphykha - Animations immersives (GSAP + Lenis)
 *
 * Amélioration progressive : si les CDN ne chargent pas, script.js
 * reprend la main avec ses reveals IntersectionObserver natifs.
 *
 * Règles de performance :
 * - Seuls transform et opacity sont animés en continu au scroll (scrub)
 * - Les reveals ponctuels (clip-path) ne jouent qu'une fois, jamais en boucle
 * - Aucun filter: blur() animé
 * - prefers-reduced-motion coupe tout mouvement non essentiel
 */

window.__GK_GSAP = !!(window.gsap && window.ScrollTrigger && window.Lenis);

(function () {
    if (!window.__GK_GSAP) return;

    // Enregistrement des plugins, une seule fois
    gsap.registerPlugin(ScrollTrigger, SplitText);

    // iOS : la barre d'adresse déclenche des resize à chaque scroll,
    // ce qui recalcule les triggers en plein défilement
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Neutralise les transitions CSS des reveals natifs (GSAP prend la main)
    document.documentElement.classList.add('gsap-on');

    const EASE = 'power3.out'; // proche de cubic-bezier(0.22, 1, 0.36, 1)
    let titlesSplit = false;

    document.addEventListener('DOMContentLoaded', () => {
        const mm = gsap.matchMedia();

        mm.add(
            {
                reduce: '(prefers-reduced-motion: reduce)',
                desktop: '(min-width: 769px)',
                fine: '(pointer: fine)'
            },
            (ctx) => {
                const { reduce, desktop, fine } = ctx.conditions;

                // Mouvement réduit : tout est visible, rien ne bouge
                if (reduce) {
                    gsap.set('[data-reveal]', { opacity: 1, y: 0, clearProps: 'all' });
                    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
                    return;
                }

                const cleanups = [];

                // ------------------------------------------------
                // Lenis : scroll doux, desktop uniquement.
                // Sur tactile, Lenis se désynchronise du scroll natif
                // (lenis.scroll reste à 0) et ScrollTrigger ne reçoit
                // plus d'updates : les sections restaient invisibles.
                // Sur mobile, ScrollTrigger écoute le scroll natif.
                // ------------------------------------------------
                if (desktop && fine) {
                    const lenis = new Lenis({ autoRaf: false, lerp: 0.12 });
                    window.lenis = lenis;
                    lenis.on('scroll', ScrollTrigger.update);
                    const raf = (time) => lenis.raf(time * 1000);
                    gsap.ticker.add(raf);
                    gsap.ticker.lagSmoothing(0);
                    cleanups.push(() => {
                        gsap.ticker.remove(raf);
                        lenis.destroy();
                        window.lenis = null;
                    });
                }

                // ------------------------------------------------
                // Barre de progression du scroll
                // ------------------------------------------------
                const bar = document.createElement('div');
                bar.className = 'scroll-progress';
                bar.setAttribute('aria-hidden', 'true');
                document.body.appendChild(bar);
                gsap.fromTo(bar, { scaleX: 0 }, {
                    scaleX: 1,
                    ease: 'none',
                    immediateRender: true,
                    scrollTrigger: {
                        trigger: document.body,
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: 0.3
                    }
                });
                cleanups.push(() => bar.remove());

                // ------------------------------------------------
                // Apparition des sections (une seule fois)
                // ------------------------------------------------
                const grids = ['.services-grid', '.work-grid', '.process-steps'];
                document.querySelectorAll('[data-reveal]').forEach(el => {
                    if (el.classList.contains('is-visible')) return;
                    let delay = 0;
                    const parent = el.parentElement && el.parentElement.closest(grids.join(','));
                    const grid = el.closest(grids.join(','));
                    if (grid || parent) {
                        const g = grid || parent;
                        const items = [...g.querySelectorAll('[data-reveal]')];
                        delay = (items.indexOf(el) % 3) * 0.08;
                    }
                    gsap.fromTo(el,
                        { opacity: 0, y: 40 },
                        {
                            opacity: 1, y: 0, duration: 0.8, delay, ease: EASE,
                            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                            onStart() { el.style.willChange = 'transform, opacity'; },
                            onComplete() {
                                el.classList.add('is-visible');
                                el.style.willChange = '';
                                gsap.set(el, { clearProps: 'all' });
                            }
                        }
                    );
                });

                // ------------------------------------------------
                // Filet de sécurité : si un reveal n'a pas joué alors
                // que l'élément est dans le viewport (trigger raté,
                // scroll très rapide, environnement inattendu), on le
                // rend visible immédiatement. Personne ne doit jamais
                // voir une section blanche.
                // ------------------------------------------------
                function revealNow(el) {
                    gsap.killTweensOf(el);
                    el.classList.add('is-visible');
                    el.style.willChange = '';
                    gsap.set(el, { clearProps: 'all' });
                }

                function safetyCheck() {
                    const limit = innerHeight * 0.98;
                    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => {
                        const r = el.getBoundingClientRect();
                        // Dans le viewport OU déjà dépassé (scroll rapide qui a
                        // sauté le trigger) : dans les deux cas, on révèle.
                        if (r.top < limit && getComputedStyle(el).opacity === '0' && !gsap.isTweening(el)) {
                            revealNow(el);
                        }
                    });
                }

                {
                    const ac = new AbortController();
                    let throttled = false;
                    window.addEventListener('scroll', () => {
                        if (throttled) return;
                        throttled = true;
                        setTimeout(() => { throttled = false; safetyCheck(); }, 250);
                    }, { passive: true, signal: ac.signal });
                    const interval = setInterval(safetyCheck, 2000);
                    const firstPass = setTimeout(safetyCheck, 1200);
                    cleanups.push(() => { ac.abort(); clearInterval(interval); clearTimeout(firstPass); });
                }

                // ------------------------------------------------
                // Hero : zoom cinématique de l'arche au scroll
                // ------------------------------------------------
                if (document.querySelector('.hero-arch')) {
                    gsap.timeline({
                        scrollTrigger: {
                            trigger: '.hero',
                            start: 'top top',
                            end: 'bottom top',
                            scrub: true
                        }
                    })
                        .to('.hero-arch', { scale: 1.1, y: 26, transformOrigin: '50% 100%', ease: 'none' }, 0)
                        .to('.hero-logo-wrap', { y: -34, scale: 1.05, ease: 'none' }, 0)
                        .to('.hero-visual-caption', { opacity: 0, ease: 'none' }, 0);
                }

                // Parallaxe souris sur le hero (axe x, le y appartient au scrub)
                if (desktop && fine) {
                    const arch = document.querySelector('.hero-arch');
                    const logo = document.querySelector('.hero-logo-wrap');
                    const hero = document.querySelector('.hero');
                    if (arch && logo && hero) {
                        const archX = gsap.quickTo(arch, 'x', { duration: 0.8, ease: 'power3' });
                        const logoX = gsap.quickTo(logo, 'x', { duration: 0.6, ease: 'power3' });
                        const logoR = gsap.quickTo(logo, 'rotation', { duration: 0.9, ease: 'power3' });
                        const ac = new AbortController();
                        hero.addEventListener('mousemove', (e) => {
                            const r = hero.getBoundingClientRect();
                            const px = (e.clientX - r.left) / r.width - 0.5;
                            archX(px * 14);
                            logoX(px * 30);
                            logoR(px * 2.4);
                        }, { signal: ac.signal });
                        hero.addEventListener('mouseleave', () => { archX(0); logoX(0); logoR(0); }, { signal: ac.signal });
                        cleanups.push(() => ac.abort());
                    }
                }

                // ------------------------------------------------
                // Parallaxe discret (amplitude sous 60px)
                // ------------------------------------------------
                const drift = desktop ? 1 : 0.5;
                [['.about-portrait', 34], ['.contact-info', 20]].forEach(([sel, amp]) => {
                    const el = document.querySelector(sel);
                    if (!el) return;
                    gsap.fromTo(el, { y: amp * drift }, {
                        y: -amp * drift,
                        ease: 'none',
                        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
                    });
                });

                // ------------------------------------------------
                // Grands titres : lignes masquées en cascade (SplitText)
                // Desktop uniquement : le masque cache le texte tant que
                // le trigger n'a pas joué, on ne prend pas ce risque sur
                // mobile où les titres restent simplement visibles.
                // ------------------------------------------------
                if (desktop && !titlesSplit) {
                    titlesSplit = true;
                    document.fonts.ready.then(() => {
                        document.querySelectorAll('.section-title, .case-title').forEach(el => {
                            SplitText.create(el, {
                                type: 'lines',
                                mask: 'lines',
                                autoSplit: true, // re-split au resize
                                onSplit(self) {
                                    return gsap.from(self.lines, {
                                        yPercent: 115,
                                        duration: 0.9,
                                        stagger: 0.09,
                                        ease: EASE,
                                        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
                                    });
                                }
                            });
                        });
                        ScrollTrigger.refresh();
                    });
                }

                // ------------------------------------------------
                // Images : révélées par masque + zoom léger (une fois)
                // Desktop uniquement, même logique de prudence que les titres
                // ------------------------------------------------
                if (desktop) document.querySelectorAll('.work-media, .about-portrait-frame, .case-media').forEach(wrap => {
                    if (wrap.dataset.imgRevealed) return;
                    wrap.dataset.imgRevealed = '1';
                    const img = wrap.querySelector('img, video');
                    const tl = gsap.timeline({
                        scrollTrigger: { trigger: wrap, start: 'top 92%', once: true }
                    });
                    tl.fromTo(wrap,
                        { clipPath: 'inset(10% 6% 10% 6%)', opacity: 0.4 },
                        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1, ease: EASE, clearProps: 'clipPath,opacity' },
                        0
                    );
                    if (img && !img.closest('.ba-compare') && !img.closest('.mockup-track')) {
                        tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.2, ease: EASE, clearProps: 'transform' }, 0);
                    }
                });

                // ------------------------------------------------
                // Interlude vidéo : la carte Nupcibelle prend l'écran.
                // Sticky (équivalent pin, fiable avec Lenis) + scrub qui
                // n'anime que clip-path et transform. Sans GSAP ni .vt-on,
                // la section reste un simple bloc statique visible.
                // ------------------------------------------------
                const vt = document.querySelector('.video-takeover');
                if (vt) {
                    vt.classList.add('vt-on');
                    const frame = vt.querySelector('.vt-frame');
                    const vid = vt.querySelector('.vt-video');
                    const cap = vt.querySelector('.vt-caption');

                    // Fenêtre de départ plus généreuse sur mobile (écran étroit)
                    const startClip = desktop
                        ? 'inset(18% 24% round 28px)'
                        : 'inset(14% 9% round 20px)';

                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: vt,
                            start: 'top top',
                            end: 'bottom bottom',
                            scrub: desktop ? 0.5 : true,
                            onToggle(self) {
                                frame.style.willChange = self.isActive ? 'clip-path' : '';
                                vid.style.willChange = self.isActive ? 'transform' : '';
                            }
                        }
                    });

                    tl.fromTo(frame,
                        { clipPath: startClip },
                        { clipPath: 'inset(0% 0% round 0px)', ease: 'power2.inOut', duration: 1 },
                        0
                    );
                    tl.fromTo(vid,
                        { scale: 1.08 },
                        { scale: 1, ease: 'power2.inOut', duration: 1 },
                        0
                    );
                    if (cap) {
                        tl.fromTo(cap, { opacity: 0, y: 14 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.25 }, 0.6);
                    }

                    cleanups.push(() => {
                        vt.classList.remove('vt-on');
                        frame.style.willChange = '';
                        vid.style.willChange = '';
                    });
                }

                // ------------------------------------------------
                // Portfolio : petit rebond au clic
                // ------------------------------------------------
                {
                    const ac = new AbortController();
                    document.addEventListener('click', (e) => {
                        const card = e.target.closest('.work-card');
                        if (!card) return;
                        gsap.fromTo(card, { scale: 0.97 }, {
                            scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.55)', clearProps: 'scale'
                        });
                    }, { signal: ac.signal });
                    cleanups.push(() => ac.abort());
                }

                // ------------------------------------------------
                // Footer : cascade à l'entrée du viewport
                // ------------------------------------------------
                const footerItems = document.querySelectorAll('.footer-brand, .footer-section, .footer-bottom');
                if (footerItems.length && !document.querySelector('.footer').dataset.cascade) {
                    document.querySelector('.footer').dataset.cascade = '1';
                    gsap.from(footerItems, {
                        y: 30,
                        opacity: 0,
                        duration: 0.7,
                        stagger: 0.12,
                        ease: EASE,
                        clearProps: 'all',
                        scrollTrigger: { trigger: '.footer', start: 'top 88%', once: true }
                    });
                }

                // ------------------------------------------------
                // Curseur personnalisé (desktop, pointeur fin)
                // ------------------------------------------------
                if (desktop && fine) {
                    const cursor = document.createElement('div');
                    cursor.className = 'gk-cursor';
                    cursor.setAttribute('aria-hidden', 'true');
                    cursor.innerHTML = '<span class="gk-cursor-label">Voir</span>';
                    document.body.appendChild(cursor);
                    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

                    const cx = gsap.quickTo(cursor, 'x', { duration: 0.3, ease: 'power3' });
                    const cy = gsap.quickTo(cursor, 'y', { duration: 0.3, ease: 'power3' });
                    const ac = new AbortController();

                    window.addEventListener('mousemove', (e) => {
                        cx(e.clientX);
                        cy(e.clientY);
                    }, { signal: ac.signal });

                    document.addEventListener('mouseover', (e) => {
                        const view = e.target.closest('.work-card, .mockup-slide, .about-portrait, .tilt-card');
                        const link = e.target.closest('a, button, .select-trigger, .ba-compare');
                        cursor.classList.toggle('is-view', !!view);
                        cursor.classList.toggle('is-link', !view && !!link);
                    }, { signal: ac.signal });

                    document.addEventListener('mouseleave', () => cursor.classList.add('is-out'), { signal: ac.signal });
                    document.addEventListener('mouseenter', () => cursor.classList.remove('is-out'), { signal: ac.signal });

                    cleanups.push(() => { ac.abort(); cursor.remove(); });
                }

                return () => cleanups.forEach(fn => fn());
            }
        );

        // Recalcule les positions après le chargement des fonts puis des images
        document.fonts.ready.then(() => ScrollTrigger.refresh());
        window.addEventListener('load', () => ScrollTrigger.refresh());
    });
})();
