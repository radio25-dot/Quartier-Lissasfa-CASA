import { MEDIA } from './media';
import type { BlogArticle, HeritagePlace, TimelineChapter } from '../types/heritage';

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    index: '01',
    period: '1920 – 1955',
    title: 'Terres de la Chaouia & Sources d’Oulad Haddou',
    subtitle: 'Aux origines rurales de la porte sud casablancaise',
    narrative:
      'Avant de devenir un pôle urbain majeur de l’arrondissement Hay Hassani, Lissasfa s’étendait sur de vastes plaines agricoles de la Chaouia. Les puits traditionnels, les vergers d’oliviers et les haltes caravanières jalonnaient l’ancien sentier menant d’Anfa vers Azemmour et El Jadida.',
    keyFact: 'Plaine maraîchère alimentant les premiers marchés du sud de Casablanca.',
    locationRef: 'Secteur Oulad Haddou · Lissasfa Sud',
  },
  {
    index: '02',
    period: '1956 – 1979',
    title: 'L’Axe Stratégique de la Route d’El Jadida',
    subtitle: 'Naissance d’un carrefour d’échanges et d’hospitalité',
    narrative:
      'Au lendemain de l’Indépendance, la modernisation de la Route Nationale 1 transforme le territoire. Des familles venues de tout le Royaume s’installent autour des premiers noyaux bâtis, donnant naissance à une solidarité de quartier rythmée par les cafés populaires et les ateliers de métiers.',
    keyFact: 'Ouverture des premières lignes de transport reliant Lissasfa au centre-ville.',
    locationRef: 'Boulevard de la Route d’El Jadida (RN1)',
  },
  {
    index: '03',
    period: '1980 – 2004',
    title: 'Essor Architectural & Vie Associative',
    subtitle: 'Édification des mosquées, écoles et souks structurants',
    narrative:
      'Durant deux décennies, Lissasfa se dote d’infrastructures collectives emblématiques. Les lotissements Lissasfa I, II et III s’organisent autour de places ombragées, de grandes mosquées au zellige soigné et d’un souk hebdomadaire devenu un pilier économique et culturel du sud casablancais.',
    keyFact: 'Structuration des grands ensembles résidentiels et création du souk artisanal.',
    locationRef: 'Lissasfa Centre · Al-Fath',
  },
  {
    index: '04',
    period: '2005 – 2018',
    title: 'Pôle Universitaire & Dynamisme Technologique',
    subtitle: 'Le savoir et la jeunesse au cœur du tissu urbain',
    narrative:
      'L’implantation de campus universitaires, d’instituts supérieurs et la proximité immédiate du pôle d’affaires de Sidi Maârouf insufflent une énergie nouvelle. Lissasfa devient un trait d’union rare entre mémoire familiale populaire et modernité étudiante.',
    keyFact: 'Accueil quotidien de milliers d’étudiants, chercheurs et jeunes créateurs.',
    locationRef: 'Corridor Universitaire · Nord Lissasfa',
  },
  {
    index: '05',
    period: '2019 – 2026',
    title: 'Métropole Connectée & Mémoire Vivante',
    subtitle: 'Mobilité douce, espaces verts et rayonnement culturel',
    narrative:
      'Aujourd’hui relié par les grands axes structurants et les nouvelles lignes de transport urbain, Lissasfa réinvente son rapport à la ville blanche. Bibliothèques de proximité, initiatives citoyennes et chroniques numériques veillent à transmettre l’âme singulière du quartier aux générations futures.',
    keyFact: 'Intégration urbaine exemplaire entre patrimoine humain et ville durable.',
    locationRef: 'Grand Lissasfa · Hay Hassani',
  },
];

