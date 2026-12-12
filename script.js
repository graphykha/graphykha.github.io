/**
 * Graphykha - Site Vitrine (refonte 2026)
 * Animations, micro-interactions et formulaire de contact
 */

// ============================
// Variables globales
// ============================
let lastScrollTop = 0;
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ============================
// Navigation et Menu Mobile
// ============================

function toggleMobileMenu() {
    const isOpen = navMenu.classList.toggle('active');
    hamburger.classList.toggle('active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    if (window.lenis) {
        isOpen ? window.lenis.stop() : window.lenis.start();
    }
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Ouvrir le menu');
    if (window.lenis) window.lenis.start();
}

if (hamburger && navMenu) {
    hamburger.addEventListener('click', toggleMobileMenu);

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

// ============================
// Navigation fluide
// ============================

function smoothScrollTo(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const targetPosition = targetElement.offsetTop - 90;

        // Lenis prend la main quand les animations GSAP sont actives
        if (window.lenis) {
            window.lenis.scrollTo(targetPosition);
            return;
        }

        window.scrollTo({
            top: targetPosition,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            if (targetId) {
                smoothScrollTo(targetId);
                closeMobileMenu();
            }
        });
    });
});

// ============================
// Header dynamique au scroll
// ============================
function handleHeaderScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    header.classList.toggle('scrolled', scrollTop > 60);

    // Masquer au scroll vers le bas, réafficher vers le haut
    if (scrollTop > lastScrollTop && scrollTop > 300 && !navMenu.classList.contains('active')) {
        header.classList.add('nav-hidden');
    } else {
        header.classList.remove('nav-hidden');
    }

    lastScrollTop = scrollTop;
}

// ============================
// Hero — reveal lettre par lettre
// ============================
function initHeroTitleReveal() {
    const title = document.getElementById('hero-title');
    // Le logotype vectoriel a sa propre apparition en CSS : rien à découper
    if (!title || title.querySelector('img, svg')) return;

    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    title.textContent = '';

    [...text].forEach((char, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.setAttribute('aria-hidden', 'true');
        span.style.setProperty('--i', i);
        span.textContent = char;
        title.appendChild(span);
    });
}

// ============================
// Hero — parallaxe souris sur le visuel
// ============================
function initHeroParallax() {
    if (window.__GK_GSAP) return; // géré par animations.js
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

    const hero = document.querySelector('.hero');
    const arch = document.querySelector('.hero-arch');
    const logoWrap = document.querySelector('.hero-logo-wrap');
    if (!hero || !arch || !logoWrap) return;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let rafId = null;

    function animate() {
        // Interpolation douce vers la position cible
        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;

        arch.style.transform = `translate(${currentX * 10}px, ${currentY * 8}px)`;
        logoWrap.style.transform = `translate(${currentX * 26}px, ${currentY * 20}px)`;

        if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
            rafId = requestAnimationFrame(animate);
        } else {
            rafId = null;
        }
    }

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        targetX = (e.clientX - rect.left) / rect.width - 0.5;
        targetY = (e.clientY - rect.top) / rect.height - 0.5;
        if (!rafId) rafId = requestAnimationFrame(animate);
    });

    hero.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
        if (!rafId) rafId = requestAnimationFrame(animate);
    });
}

// ============================
// Reveals au défilement
// ============================
function initScrollReveals() {
    if (window.__GK_GSAP) return; // géré par animations.js
    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    // Sans moteur d'animation possible, on ne cache jamais rien :
    // le CSS laisse tout visible par défaut (règle de sécurité).
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('is-visible'));
        return;
    }

    // L'état caché n'existe qu'à partir d'ici, une fois l'observer garanti
    document.documentElement.classList.add('reveal-io');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    // Décalage en cascade pour les éléments d'une même grille
    const grids = document.querySelectorAll('.services-grid, .work-grid, .process-steps');
    grids.forEach(grid => {
        grid.querySelectorAll('[data-reveal]').forEach((el, i) => {
            el.style.setProperty('--reveal-delay', `${(i % 3) * 0.1}s`);
        });
    });

    elements.forEach(el => observer.observe(el));
}

