/**
 * Données des projets du portfolio.
 *
 * Ajouter un projet = ajouter une entrée ici puis lancer `npm run build:projets`.
 * Chaque entrée génère la page /projets/<slug>/ avec ses meta et son JSON-LD.
 *
 * @typedef {Object} Project
 * @property {string} slug            URL du projet : /projets/<slug>/
 * @property {string} title           Titre affiché
 * @property {string} client          Nom du client
 * @property {string[]} categories    Catégories (Identité visuelle, Logo, Print, Signalétique)
 * @property {string} year            Année du projet
 * @property {{src: string, alt: string}} cover           Image principale
 * @property {{src: string, alt: string, caption?: string}[]} gallery  Galerie
 * @property {string} lead            Accroche en grand corps
 * @property {string[]} blocks        Paragraphes du récit
 * @property {string} metaTitle       Balise title unique
 * @property {string} metaDescription Meta description unique
 *
 * FORMAT "ÉTUDE DE CAS" (modèle envoyé par Graphykha, à privilégier) :
 * @property {string} [kind]          Type de mission (ex. Identité visuelle complète)
 * @property {string} [filter]        Filtre du portfolio : identite | logo | print | signaletique
 * @property {{image: {src,alt,width,height}, subtitle: string, excerpt: string}} [card]
 *           Carte cliquable du portfolio (bouton « Découvrir le projet »)
 * @property {{title: string, paragraphs?: string[], bullets?: string[],
 *             images?: {src,alt,caption?,width,height}[]}[]} [sections]
 *           Plan fixe : Le client, Sa demande, Mes choix créatifs, Ce que j'ai livré,
 *           (partie bonus), Le résultat. Les images suivent leur section, dans l'ordre.
 *           Puces « Intitulé : texte » : l'intitulé est mis en gras automatiquement.
 *           Si `sections` est présent, il remplace lead/blocks/gallery sur la page.
 */