export const HERITAGE_PLACES: HeritagePlace[] = [
  {
    id: 'carrefour-el-jadida',
    accessionCode: 'LIS-01',
    name: 'Carrefour Historique Route d’El Jadida',
    category: 'Urbanisme',
    era: 'Années 1960 – Présent',
    coordinates: { lat: 33.5324, lng: -7.6542 },
    mapPos: { x: 64, y: 27 },
    summary:
      'Artère fondatrice qui relie le cœur historique de Casablanca aux côtes atlantiques d’Azemmour et d’El Jadida.',
    historicalStory:
      'Ancienne voie caravanière puis route nationale emblématique, cet axe a façonné l’identité marchande et accueillante de Lissasfa. C’est ici que les premiers commerces de proximité et cafés littéraires ont vu le jour.',
    culturalSignificance:
      'Symbole de la porte méridionale de Casablanca, ce carrefour incarne la rencontre entre la vitalité métropolitaine et les racines de la Chaouia.',
    visitorTip: 'À parcourir en fin d’après-midi lorsque la lumière atlantique dore les façades blanches.',
    image: MEDIA.routeElJadida,
    imageCaption: 'Fig. 1 — Perspective contemporaine sur le corridor urbain de la Route d’El Jadida.',
  },
  {
    id: 'mosquee-al-fath',
    accessionCode: 'LIS-02',
    name: 'Grande Mosquée Al-Fath & Cour aux Zelliges',
    category: 'Patrimoine',
    era: 'Édifice patrimonial · 1994',
    coordinates: { lat: 33.5288, lng: -7.6591 },
    mapPos: { x: 46, y: 48 },
    summary:
      'Haut lieu spirituel et architectural réputé pour sa cour intérieure lumineuse, ses arcs outrepassés et sa fontaine octogonale.',
    historicalStory:
      'Bâtie grâce à la mobilisation des habitants et aux maîtres-artisans (mâallems) venus de Fès et de Casablanca, la mosquée constitue le repère visuel et moral du centre de Lissasfa.',
    culturalSignificance:
      'Ses boiseries en cèdre sculpté et ses panneaux de zellige cobalt perpétuent l’excellence des arts décoratifs marocains au cœur d’un quartier contemporain.',
    visitorTip: 'Observer la géométrie de la façade et les proportions du minaret depuis l’esplanade.',
    image: MEDIA.mosqueePatrimoine,
    imageCaption: 'Fig. 2 — Jeu d’ombres et fontaine en zellige dans la cour traditionnelle.',
  },
  {
    id: 'souk-artisans',
    accessionCode: 'LIS-03',
    name: 'Souk & Allée des Artisans de Lissasfa',
    category: 'Vie Locale',
    era: 'Tradition vivante',
    coordinates: { lat: 33.5261, lng: -7.6625 },
    mapPos: { x: 28, y: 58 },
    summary:
      'Cœur battant des échanges populaires où poteries rurales, vanneries, épices et textiles racontent les terroirs du Maroc.',
    historicalStory:
      'Héritier des marchés ruraux de la Chaouia, le souk de Lissasfa a su préserver le contact direct entre artisans, producteurs et habitants malgré l’urbanisation rapide.',
    culturalSignificance:
      'Véritable conservatoire des savoir-faire oraux, des saveurs culinaires casablancaises et du dialogue intergénérationnel.',
    visitorTip: 'Privilégier la matinée pour découvrir les étals de céramique et d’épices fraîchement moulues.',
    image: MEDIA.soukArtisanat,
    imageCaption: 'Fig. 3 — Étals de vannerie, poterie en terre cuite et épices sous les toiles ombragées.',
  },
  {
    id: 'bassins-oulad-haddou',
    accessionCode: 'LIS-04',
    name: 'Anciens Vergers & Mémoire d’Oulad Haddou',
    category: 'Patrimoine',
    era: 'Début XXe siècle',
    coordinates: { lat: 33.5229, lng: -7.6568 },
    mapPos: { x: 54, y: 76 },
    summary:
      'Secteur méridional témoignant du passé agricole, des anciens puits d’irrigation et de la culture maraîchère casablancaise.',
    historicalStory:
      'Jusqu’aux années 1970, les terres d’Oulad Haddou et du sud de Lissasfa abritaient des fermes familiales et des vergers irrigués par des bassins en pierre calcaire.',
    culturalSignificance:
      'Rappelle l’équilibre originel entre la terre nourricière et l’essor démographique de la métropole.',
    visitorTip: 'Un itinéraire idéal pour comprendre la transition géographique entre Casablanca et Bouskoura.',
  },
  {
    id: 'mediatheque-lissasfa',
    accessionCode: 'LIS-05',
    name: 'Médiathèque & Espace Culturel de Proximité',
    category: 'Culture',
    era: 'Ère contemporaine · 2016',
    coordinates: { lat: 33.5305, lng: -7.6612 },
    mapPos: { x: 35, y: 39 },
    summary:
      'Lieu de lecture, de conférences citoyennes, d’ateliers d’écriture et de valorisation des talents littéraires du quartier.',
    historicalStory:
      'Pensé pour offrir aux jeunes de Lissasfa un espace calme et ouvert sur les humanités, le lieu accueille régulièrement rencontres radiophoniques et clubs de lecture.',
    culturalSignificance:
      'Moteur essentiel de la démocratisation culturelle dans le sud-ouest casablancais.',
    visitorTip: 'Consulter le programme des rencontres mensuelles consacrées à l’histoire locale.',
  },
  {
    id: 'pole-universitaire',
    accessionCode: 'LIS-06',
    name: 'Corridor Universitaire & Campus Sud',
    category: 'Culture',
    era: '2008 – Présent',
    coordinates: { lat: 33.5352, lng: -7.6515 },
    mapPos: { x: 76, y: 18 },
    summary:
      'Concentré d’écoles supérieures, de facultés et de résidences étudiantes qui animent la vie intellectuelle et associative.',
    historicalStory:
      'L’arrivée des établissements d’enseignement supérieur le long de la Route d’El Jadida a transformé le rythme du quartier, faisant émerger librairies, cafés d’étude et initiatives numériques.',
    culturalSignificance:
      'Incarne le visage tourné vers l’avenir d’un quartier où la transmission du savoir est une priorité.',
    visitorTip: 'Lieu privilégié pour capter l’énergie créative des jeunes auteurs et podcasteurs locaux.',
  },
  {
    id: 'promenade-palmiers',
    accessionCode: 'LIS-07',
    name: 'Promenade des Palmiers & Corridor Mobilité',
    category: 'Urbanisme',
    era: '2021 – 2026',
    coordinates: { lat: 33.5341, lng: -7.6558 },
    mapPos: { x: 58, y: 22 },
    summary:
      'Aménagement paysager moderne associant mobilité douce, alignements de palmiers et façades blanches réhabilitées.',
    historicalStory:
      'Conçue dans le cadre de la modernisation des déplacements du Grand Casablanca, cette promenade réconcilie fluidité urbaine et qualité de vie piétonne.',
    culturalSignificance:
      'Nouveau lieu de déambulation familiale en soirée, prolongeant l’esthétique blanche historique de Casablanca.',
    visitorTip: 'Point de départ recommandé pour une balade photographique à l’heure dorée.',
    image: MEDIA.heroLissasfa,
    imageCaption: 'Fig. 4 — Perspective urbaine et lumière du soir le long de l’avenue bordée de palmiers.',
  },
  {
    id: 'esplanade-familles',
    accessionCode: 'LIS-08',
    name: 'Jardin Public & Esplanade des Familles',
    category: 'Vie Locale',
    era: 'Espace communautaire',
    coordinates: { lat: 33.5274, lng: -7.6579 },
    mapPos: { x: 49, y: 61 },
    summary:
      'Poumon vert de proximité où se croisent aînés, enfants et artistes amateurs à l’ombre des ficus et des oliviers.',
    historicalStory:
      'Préservé comme une respiration indispensable au milieu des îlots urbains, ce jardin perpétue la tradition casablancaise des places de rencontre intergénérationnelles.',
    culturalSignificance:
      'Théâtre discret des récits de quartier, des tournois d’échecs improvisés et des fêtes de voisinage.',
    visitorTip: 'Idéal pour s’asseoir et écouter le pouls quotidien de Lissasfa.',
  },
];