// ============================
// Portfolio : filtres animés (technique FLIP)
// ============================
function applyFilterFromUrl() {
    const wanted = new URLSearchParams(location.search).get('filtre');
    if (!wanted) return;
    const btn = document.querySelector(`.filter-btn[data-filter="${CSS.escape(wanted)}"]`);
    if (btn) btn.click();
}

function initPortfolioFilters() {
    const grid = document.getElementById('work-grid');
    const buttons = document.querySelectorAll('.filter-btn');
    if (!grid || !buttons.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.toggle('is-active', b === btn));
            const filter = btn.dataset.filter;

            // Cartes d'études de cas : même filtre, simple masquage
            document.querySelectorAll('.project-card').forEach(card => {
                const show = filter === 'all' || (card.dataset.cat || '').split(' ').includes(filter);
                card.classList.toggle('is-hidden', !show);
            });
            const pc = document.getElementById('project-cards');
            if (pc) pc.classList.toggle('is-empty', !pc.querySelector('.project-card:not(.is-hidden)'));

            const cards = [...grid.querySelectorAll('.work-card')];

            // Position de chaque carte avant le changement
            const firstRects = new Map();
            cards.forEach(card => {
                if (!card.classList.contains('is-hidden')) {
                    firstRects.set(card, card.getBoundingClientRect());
                }
            });

            const appearing = [];
            cards.forEach(card => {
                const wasHidden = card.classList.contains('is-hidden');
                const show = filter === 'all' || card.dataset.cat.split(' ').includes(filter);
                card.classList.toggle('is-hidden', !show);
                if (show && wasHidden) appearing.push(card);
            });

            if (prefersReducedMotion) return;

            // Les cartes déplacées glissent vers leur nouvelle position
            cards.forEach(card => {
                if (card.classList.contains('is-hidden') || appearing.includes(card)) return;
                const first = firstRects.get(card);
                if (!first) return;
                const last = card.getBoundingClientRect();
                const dx = first.left - last.left;
                const dy = first.top - last.top;
                if (!dx && !dy) return;
                card.animate(
                    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
                    { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            });

            // Les nouvelles cartes apparaissent en fondu
            appearing.forEach((card, i) => {
                card.animate(
                    [
                        { opacity: 0, transform: 'scale(0.94) translateY(14px)' },
                        { opacity: 1, transform: 'none' }
                    ],
                    { duration: 450, delay: i * 40, fill: 'backwards', easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            });
        });
    });
}

// ============================
// Comparateur avant / après
// ============================
function initCompareSlider() {
    const compare = document.getElementById('ba-compare');
    if (!compare) return;

    let position = 50;

    function setPosition(pct) {
        position = Math.min(100, Math.max(0, pct));
        compare.style.setProperty('--pos', position + '%');
        compare.setAttribute('aria-valuenow', String(Math.round(position)));
    }

    function moveFromEvent(e) {
        const rect = compare.getBoundingClientRect();
        setPosition(((e.clientX - rect.left) / rect.width) * 100);
    }

    compare.addEventListener('pointerdown', (e) => {
        compare.setPointerCapture(e.pointerId);
        moveFromEvent(e);
    });

    compare.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'touch') {
            if (compare.hasPointerCapture(e.pointerId)) moveFromEvent(e);
        }
    });

    // Accessible au clavier
    compare.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setPosition(position - 4);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            setPosition(position + 4);
        }
    });
}

