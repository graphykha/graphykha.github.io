# Graphykha - Site Vitrine Freelance

Un site web vitrine moderne et responsive pour Graphykha, graphiste freelance spécialisée dans la création d'identités visuelles, logos et designs graphiques.

## 🎨 Aperçu

Site web one-page élégant avec :
- ✨ Design moderne respectant l'identité visuelle GK
- 📱 Responsive design (Mobile-first)
- 🚀 Animations fluides et interactions subtiles
- 📧 Formulaire de contact fonctionnel
- 🔍 SEO optimisé
- ♿ Accessibilité web intégrée

## 🛠️ Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles avancés avec variables CSS et Grid/Flexbox
- **JavaScript ES6+** - Animations et interactivité
- **Formspree** - Gestion des formulaires
- **Google Fonts** - Typographie (Playfair Display + Lato)

## 📂 Structure du projet

```
site-maman/
├── index.html                    # Page principale
├── thank-you.html               # Page de remerciement
├── mentions-legales.html        # Mentions légales
├── politique-confidentialite.html # RGPD
├── style.css                    # Styles CSS
├── script.js                    # JavaScript
├── robots.txt                   # SEO - Robots
├── sitemap.xml                  # SEO - Plan du site
├── README.md                    # Documentation
└── GK identité visuelle .pdf    # Charte graphique
```

## 🎨 Palette de couleurs

Basée sur l'identité visuelle GK :

- **Vert sauge principal** : `#6B8E6B`
- **Vert sauge clair** : `#8FA98F` 
- **Beige rosé poudré** : `#E8D5D0`
- **Blanc crème** : `#F7F5F3`
- **Beige clair** : `#F0EBE8`
- **Gris beige** : `#C8C1BD`

## ⚙️ Installation et configuration

### 1. Configuration du formulaire de contact