export const INITIAL_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    slug: 'epopee-urbaine-lissasfa-chaouia-boulevards-blancs',
    accessionCode: 'CHR-01',
    category: 'Histoire',
    title: 'Des terres de la Chaouia aux boulevards blancs : l’épopée urbaine de Lissasfa',
    subtitle:
      'Comment une ancienne porte agricole du sud casablancais est devenue l’un des quartiers les plus attachants et dynamiques de la métropole.',
    excerpt:
      'Remonter le fil du temps à Lissasfa, c’est découvrir une histoire faite de patience, d’hospitalité et de métamorphoses silencieuses le long de la Route d’El Jadida.',
    publishedAt: '12 novembre 2026',
    publishedIso: '2026-11-12',
    readTime: '6 min de lecture',
    radioDuration: '04:35',
    author: 'Aziz MUSTAPHI',
    authorRole: 'Animateur radio & Rédacteur web',
    coverImage: MEDIA.heroLissasfa,
    coverCaption: 'Fig. 1 — L’avenue centrale au crépuscule, trait d’union entre l’héritage casablancais et l’élan contemporain.',
    pullQuote:
      'Lissasfa n’a jamais été une simple périphérie : c’est un seuil vivant où Casablanca dialogue avec la terre fertile de la Chaouia.',
    seoKeywords: ['histoire Lissasfa', 'Casablanca', 'Chaouia', 'urbanisme Hay Hassani', 'Route d’El Jadida'],
    sections: [
      {
        heading: 'Une mémoire ancrée dans la plaine et la route',
        paragraphs: [
          'Longtemps avant l’alignement géométrique des immeubles blancs et le balancement régulier des palmiers le long de la Route d’El Jadida, Lissasfa portait le silence généreux des campagnes atlantiques. Les anciens du quartier évoquent encore avec une précision tendre les champs d’orge, les murets de pierre sèche et les puits d’eau fraîche où s’arrêtaient les voyageurs.',
          'Cette géographie originelle explique l’atmosphère singulière du quartier. Contrairement aux zones industrielles nées ex nihilo, Lissasfa a grandi par strates successives, en conservant un sens aigu du voisinage et de la porte ouverte.',
        ],
        marginNote: 'Archive orale : témoignages recueillis auprès des habitants installés dès les années 1960 dans le secteur d’Oulad Haddou.',
      },
      {
        heading: 'Le tournant des années 1980 et l’architecture de proximité',
        paragraphs: [
          'Avec l’extension méridionale de Casablanca et le rattachement administratif à la préfecture d’arrondissement Hay Hassani, le quartier s’est structuré autour de placettes commerçantes, d’écoles publiques et de mosquées de quartier qui servaient de véritables boussoles sociales.',
          'Dans ces rues animées, chaque façade raconte une décennie : balcons ouvragés en fer forgé des années quatre-vingt, arcades commerciales des années deux mille, et aujourd’hui lignes épurées adaptées aux nouveaux usages urbains.',
        ],
        marginNote: 'Repère urbanistique : les lotissements Lissasfa I, II et III forment l’armature historique du centre.',
      },
      {
        heading: 'L’identité d’aujourd’hui : entre transmission et mouvement',
        paragraphs: [
          'Observer Lissasfa un matin de semaine, c’est voir cohabiter trois générations sans friction : les commerçants ouvrant leurs rideaux à l’aube, les étudiants rejoignant les campus de la Route d’El Jadida, et les familles traversant les promenades arborées.',
          'Documenter cette histoire sur le web comme à la radio permet de fixer ce patrimoine immatériel avant qu’il ne s’efface dans l’accélération du Grand Casablanca.',
        ],
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'architecture-spirituelle-zellige-mosquees-lissasfa',
    accessionCode: 'CHR-02',
    category: 'Patrimoine',
    title: 'Zellige, cèdre et lumière : l’architecture spirituelle au cœur du quartier',
    subtitle:
      'Plongée dans le savoir-faire des mâallems qui ont doté les lieux de culte de Lissasfa d’une élégance intemporelle.',
    excerpt:
      'Derrière les façades blanches du quartier se cachent des cours intérieures d’une rare sérénité, témoins vivants de l’artisanat traditionnel marocain.',
    publishedAt: '4 novembre 2026',
    publishedIso: '2026-11-04',
    readTime: '5 min de lecture',
    radioDuration: '03:50',
    author: 'Aziz MUSTAPHI',
    authorRole: 'Animateur radio & Rédacteur web',
    coverImage: MEDIA.mosqueePatrimoine,
    coverCaption: 'Fig. 2 — Cour intérieure pavée de terre cuite et fontaine centrale ornée de zellige cobalt et émeraude.',
    pullQuote:
      'Chaque tesselle de zellige posée à la main rappelle que la beauté architecturale appartient d’abord à la vie quotidienne des habitants.',
    seoKeywords: ['patrimoine Lissasfa', 'zellige Casablanca', 'mosquée Al-Fath', 'architecture marocaine'],
    sections: [
      {
        heading: 'Une géométrie apaisante au milieu de l’effervescence',
        paragraphs: [
          'Lorsqu’on franchit le seuil des grandes mosquées de Lissasfa, le bruit continu de la métropole s’efface aussitôt derrière l’épaisseur des murs blanchis à la chaux. La lumière zénithale vient frapper l’eau claire des vasques centrales, créant un dialogue subtil entre minéral et clarté.',
          'Ces édifices ne sont pas seulement des espaces de recueillement ; ils représentent des repères patrimoniaux construits par l’effort collectif et le talent de maîtres-artisans exigeants.',
        ],
        marginNote: 'Détail technique : les motifs étoilés à huit et seize branches unissent rigueur mathématique et harmonie visuelle.',
      },
      {
        heading: 'Le bois de cèdre et la main du mâallem',
        paragraphs: [
          'Sous les galeries couvertes, les linteaux et portes monumentales en bois de cèdre témoignent d’une menuiserie d’art patinée par le temps. Ce patrimoine de proximité mérite d’être regardé avec la même attention que les grands monuments du centre historique.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'ondes-du-quartier-memoire-orale-voix-lissasfa',
    accessionCode: 'CHR-03',
    category: 'Chronique Radio',
    title: 'Sur les ondes du quartier : la mémoire orale et les voix des anciens de Lissasfa',
    subtitle:
      'Carnet de bord radiophonique d’Aziz MUSTAPHI à la rencontre de celles et ceux qui conservent les récits fondateurs.',
    excerpt:
      'Au micro, les intonations, les proverbes et les souvenirs d’enfance redonnent chair aux rues que nous traversons chaque jour.',
    publishedAt: '28 octobre 2026',
    publishedIso: '2026-10-28',
    readTime: '4 min de lecture',
    radioDuration: '05:10',
    author: 'Aziz MUSTAPHI',
    authorRole: 'Animateur radio & Rédacteur web',
    coverImage: MEDIA.azizMustaphiPortrait,
    coverCaption: 'Fig. 3 — Enregistrement des chroniques mémorielles consacrées aux quartiers sud de Casablanca.',
    pullQuote:
      'La radio apprend à écouter les silences autant que les mots : c’est souvent là que réside la vérité d’un quartier.',
    seoKeywords: ['Aziz Mustaphi', 'animateur radio Casablanca', 'mémoire orale Lissasfa', 'chronique culturelle'],
    sections: [
      {
        heading: 'Pourquoi raconter un quartier par la voix ?',
        paragraphs: [
          'En tant qu’animateur radio et rédacteur web, j’ai toujours été convaincu que l’histoire urbaine ne vit pas uniquement dans les registres d’archives. Elle respire dans la voix d’un boulanger qui se souvient de la première pluie d’automne sur la piste non bitumée, ou dans le rire d’une institutrice évoquant sa première rentrée scolaire à Lissasfa.',
          'Transposer cette matière sonore vers l’écrit numérique permet de créer un pont durable entre l’émotion de l’antenne et la précision de la lecture éditoriale.',
        ],
        marginNote: 'Note de studio : vous pouvez déclencher la lecture vocale de chaque chronique directement depuis l’en-tête de l’article.',
      },
      {
        heading: 'Des portraits humains avant les statistiques',
        paragraphs: [
          'Derrière chaque transformation urbaine se trouvent des visages : ferronniers, libraires, chauffeurs, associations de jeunes, mères de famille. Donner à ces voix une tribune numérique soignée, c’est reconnaître que la culture casablancaise s’écrit aussi loin du boulevard d’Anfa.',
        ],
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'au-coeur-du-souk-potiers-epices-gestes-transmis',
    accessionCode: 'CHR-04',
    category: 'Culture & Société',
    title: 'Au cœur du souk : potiers, épices et gestes transmis de génération en génération',
    subtitle:
      'Portrait sensoriel d’un marché populaire où l’artisanat utilitaire marocain demeure plus vivant que jamais.',
    excerpt:
      'Entre odeurs de cumin fraîchement moulu, paniers en palmier tressé et tajines en terre rouge, le souk de Lissasfa reste un théâtre culturel à ciel ouvert.',
    publishedAt: '19 octobre 2026',
    publishedIso: '2026-10-19',
    readTime: '5 min de lecture',
    radioDuration: '04:05',
    author: 'Aziz MUSTAPHI',
    authorRole: 'Animateur radio & Rédacteur web',
    coverImage: MEDIA.soukArtisanat,
    coverCaption: 'Fig. 4 — Couleurs et textures des étals d’épices et de poterie traditionnelle à Lissasfa.',
    pullQuote:
      'Dans les allées du souk, l’objet artisanal n’est jamais un décor : il prolonge la table, l’hospitalité et la parole.',
    seoKeywords: ['souk Lissasfa', 'artisanat marocain', 'culture populaire Casablanca', 'poterie'],
    sections: [
      {
        heading: 'Un conservatoire quotidien des savoir-faire',
        paragraphs: [
          'Dès huit heures du matin, les toiles rayées filtrent la lumière du sud casablancais et dessinent sur le sol des lignes dorées. Ici, la terre cuite venue des ateliers régionaux côtoie la vannerie tressée à la main.',
          'Le souk de Lissasfa joue un rôle social irremplaçable : on y prend des nouvelles des familles, on y échange des conseils culinaires et l’on perpétue une économie circulaire fondée sur la confiance.',
        ],
        marginNote: 'Savoir-faire : les couffins en doum (palmier nain) connaissent un regain d’intérêt auprès des jeunes générations.',
      },
      {
        heading: 'Une palette d’épices comme patrimoine gustatif',
        paragraphs: [
          'Curcuma, paprika doux, ras el hanout composé selon des recettes familiales : chaque pyramide colorée raconte les liens historiques qui unissent Casablanca à l’ensemble des régions du Maroc.',
        ],
      },
    ],
  },
  {
    id: 'art-5',
    slug: 'corridor-route-el-jadida-mobilite-identite-casablancaise',
    accessionCode: 'CHR-05',
    category: 'Histoire',
    title: 'Le corridor de la Route d’El Jadida : comment la mobilité redessine l’identité locale',
    subtitle:
      'Analyse urbaine d’un axe vital reliant Lissasfa au poumon économique et universitaire de la métropole.',
    excerpt:
      'Des anciens taxis collectifs aux nouveaux axes de mobilité douce, la transformation des transports a profondément renouvelé l’attractivité du quartier.',
    publishedAt: '9 octobre 2026',
    publishedIso: '2026-10-09',
    readTime: '4 min de lecture',
    radioDuration: '03:40',
    author: 'Aziz MUSTAPHI',
    authorRole: 'Animateur radio & Rédacteur web',
    coverImage: MEDIA.routeElJadida,
    coverCaption: 'Fig. 5 — Circulation apaisée, arbres d’alignement et promenade urbaine vers le sud.',
    pullQuote:
      'Relier un quartier au reste de la ville sans lui faire perdre son âme : tel est le véritable défi de l’urbanisme contemporain.',
    seoKeywords: ['Route d’El Jadida', 'urbanisme Casablanca', 'mobilité Lissasfa', 'architecture contemporaine'],
    sections: [
      {
        heading: 'D’une voie de passage à une promenade habitée',
        paragraphs: [
          'Pendant longtemps, la Route d’El Jadida était perçue comme un simple couloir de transit vers l’autoroute ou la côte atlantique. Les aménagements récents, l’élargissement des trottoirs et la plantation d’alignements végétaux ont redonné priorité au piéton et au riverain.',
          'Les cafés aux terrasses ensoleillées deviennent ainsi de véritables salons à ciel ouvert où se discutent l’actualité culturelle, le sport et les projets locaux.',
        ],
      },
    ],
  },
  {
    id: 'art-6',
    slug: 'jeunesse-campus-creation-numerique-sud-casablancais',
    accessionCode: 'CHR-06',
    category: 'Culture & Société',
    title: 'Jeunesse, campus et création numérique : le nouveau souffle culturel de Lissasfa',
    subtitle:
      'Comment la génération connectée s’empare du récit local à travers le podcast, la photographie et le journalisme web.',
    excerpt:
      'À la croisée des écoles supérieures et de la vie de quartier, de nouveaux créateurs casablancais documentent leur environnement avec fierté.',
    publishedAt: '1 octobre 2026',
    publishedIso: '2026-10-01',
    readTime: '5 min de lecture',
    radioDuration: '04:15',
    author: 'Aziz MUSTAPHI',
    authorRole: 'Animateur radio & Rédacteur web',
    pullQuote:
      'Écrire sur son quartier avec exigence, c’est offrir aux jeunes lecteurs le miroir fidèle de leur propre potentiel.',
    seoKeywords: ['culture numérique Casablanca', 'jeunesse Lissasfa', 'rédaction web Maroc', 'podcast'],
    sections: [
      {
        heading: 'De la prise de parole citoyenne aux médias de proximité',
        paragraphs: [
          'Ces dernières années, une génération curieuse et technophile a émergé autour des campus de Lissasfa et de Sidi Maârouf. Photographes de rue, chroniqueurs culturels et développeurs web s’associent pour cartographier le patrimoine ordinaire du sud casablancais.',
          'Ce portail éditorial s’inscrit dans cette dynamique : offrir un écrin clair, rapide et référencé pour que chaque recherche sur Lissasfa rencontre une information rigoureuse, documentée et chaleureuse.',
        ],
        marginNote: 'Initiative éditoriale : le module de rédaction du blog permet d’enrichir en continu cette mémoire collective.',
      },
    ],
  },
];