// ============================
// Carte 3D au survol
// ============================
function initTiltCard() {
    const card = document.getElementById('tilt-card');
    if (!card || prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

    const maxTilt = 10;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;
        card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.02)`;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
}

// ============================
// Slider de mockups (glisser ou boutons)
// ============================
function initMockupSlider() {
    const track = document.getElementById('mockup-track');
    if (!track) return;

    const prevBtn = document.getElementById('mockup-prev');
    const nextBtn = document.getElementById('mockup-next');

    function slideWidth() {
        const slide = track.querySelector('.mockup-slide');
        return slide ? slide.getBoundingClientRect().width + 16 : 320;
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -slideWidth(), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: slideWidth(), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    // Glisser à la souris
    let isDown = false;
    let startX = 0;
    let startScroll = 0;

    track.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse') return;
        isDown = true;
        startX = e.clientX;
        startScroll = track.scrollLeft;
        track.classList.add('is-dragging');
        track.setPointerCapture(e.pointerId);
    });

    track.addEventListener('pointermove', (e) => {
        if (!isDown) return;
        track.scrollLeft = startScroll - (e.clientX - startX);
    });

    ['pointerup', 'pointercancel'].forEach(evt => {
        track.addEventListener(evt, () => {
            isDown = false;
            track.classList.remove('is-dragging');
        });
    });
}

// ============================
// Pages projet : zoom sur les images (visionneuse accessible)
// ============================
function initLightbox() {
    const triggers = [...document.querySelectorAll('[data-zoom]')];
    if (!triggers.length) return;

    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Image agrandie');
    dlg.innerHTML = `
        <figure class="lightbox-figure">
            <img class="lightbox-img" alt="">
            <figcaption class="lightbox-caption"></figcaption>
        </figure>
        <button type="button" class="lightbox-btn lightbox-close" aria-label="Fermer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>
        </button>
        <button type="button" class="lightbox-btn lightbox-prev" aria-label="Image précédente">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 5 8 12 15 19"/></svg>
        </button>
        <button type="button" class="lightbox-btn lightbox-next" aria-label="Image suivante">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 5 16 12 9 19"/></svg>
        </button>
        <p class="lightbox-count" aria-live="polite"></p>`;
    document.body.appendChild(dlg);

    const img = dlg.querySelector('.lightbox-img');
    const cap = dlg.querySelector('.lightbox-caption');
    const count = dlg.querySelector('.lightbox-count');
    const multi = triggers.length > 1;
    dlg.classList.toggle('is-single', !multi);
    let index = 0;
    let opener = null;

    function show(i) {
        index = (i + triggers.length) % triggers.length;
        const src = triggers[index].querySelector('img');
        const fig = triggers[index].closest('figure');
        const caption = fig && fig.querySelector('figcaption');
        img.removeAttribute('src'); // évite d'afficher l'image précédente pendant le chargement
        img.src = src.currentSrc || src.src;
        img.alt = src.alt;
        // Jamais plus grande que sa taille réelle : pas de flou
        img.style.maxWidth = src.naturalWidth ? `min(92vw, ${src.naturalWidth}px)` : '92vw';
        cap.textContent = caption ? caption.textContent : '';
        cap.hidden = !caption;
        count.textContent = multi ? `${index + 1} / ${triggers.length}` : '';
    }

    function open(i, from) {
        opener = from;
        show(i);
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
        document.body.classList.add('lightbox-open');
    }

    function close() {
        if (typeof dlg.close === 'function' && dlg.open) dlg.close();
        else dlg.removeAttribute('open');
    }

    dlg.addEventListener('close', () => {
        document.body.classList.remove('lightbox-open');
        if (opener) opener.focus();
    });

    triggers.forEach((t, i) => t.addEventListener('click', () => open(i, t)));
    dlg.querySelector('.lightbox-close').addEventListener('click', close);
    dlg.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
    dlg.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
    // Clic sur le fond (hors image et boutons) : fermeture
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    dlg.addEventListener('keydown', (e) => {
        if (!multi) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    });
    // Balayage sur mobile
    let x0 = null;
    dlg.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', (e) => {
        if (x0 === null || !multi) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
        x0 = null;
    });
}

// ============================
// Formulaire : sélecteurs personnalisés
// ============================
function initCustomSelects() {
    const wrappers = document.querySelectorAll('[data-select]');

    wrappers.forEach(wrapper => {
        const select = wrapper.querySelector('select');
        if (!select) return;

        const options = [...select.options];
        const placeholder = options[0] && options[0].value === '' ? options[0].textContent : 'Sélectionnez';
        const realOptions = options.filter(o => o.value !== '');

        // Construction de l'interface
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'select-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.innerHTML =
            `<span class="select-value">${placeholder}</span>` +
            `<svg class="select-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

        const menu = document.createElement('ul');
        menu.className = 'select-menu';
        menu.setAttribute('role', 'listbox');

        realOptions.forEach(opt => {
            const li = document.createElement('li');
            li.className = 'select-option';
            li.setAttribute('role', 'option');
            li.setAttribute('data-value', opt.value);
            li.setAttribute('aria-selected', 'false');
            li.textContent = opt.textContent;
            menu.appendChild(li);
        });

        wrapper.appendChild(trigger);
        wrapper.appendChild(menu);

        const valueEl = trigger.querySelector('.select-value');
        const optionEls = [...menu.querySelectorAll('.select-option')];
        let activeIndex = -1;

        function close() {
            wrapper.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
            activeIndex = -1;
            optionEls.forEach(o => o.classList.remove('is-active'));
        }

        function open() {
            // Ferme les autres menus ouverts
            document.querySelectorAll('[data-select].is-open').forEach(w => {
                if (w !== wrapper) w.classList.remove('is-open');
            });
            wrapper.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            const sel = optionEls.findIndex(o => o.getAttribute('aria-selected') === 'true');
            setActive(sel >= 0 ? sel : 0);
        }

        function setActive(i) {
            activeIndex = Math.max(0, Math.min(optionEls.length - 1, i));
            optionEls.forEach((o, idx) => o.classList.toggle('is-active', idx === activeIndex));
            optionEls[activeIndex].scrollIntoView({ block: 'nearest' });
        }

        function choose(li) {
            select.value = li.getAttribute('data-value');
            valueEl.textContent = li.textContent;
            wrapper.setAttribute('data-filled', '');
            optionEls.forEach(o => o.setAttribute('aria-selected', String(o === li)));
            select.dispatchEvent(new Event('change', { bubbles: true }));
            clearFieldError(wrapper);
            close();
            trigger.focus();
        }

        trigger.addEventListener('click', () => {
            wrapper.classList.contains('is-open') ? close() : open();
        });

        optionEls.forEach(li => {
            li.addEventListener('click', () => choose(li));
        });

        trigger.addEventListener('keydown', (e) => {
            const isOpen = wrapper.classList.contains('is-open');
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                isOpen ? setActive(activeIndex + 1) : open();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                isOpen ? setActive(activeIndex - 1) : open();
            } else if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (isOpen && activeIndex >= 0) choose(optionEls[activeIndex]);
                else open();
            } else if (e.key === 'Escape') {
                close();
            }
        });
    });

    // Fermeture au clic extérieur
    document.addEventListener('click', (e) => {
        if (!e.target.closest('[data-select]')) {
            document.querySelectorAll('[data-select].is-open').forEach(w => {
                w.classList.remove('is-open');
                const t = w.querySelector('.select-trigger');
                if (t) t.setAttribute('aria-expanded', 'false');
            });
        }
    });
}