1. Créez un compte sur [Formspree.io](https://formspree.io)
2. Créez un nouveau formulaire
3. Remplacez `YOUR_FORM_ID` dans `index.html` :
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### 2. Personnalisation

**Coordonnées :**
- Numéro de téléphone mis à jour : `07 78 63 81 95`
- Remplacez `contact@graphykha.fr` par l'email réel
- Ajoutez les liens réseaux sociaux dans le footer

**Images :**
- `image/logo-graphykha.png` - Logo principal Graphykha (✅ intégré)
- `image/graphyka.png` - Nom vectorisé Graphykha (✅ intégré)
- `portfolio/CARTE VISTE R TOITURE AYMEN.jpg` - Carte de visite (✅ intégré)
- `portfolio/IMG_9353.jpg` - Design créatif (✅ intégré)
- `portfolio/IMG_9762.jpg` - Projet artistique (✅ intégré)
- `portfolio/IMG_9989.jpg` - Œuvre créative (✅ intégré)
- `portfolio/57DB1CCF-07C6-48F0-A031-3099CDDF6EA0.mov` - Vidéo processus créatif (✅ intégré)
- `logo-gk-social.jpg` - Image pour réseaux sociaux (1200x630px)
- `photo-graphykha.jpg` - Photo professionnelle
- `portfolio-1.jpg` à `portfolio-6.jpg` - Images du portfolio

**Mentions légales :**
- Complétez le SIRET dans `mentions-legales.html`
- Ajoutez les informations d'hébergement

### 3. SEO

**Domaine :**
Remplacez `https://graphykha.fr` par votre vraie URL dans :
- `index.html` (meta tags)
- `sitemap.xml`
- `robots.txt`

## 🚀 Déploiement

### Option 1 : Netlify (Recommandé)
1. Connectez votre repo GitHub à Netlify
2. Configuration automatique
3. Formulaires Netlify intégrés (alternative à Formspree)

### Option 2 : Hébergement traditionnel
1. Uploadez tous les fichiers via FTP
2. Configurez Formspree pour les formulaires
3. Activez HTTPS

### Option 3 : GitHub Pages
1. Push le code sur GitHub
2. Activez GitHub Pages dans les settings
3. Configurez le domaine personnalisé

## 📊 SEO intégré

### Fonctionnalités SEO
- ✅ Balises meta optimisées
- ✅ Structure HTML sémantique
- ✅ Schema.org (données structurées)
- ✅ Open Graph et Twitter Cards
- ✅ Sitemap XML
- ✅ Robots.txt
- ✅ Images optimisées avec alt
- ✅ Liens internes cohérents

### Core Web Vitals
- ⚡ Chargement rapide
- 🎯 CSS et JS optimisés
- 📱 Mobile-friendly
- ♿ Accessibilité

## 🔧 Optimisations performances

- **CSS** : Variables CSS, mobile-first
- **Images** : Lazy loading, formats optimisés
- **JavaScript** : Modules ES6, throttling des événements
- **Polices** : Preconnect Google Fonts

## ♿ Accessibilité

- Navigation au clavier
- Contrastes respectés
- Attributs ARIA
- Focus visible
- Textes alternatifs

## 📱 Responsive Design

**Breakpoints :**
- Mobile : < 480px
- Tablette : 481px - 768px  
- Desktop : > 768px

## 🎭 Animations

- Fade-in au scroll (Intersection Observer)
- Effets de survol subtils
- Transitions fluides
- Parallaxe léger
- Animations CSS performantes

## 🔒 Conformité RGPD

- Politique de confidentialité complète
- Consentement explicite
- Droit à l'oubli
- Minimisation des données
- Sécurisation des données

## 📞 Support et maintenance

### Mises à jour recommandées
- Contenus portfolio régulièrement
- Actualisation des projets
- Optimisation continue SEO

### Monitoring
- Google Analytics (optionnel)
- Google Search Console
- Test de vitesse régulier

## 📄 Licence

© 2025 Graphykha. Tous droits réservés.

Code source sous licence MIT pour les parties techniques.
Design et contenus protégés par le droit d'auteur.

---

**Développé avec ❤️ pour Graphykha**

*Site créé en respectant les meilleures pratiques web modernes et l'identité visuelle unique de la marque.* 
## Structure du site (multipage, généré)

Les pages HTML publiées sont **générées** : ne pas les modifier à la main, modifier leur source puis lancer `npm run build`.

| Page | Source du contenu |
| --- | --- |
| `/` (accueil) | `src/pages/accueil.html` |
| `/services/` | `src/pages/services.html` |
| `/portfolio/` | `src/pages/portfolio.html` |
| `/a-propos/` | `src/pages/a-propos.html` |
| `/contact/` | `src/pages/contact.html` |
| `/projets/<slug>/` | `content/projects.mjs` |
| `/mentions-legales.html` | `src/pages/mentions-legales.html` |
| `/politique-confidentialite.html` | `src/pages/politique-confidentialite.html` |
| `/thank-you.html` (après envoi du formulaire) | `src/pages/merci.html` |
| `/404.html` (page introuvable) | `src/pages/404.html` |

En-tête, menu, bandeau « Parlons de votre projet » et balises SEO : `scripts/layout.mjs`. Pied de page : `src/partials/footer.html`. Liens vers le portfolio filtré : `/portfolio/?filtre=identite` (ou `logo`, `print`, `signaletique`). Après une modification de `style.css` ou des scripts, incrémenter `ASSET_VERSION` dans `scripts/layout.mjs` (vide le cache des visiteurs).

## Ajouter un projet au portfolio

Ajouter une entrée au format « étude de cas » (`card` + `sections`, modèle : R'Toiture ou 2i Gestion) dans `content/projects.mjs`, copier les images dans `portfolio/projets/<slug>/`, puis lancer `npm run build` : la page `/projets/<slug>/` et sa carte « Découvrir le projet » (accueil + portfolio) sont générées automatiquement (pensez à l'ajouter au `sitemap.xml`).

Les images (JPG/PNG) sont converties automatiquement en WebP par le build si `cwebp` est installé (`brew install webp`). Les fichiers internes (README, scripts, src, content, api…) sont exclus du site public via `_config.yml`.