/** @type {Project[]} */
export const projects = [
    {
        slug: 'r-toiture',
        title: "R'Toiture",
        kind: 'Identité visuelle complète',
        client: "R'Toiture",
        categories: ['Identité visuelle'],
        filter: 'identite',
        year: '2025',
        card: {
            image: { src: '/portfolio/projets/r-toiture/01-rtoiture-cartes-de-visite.jpg', alt: "Cartes de visite recto verso R'Toiture", width: 1800, height: 1200 },
            subtitle: 'Couverture & zinguerie traditionnelle',
            excerpt: 'Une identité forte et élégante pour un artisan passionné par le patrimoine.'
        },
        cover: { src: '/portfolio/projets/r-toiture/01-rtoiture-cartes-de-visite.jpg', alt: "Cartes de visite recto verso R'Toiture" },
        sections: [
            {
                title: 'Le client',
                paragraphs: ["R'Toiture est une entreprise artisanale de couverture et de zinguerie traditionnelle, spécialisée dans la rénovation de bâtiments anciens, parfois classés. Son fondateur, Robin Cordonnier, a choisi de quitter l'usine pour se former chez les Compagnons du Devoir et vivre d'un métier manuel qui a du sens. Il travaille des matériaux nobles comme le zinc, le plomb et le cuivre."],
                images: [{ src: '/portfolio/projets/r-toiture/01-rtoiture-cartes-de-visite.jpg', alt: "Cartes de visite recto verso R'Toiture", caption: 'Cartes de visite recto verso', width: 1800, height: 1200 }]
            },
            {
                title: 'Sa demande',
                paragraphs: ["Créer une identité visuelle qui traduise ses valeurs : l'authenticité, le savoir-faire, la fiabilité et le respect du patrimoine. Une image à la fois professionnelle, moderne et immédiatement reconnaissable, sur son camion comme sur ses devis."]
            },
            {
                title: 'Mes choix créatifs',
                bullets: [
                    "Le logo : un emblème en forme de blason, robuste et élégant, qui évoque l'héritage du métier. La lettre R, initiale du fondateur, y est mise en avant comme une marque gravée dans la matière.",
                    "Le logo secondaire : le toit prend un dégradé cuivré, en clin d'œil aux matériaux nobles qu'il travaille chaque jour.",
                    "Les couleurs : un violet « tradition », original et sobre, qui le démarque de ses concurrents tout en restant sérieux ; un cuivre profond, chaleureux et artisanal ; du noir et du blanc pour la lisibilité.",
                    "Les typographies : Averia Serif pour les titres, avec son côté légèrement dessiné à la main qui rappelle l'artisanat ; Montserrat pour les sous-titres ; Lato pour les textes, pour un confort de lecture sur tous les supports."
                ],
                images: [
                    { src: '/portfolio/projets/r-toiture/02-rtoiture-logo-principal.jpg', alt: "Logo principal R'Toiture : un blason avec la lettre R", caption: 'Le logo principal : le blason avec la lettre R', width: 1600, height: 1200 },
                    { src: '/portfolio/projets/r-toiture/03-rtoiture-logo-secondaire.jpg', alt: "Logo secondaire R'Toiture : le toit en dégradé cuivré", caption: 'Le logo secondaire : le toit cuivré', width: 1600, height: 1200 }
                ]
            },
            {
                title: "Ce que j'ai livré",
                paragraphs: ['Logo principal, logo secondaire, déclinaisons du logo pour les réseaux sociaux, charte graphique complète de 16 pages, cartes de visite recto verso avec QR code et marquage pour le camion.'],
                images: [{ src: '/portfolio/projets/r-toiture/04-rtoiture-declinaisons-reseaux-sociaux.jpg', alt: "Déclinaisons du logo R'Toiture pour les réseaux sociaux", caption: 'Les déclinaisons du logo pour les réseaux sociaux', width: 1800, height: 960 }]
            },
            {
                title: 'Sur la route',
                paragraphs: ['Le marquage du camion reprend tous les codes de l\'identité : le blason, le violet et le cuivre, les services et le numéro bien lisibles. Partout où il passe, le véhicule devient une vraie carte de visite grand format.'],
                images: [{ src: '/portfolio/projets/r-toiture/05-rtoiture-marquage-vehicule.jpg', alt: "Quatre photos du camion marqué aux couleurs de R'Toiture", caption: "Le camion marqué aux couleurs de R'Toiture", width: 1800, height: 633 }]
            },
            {
                title: 'Le résultat',
                paragraphs: ["Une identité cohérente, à la fois impactante et intemporelle, qui accompagne l'entreprise sur tous ses supports et reflète la personnalité de son fondateur : un artisan exigeant, attaché à la tradition et au travail bien fait."]
            }
        ],
        metaTitle: "R'Toiture, identité visuelle d'un couvreur zingueur | Graphykha",
        metaDescription: "Identité visuelle complète de R'Toiture, couvreur zingueur : blason, logo cuivré, charte graphique, cartes de visite et marquage du camion. Projet réalisé par Graphykha, graphiste freelance."
    },
    {
        slug: '2i-gestion',
        title: '2i Gestion',
        kind: "Refonte d'identité visuelle",
        client: '2i Gestion',
        categories: ['Identité visuelle'],
        filter: 'identite',
        year: '2025',
        card: {
            image: { src: '/portfolio/projets/2i-gestion/01-2igestion-cartes-de-visite.jpg', alt: 'Cartes de visite recto verso 2i Gestion, noir et jaune', width: 1800, height: 1200 },
            subtitle: "Domiciliation, création d'entreprise, finance et paie",
            excerpt: 'Une refonte pleine de peps pour un métier sérieux.'
        },
        cover: { src: '/portfolio/projets/2i-gestion/01-2igestion-cartes-de-visite.jpg', alt: 'Cartes de visite recto verso 2i Gestion' },
        sections: [
            {
                title: 'Le client',
                paragraphs: ["2i Gestion est une entreprise nîmoise qui accompagne les entrepreneurs dans leur quotidien administratif : domiciliation, création d'entreprise, finance et paie. Un métier de confiance, où l'on confie ses papiers, ses chiffres et ses projets."],
                images: [{ src: '/portfolio/projets/2i-gestion/01-2igestion-cartes-de-visite.jpg', alt: 'Cartes de visite recto verso 2i Gestion, noir et jaune', caption: 'Les cartes de visite recto verso', width: 1800, height: 1200 }]
            },
            {
                title: 'Sa demande',
                paragraphs: ["La gérante avait déjà un logo, mais il ne lui ressemblait plus. Elle souhaitait une refonte avec plus de peps, qui transmette clairement ses messages : le sérieux, la rigueur et la proximité, sans tomber dans l'image froide qu'on associe souvent à la gestion."],
                images: [{ src: '/portfolio/projets/2i-gestion/02-2igestion-logo-avant-apres.jpg', alt: 'Logo 2i Gestion avant et après la refonte', caption: 'Le logo avant / après la refonte', width: 1800, height: 1100 }]
            },
            {
                title: 'Mes choix créatifs',
                bullets: [
                    "Le contraste noir et jaune : le noir apporte le sérieux et l'élégance, le jaune vif apporte l'énergie et rend la marque immédiatement repérable. J'ai gardé ces deux couleurs de l'ancien logo, mais en les utilisant de façon plus nette et plus affirmée.",
                    "La plume : symbole de l'écrit, de la signature et des documents officiels, elle est intégrée au cœur du mot GESTION. Le « i » devient la plume qui trace la lettre, comme un geste de signature.",
                    "Le « 2i » : mis en avant au-dessus du nom, dans une typographie à empattements, pour donner à la marque une vraie signature visuelle, facile à reconnaître même en petit.",
                    "La typographie : l'ancienne écriture manuscrite a laissé place à une typographie élégante et structurée, plus professionnelle, qui inspire confiance.",
                    "Les services sont écrits sous le logo, pour que l'on comprenne en un coup d'œil ce que fait l'entreprise."
                ],
                images: [{ src: '/portfolio/projets/2i-gestion/03-2igestion-declinaisons-logo.jpg', alt: 'Déclinaisons du logo 2i Gestion : rond, carré, fond clair, bandeau', caption: 'Les déclinaisons du logo (rond, carré, fond clair, bandeau)', width: 1800, height: 1300 }]
            },
            {
                title: "Ce que j'ai livré",
                paragraphs: ["Le logo et ses déclinaisons (version ronde, version carrée, version sur fond clair, bandeau), les visuels pour les réseaux sociaux, des cartes de visite recto verso avec QR code, une affiche pour la porte du bureau et une affichette « Je suis en rendez-vous extérieur », pour que les clients sachent toujours comment la joindre."],
                images: [{ src: '/portfolio/projets/2i-gestion/04-2igestion-affiches.jpg', alt: "Affiche de porte et affichette « en rendez-vous » 2i Gestion", caption: "L'affiche de porte et l'affichette « en rendez-vous »", width: 1800, height: 1000 }]
            },
            {
                title: 'Mise en situation',
                paragraphs: ["Pour aider la cliente à se projeter, j'ai aussi présenté le logo sur un véhicule. Il s'agit d'une maquette (mockup), pas d'un marquage réalisé."],
                images: [{ src: '/portfolio/projets/2i-gestion/05-2igestion-vehicule-maquette.jpg', alt: 'Maquette (mockup) du logo 2i Gestion sur un véhicule, mise en situation non réalisée', caption: 'Mockup – mise en situation du logo sur un véhicule', width: 1800, height: 900 }]
            },
            {
                title: 'Le résultat',
                paragraphs: ["Une identité plus dynamique et plus lisible, qui garde le sérieux attendu dans ce métier tout en apportant de la chaleur. Du logo à l'affiche de porte, chaque support parle le même langage."]
            }
        ],
        metaTitle: '2i Gestion, refonte de l\'identité visuelle | Graphykha',
        metaDescription: "Refonte de l'identité visuelle de 2i Gestion à Nîmes : contraste noir et jaune, plume signature, cartes de visite, affiches et déclinaisons du logo. Projet réalisé par Graphykha, graphiste freelance."
    },
    {
        slug: 'elite-sport-club',
        title: 'Élite Sport Club, une marque qui vit partout',
        client: 'Élite Sport Club',
        categories: ['Identité visuelle', 'Signalétique'],
        year: '2024',
        cover: { src: '/portfolio/elite-sport-vitrine.jpeg', alt: "Façade du club Élite Sport Club avec son enseigne lumineuse" },
        gallery: [
            { src: '/portfolio/elite-sport-vitrine.jpeg', alt: 'Enseigne Élite Sport Club sur la façade', caption: 'Sur la façade, en lettres découpées' },
            { src: '/portfolio/elite-sport-casquette.jpeg', alt: 'Casquette brodée Élite Sport Club', caption: "Brodé sur les casquettes de l'équipe" },
            { src: '/portfolio/elite-sport-gourde.jpeg', alt: 'Gourde Élite Sport Club', caption: 'Sur les gourdes des adhérents' },
            { src: '/portfolio/elite-sport-tasse.jpeg', alt: 'Tasse Élite Sport Club', caption: "Sur la tasse du café d'après séance" },
            { src: '/portfolio/elite-sport-porte-cle.jpeg', alt: 'Porte-clés Élite Sport Club', caption: "Jusqu'au porte-clés du vestiaire" }
        ],
        lead: "Un club de sport qui ouvre ses portes a besoin de bien plus qu'un logo. L'identité devait tenir sur une façade de plusieurs mètres comme sur un porte-clés.",
        blocks: [
            "Le point sur le i devient un ballon, le S s'étire comme un sprint. La palette bleu nuit et bordeaux donne au club une allure premium qui tranche avec les codes habituels du fitness.",
            "On a ensuite décliné la marque sur tout ce que les adhérents touchent au quotidien : casquette, gourde, tasse, vestiaire. C'est là qu'une identité prend corps."
        ],
        metaTitle: 'Élite Sport Club, identité visuelle complète | Graphykha',
        metaDescription: "Identité visuelle du club Élite Sport Club : logo, enseigne de façade et déclinaisons sur les objets du quotidien. Projet réalisé par Graphykha, graphiste freelance."
    },
    {
        slug: 'noisette-brunch-cafe',
        title: 'Noisette, un monogramme gourmand',
        client: 'Noisette, brunch et café',
        categories: ['Logo'],
        year: '2025',
        cover: { src: '/portfolio/Brunch-noisette-logo.jpeg', alt: 'Logo du café Brunch et café Noisette, monogramme N entouré de noisettes' },
        gallery: [
            { src: '/portfolio/Brunch-noisette-logo.jpeg', alt: 'Logo Noisette, monogramme N et noisettes dessinées', caption: 'Le monogramme et ses noisettes au trait' }
        ],
        lead: "Pour ce café brunch, tout devait donner faim : le nom, les couleurs, et jusqu'aux noisettes dessinées au trait qui entourent le monogramme.",
        blocks: [
            "La palette chocolat au lait et crème installe une ambiance chaleureuse. Le N serif, encadré de quatre noisettes dessinées à la main, fonctionne aussi bien sur la devanture que sur un gobelet ou un menu.",
            "Un logo de restauration doit se lire en une seconde et donner envie d'entrer. Celui-ci fait les deux."
        ],
        metaTitle: 'Noisette, logo de café brunch | Graphykha',
        metaDescription: "Création du logo Noisette, brunch et café : un monogramme gourmand entouré de noisettes dessinées au trait, dans une palette chocolat au lait. Par Graphykha, graphiste freelance."
    },
    {
        slug: 'classy-caftan',
        title: 'Classy Caftan, le papier comme matière',
        client: 'Classy Caftan',
        categories: ['Print'],
        year: '2025',
        cover: { src: '/portfolio/Classy-caftan-carte-viste.jpeg', alt: 'Cartes de visite Classy Caftan beige et or sur fond de pierre' },
        gallery: [
            { src: '/portfolio/Classy-caftan-carte-viste.jpeg', alt: 'Cartes de visite Classy Caftan avec dorures', caption: 'Papier taupe, dorures et lettrage couture' }
        ],
        lead: "Pour cette maison de location de caftans, tout devait évoquer le tissu : un papier taupe légèrement grainé, un caftan dessiné au fil d'or, un lettrage inspiré des maisons de couture.",
        blocks: [
            "Le print, c'est le seul support que vos clients gardent en main. Le grammage, la texture et la dorure font autant le message que le texte imprimé dessus.",
            "Le caftan dessiné au trait d'or file la métaphore du vêtement d'exception, et le QR code discret mène à la collection en ligne."
        ],
        metaTitle: 'Classy Caftan, cartes de visite dorées | Graphykha',
        metaDescription: "Cartes de visite Classy Caftan : papier taupe grainé, dorures fines et caftan dessiné au fil d'or pour une maison de location. Projet réalisé par Graphykha, graphiste freelance."
    },
    {
        slug: 'nezha-lissage',
        title: 'Nezha Lissage, soyeux comme le résultat',
        client: 'Nezha Lissage',
        categories: ['Print'],
        year: '2025',
        cover: { src: '/portfolio/Nezha-lissage-flyer.jpeg', alt: 'Flyer Nezha Lissage avec monogramme doré et fond de chevelure soyeuse' },
        gallery: [
            { src: '/portfolio/Nezha-lissage-flyer.jpeg', alt: 'Flyer Nezha Lissage', caption: 'Le flyer et sa photo pleine page' },
            { src: '/portfolio/Nezsha-lissage-carte-visite.jpeg', alt: 'Carte de visite Nezha Lissage', caption: 'La carte de visite assortie' }
        ],
        lead: "Un salon de lissage vend une promesse : des cheveux soyeux. Le flyer devait la faire sentir avant même de lire la première ligne.",
        blocks: [
            "La photo de chevelure en pleine page fait office de matière. Par-dessus, un monogramme doré dans un cadre arrondi, des cercles fins et une typographie classique installent le côté salon premium.",
            "La carte de visite reprend les mêmes codes pour une image parfaitement cohérente, du comptoir au sac à main."
        ],
        metaTitle: 'Nezha Lissage, flyer et carte de visite | Graphykha',
        metaDescription: "Flyer et carte de visite du salon Nezha Lissage : monogramme doré, photo soyeuse pleine page et prestations lisibles en un regard. Par Graphykha, graphiste freelance."
    },
    {
        slug: 'zineb-beauty',
        title: 'Zineb Beauty, un rose poudré au trait',
        client: 'Zineb Beauty Institut',
        categories: ['Print'],
        year: '2025',
        cover: { src: '/portfolio/Zineb-beauty-carte-visite.jpeg', alt: 'Cartes de visite Zineb Beauty Institut rose poudré dans un présentoir en bois' },
        gallery: [
            { src: '/portfolio/Zineb-beauty-carte-visite.jpeg', alt: 'Cartes de visite Zineb Beauty Institut', caption: 'Les cartes dans leur présentoir' },
            { src: '/portfolio/Zineb-beauty-flyer.jpeg', alt: 'Flyer Zineb Beauty Institut', caption: 'Le flyer assorti' }
        ],
        lead: "Un institut de beauté, un rose poudré, un portrait dessiné au trait : l'identité de Zineb Beauty tient dans cette douceur maîtrisée.",
        blocks: [
            "Le portrait au trait donne un visage à la marque sans figer une photo. Les réseaux sociaux et le QR code de réservation sont intégrés à la carte, parce qu'un institut vit par ses rendez-vous.",
            "Le flyer décline la même palette pour les offres du moment, toujours dans la retenue."
        ],
        metaTitle: 'Zineb Beauty Institut, cartes et flyer | Graphykha',
        metaDescription: "Cartes de visite et flyer de Zineb Beauty Institut : rose poudré, portrait dessiné au trait et QR code de réservation. Projet réalisé par Graphykha, graphiste freelance."
    },
    {
        slug: 'nupcibelle',
        title: "Nupcibelle, une enseigne prête pour l'ouverture",
        client: 'Nupcibelle',
        categories: ['Signalétique', 'Identité visuelle'],
        year: '2025',
        cover: { src: '/portfolio/IMG_9353.jpg', alt: 'Enseigne intérieure Nupcibelle posée sur un mur de tasseaux de bois' },
        gallery: [
            { src: '/portfolio/IMG_9353.jpg', alt: 'Enseigne Nupcibelle sur tasseaux de bois', caption: "L'enseigne posée, juste avant l'ouverture" }
        ],
        lead: "Le monogramme NB posé sur un mur de tasseaux de bois, photographié juste avant l'ouverture de la boutique : c'est le moment où une identité devient un lieu.",
        blocks: [
            "Le dégradé bleu du monogramme joue avec la lumière du bois clair. L'enseigne intérieure accueille les clientes dès l'entrée et sert de décor naturel aux photos de la boutique.",
            "La signalétique est souvent le premier contact physique avec une marque : elle doit être aussi soignée que le produit."
        ],
        metaTitle: 'Nupcibelle, enseigne et identité | Graphykha',
        metaDescription: "Enseigne intérieure et monogramme Nupcibelle : une identité qui devient un lieu, posée sur tasseaux de bois avant l'ouverture. Par Graphykha, graphiste freelance."
    },
    {
        slug: 'ag-2m-metal',
        title: 'A.G. 2M Métal, le soudeur en médaillon',
        client: 'A.G. 2M Métal',
        categories: ['Logo'],
        year: '2025',
        cover: { src: '/portfolio/AG-2M-METAL-LOGO.jpeg', alt: 'Logo circulaire A.G. 2M Métal avec un soudeur doré' },
        gallery: [
            { src: '/portfolio/AG-2M-METAL-LOGO.jpeg', alt: 'Logo A.G. 2M Métal', caption: 'Le médaillon et sa gerbe d\'étincelles' }
        ],
        lead: "Pour cette entreprise de métallerie, le logo devait montrer le geste : un soudeur au travail, sa gerbe d'étincelles dorées figée en plein vol.",
        blocks: [
            "Le format médaillon fonctionne partout où un artisan en a besoin : broderie sur les vestes, flanc de camion, tampon sur un devis.",
            "Les étincelles dorées sur fond sombre donnent au métier sa part de spectacle, parce que souder, c'est aussi ça."
        ],
        metaTitle: 'A.G. 2M Métal, logo de métallerie | Graphykha',
        metaDescription: "Logo A.G. 2M Métal : un soudeur en médaillon et sa gerbe d'étincelles dorées, pensé pour la broderie comme pour le camion. Par Graphykha, graphiste freelance."
    }
];