// ============================
// Formulaire : validation et envoi
// ============================
function fieldOf(control) {
    return control.closest('.field');
}

function setFieldError(control, message) {
    const field = fieldOf(control);
    const errorEl = document.getElementById(control.getAttribute('aria-describedby') || '');
    if (field) field.classList.add('has-error');
    if (errorEl) errorEl.textContent = message || '';
}

function clearFieldError(controlOrField) {
    const field = controlOrField.classList && controlOrField.classList.contains('field')
        ? controlOrField
        : fieldOf(controlOrField);
    if (!field) return;
    field.classList.remove('has-error');
    const errorEl = field.querySelector('.field-error');
    if (errorEl) errorEl.textContent = '';
}

function initFormValidation() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validate() {
        let isValid = true;

        // Champs texte requis
        form.querySelectorAll('.field input[required], .field textarea[required], .field select[required]').forEach(control => {
            clearFieldError(control);
            const value = (control.value || '').trim();
            if (!value) {
                setFieldError(control, 'Ce champ est requis.');
                isValid = false;
            } else if (control.type === 'email' && !emailRegex.test(value)) {
                setFieldError(control, 'Adresse e-mail invalide.');
                isValid = false;
            } else if (control.id === 'message' && value.length < 20) {
                setFieldError(control, 'Merci de détailler un peu plus (20 caractères minimum).');
                isValid = false;
            }
        });

        // Consentement
        const consent = form.querySelector('#consent');
        const consentError = document.getElementById('consent-error');
        if (consent && !consent.checked) {
            if (consentError) consentError.textContent = 'Merci de cocher cette case pour continuer.';
            isValid = false;
        } else if (consentError) {
            consentError.textContent = '';
        }

        return isValid;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (validate()) {
            await sendFormData(form);
        } else {
            const firstError = form.querySelector('.has-error, #consent-error:not(:empty)');
            if (firstError) firstError.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
    });

    // Effacer l'erreur dès que l'utilisateur corrige
    form.querySelectorAll('input, textarea, select').forEach(control => {
        control.addEventListener('input', () => clearFieldError(control));
        control.addEventListener('change', () => clearFieldError(control));
    });

    const consent = form.querySelector('#consent');
    if (consent) {
        consent.addEventListener('change', () => {
            const consentError = document.getElementById('consent-error');
            if (consent.checked && consentError) consentError.textContent = '';
        });
    }

    // Compteur de caractères
    const messageField = form.querySelector('#message');
    const charCounter = form.querySelector('.char-counter');
    if (messageField && charCounter) {
        messageField.addEventListener('input', () => {
            charCounter.textContent = `${messageField.value.length} / 2000 caractères`;
        });
    }
}

