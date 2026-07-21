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
 */

/** @type {Project[]} */
export const projects = [
    {
        slug: 'r-toiture',
        title: "R'Toiture, du cercle au blason",
        client: "R'Toiture",
        categories: ['Logo', 'Print'],
        year: '2025',
        cover: { src: '/portfolio/CARTE VISTE R TOITURE AYMEN.jpg', alt: "Cartes de visite R'Toiture posées sur une pierre, recto photo et verso violet" },
        gallery: [
            { src: '/portfolio/IMG_9762.jpg', alt: "Première piste du logo R'Toiture, un cercle cuivré", caption: 'La piste initiale, un cercle cuivré' },
            { src: '/portfolio/IMG_9989.jpg', alt: "Version finale du logo R'Toiture, un blason", caption: 'Le blason retenu' },
            { src: '/portfolio/CARTE VISTE R TOITURE AYMEN.jpg', alt: "Cartes de visite R'Toiture recto verso", caption: 'La carte recto verso' }
        ],
        lead: "Robin est couvreur zingueur. Il voulait un logo qui inspire confiance au premier regard, parce que dans son métier on grimpe sur le toit des gens.",
        blocks: [
            "La première piste posait le toit dans un cercle cuivré, simple et net. En discutant, on a compris qu'il fallait aller plus loin : le blason s'est imposé, parce qu'il raconte la protection. Le liseré cuivre est resté, en clin d'œil au zinc travaillé à la main.",
            "L'identité s'est ensuite déclinée en carte de visite : un recto clair avec les prestations, un verso violet profond qui reste en tête, et un QR code qui mène directement au site."
        ],
        metaTitle: "R'Toiture, logo et carte de visite | Graphykha",
        metaDescription: "Création du blason R'Toiture et de sa carte de visite : un logo qui inspire confiance pour un couvreur zingueur, décliné en print. Projet réalisé par Graphykha, graphiste freelance."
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
        slug: '2i-gestion',
        title: '2i Gestion, une plume et un jaune signature',
        client: '2i Gestion',
        categories: ['Identité visuelle', 'Print'],
        year: '2025',
        cover: { src: '/portfolio/2i-gestion-identite-visuelle.jpeg', alt: 'Logo 2i Gestion, lettrage blanc et jaune avec une plume dorée' },
        gallery: [
            { src: '/portfolio/2i-gestion-identite-visuelle.jpeg', alt: 'Logo 2i Gestion sur fond noir', caption: 'Le logo et sa plume' },
            { src: '/portfolio/2i-gestion-carte-visite.jpeg', alt: 'Carte de visite 2i Gestion noire et jaune', caption: 'La carte de visite assortie' }
        ],
        lead: "Un cabinet de gestion voulait une image sérieuse sans être austère. La réponse tient en deux choix : un jaune franc et une plume.",
        blocks: [
            "La plume évoque l'écriture comptable et la précision du geste. Elle traverse le lettrage et donne du mouvement à un univers réputé statique. Le fond noir pose le sérieux, le jaune apporte la lumière.",
            "La carte de visite reprend ce contraste : sobre au premier regard, immédiatement reconnaissable dans une pile de cartes."
        ],
        metaTitle: '2i Gestion, identité visuelle et carte | Graphykha',
        metaDescription: "Identité visuelle du cabinet 2i Gestion : un jaune signature, une plume dorée et une carte de visite au contraste soigné. Projet réalisé par Graphykha, graphiste freelance."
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