// Envoi via l'API Resend, avec animation du bouton
async function sendFormData(form) {
    const btn = form.querySelector('.submit-btn');
    btn.dataset.state = 'loading';
    btn.disabled = true;

    try {
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            company: formData.get('company'),
            project_type: formData.get('project_type'),
            budget: formData.get('budget'),
            timeline: formData.get('timeline'),
            message: formData.get('message')
        };

        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            btn.dataset.state = 'success';
            setTimeout(() => resetForm(form, btn), 3200);
        } else {
            throw new Error(result.error || 'Erreur lors de l\'envoi');
        }
    } catch (error) {
        console.error('Erreur:', error);
        btn.dataset.state = 'idle';
        btn.disabled = false;
        const consentError = document.getElementById('consent-error');
        if (consentError) {
            consentError.textContent = 'L\'envoi a échoué. Réessayez ou écrivez-moi directement à contact@graphykha.fr.';
        }
    }
}

function resetForm(form, btn) {
    form.reset();
    btn.dataset.state = 'idle';
    btn.disabled = false;
    // Réinitialise les sélecteurs personnalisés
    form.querySelectorAll('[data-select]').forEach(wrapper => {
        wrapper.removeAttribute('data-filled');
        const valueEl = wrapper.querySelector('.select-value');
        const select = wrapper.querySelector('select');
        if (valueEl && select && select.options[0]) valueEl.textContent = select.options[0].textContent;
        wrapper.querySelectorAll('.select-option').forEach(o => o.setAttribute('aria-selected', 'false'));
    });
    const charCounter = form.querySelector('.char-counter');
    if (charCounter) charCounter.textContent = '0 / 2000 caractères';
}

// ============================
// Accessibilité
// ============================

function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }

        const sections = ['hero', 'services', 'portfolio', 'about', 'contact'];
        const keyNumber = parseInt(e.key);

        if (keyNumber >= 1 && keyNumber <= sections.length && e.altKey) {
            e.preventDefault();
            smoothScrollTo(sections[keyNumber - 1]);
        }
    });
}

// ============================
// Performance
// ============================

function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================
// Initialisation
// ============================

document.addEventListener('DOMContentLoaded', function() {
    if (!header) {
        console.warn('Header element not found');
        return;
    }

    initHeroTitleReveal();
    initHeroParallax();
    initScrollReveals();
    initPortfolioFilters();
    applyFilterFromUrl();
    initLightbox();
    initCompareSlider();
    initTiltCard();
    initMockupSlider();
    initCustomSelects();
    initFormValidation();
    initKeyboardNavigation();
});

window.addEventListener('scroll', throttle(handleHeaderScroll, 10), { passive: true });

window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        closeMobileMenu();
    }
});

// Styles injectés pour les états d'erreur du formulaire
const dynamicStyles = `
    <style>
        .form-error {
            animation: slideInDown 0.3s ease-out;
        }

        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .form-group input.error,
        .form-group select.error,
        .form-group textarea.error,
        .checkbox-input.error {
            border-color: #b3402f !important;
            box-shadow: 0 0 0 3px rgba(179, 64, 47, 0.1) !important;
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', dynamicStyles);
