import type { Project } from "./types";

/** Size of the iPhone screenshots, in pixels. */
const phoneScreen = { width: 603, height: 1311 };

/** French version of `projects.ts`: same order, slugs, URLs, images and stacks; only the copy is translated. */
export const projectsFr: Project[] = [
  {
    slug: "zendegi-studio",
    name: "Zendegi.Studio",
    tagline: "Un site de mariage dont vos invités vont parler.",
    summary:
      "Zendegi signifie « vie » en persan. Des sites de mariage animés qui parlent la langue de chaque invité : le sceau se brise, le lieu se peint sous ses yeux, et l’invité répond en moins d’une minute.",
    role: "Cofondateur · Produit et ingénierie",
    year: "2026 —",
    url: "https://zendegi.io",
    cover: {
      src: "/assets/projects/zendegi-studio/cover.webp",
      alt: "Page d’accueil de Zendegi.Studio à côté d’un téléphone affichant le save the date de Montréal : les prénoms du couple à l’encre au-dessus d’une fenêtre en baie peinte où le couple danse.",
    },
    problem:
      "Les outils de création de sites de mariage pensent d’abord en anglais et pour les États-Unis : les autres langues sont traduites automatiquement ou absentes, et les dates et les prix sont au format américain. Les familles multiculturelles obtiennent un site qui ressemble à un formulaire, dans une langue que la moitié d’entre elles ne lit pas, et les couples qui cherchent mieux trouvent rarement.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Des couples qui préparent leur mariage, souvent bilingues ou multiculturels, et des invités de tous âges et de toutes langues qui ouvrent le lien depuis un texto.",
      methods: [
        {
          phase: "Discover",
          name: "Notre propre mariage et une analyse concurrentielle",
          body: "Point de départ : les sites que nous n’avons pas trouvés pour notre propre mariage. Puis un audit des principaux outils sur les modèles, les langues et le RSVP.",
        },
        {
          phase: "Define",
          name: "Concept produit",
          body: "Un seul ordre de priorité : l’effet wow d’abord, puis un vrai site de mariage, puis un RSVP qui se gère tout seul.",
        },
        {
          phase: "Design",
          name: "Storyboards et laboratoire d’animation",
          body: "Chaque animation est storyboardée, spécifiée au temps près et validée seule dans un laboratoire d’animation avant d’arriver sur une page.",
        },
        {
          phase: "Validate",
          name: "Contrôles automatisés d’accessibilité, de rendu et de performance",
          body: "Tests Playwright d’accessibilité et de régression visuelle, vérification des animations image par image et Lighthouse sur un téléphone milieu de gamme.",
        },
      ],
      principles: [
        "Chaque invité lit le site dans sa langue, y compris de droite à gauche",
        "Localisé, pas traduit : dates, heures et prix suivent les usages de chaque région",
        "Facile à trouver, pour les moteurs de recherche comme pour les moteurs de réponse IA",
      ],
    },
    approach: [
      {
        title: "La localisation au cœur du produit",
        body: "Anglais, français canadien et français de France, chaque foyer dans sa propre langue. Le persan et les autres écritures de droite à gauche se lisent de droite à gauche, jusqu’aux prénoms manuscrits, les dates suivent les usages de chaque région grâce à Intl.DateTimeFormat, et les prix sont en dollars canadiens.",
      },
      {
        title: "SEO",
        body: "Une URL canonique, des alternatives hreflang pour chaque langue, un sitemap, des meta descriptions localisées et du JSON-LD Schema.org pour l’organisation, l’offre tarifaire et chaque démo.",
      },
      {
        title: "GEO",
        body: "Les couples demandent désormais un site de mariage à ChatGPT, Perplexity ou Claude : le site sert donc un résumé llms.txt, et son robots.txt accueille explicitement les robots des moteurs de réponse IA.",
      },
      {
        title: "Une animation soignée jusqu’au moindre détail",
        body: "Des sceaux de cire qui craquent, des enveloppes et des cartes à volets qui s’ouvrent comme du vrai papier, des prénoms écrits à l’encre trait par trait et des lieux peints sous les yeux de l’invité. Chaque animation est storyboardée et spécifiée à part, vérifiée image par image contre les régressions, et a une version fixe et apaisée pour le mouvement réduit.",
      },
      {
        title: "Images et sons créés avec l’IA",
        body: "Les scènes de lieux réels sont peintes avec Midjourney et fal.ai, puis retouchées avec des modèles d’inpainting et de gomme sur fal.ai. Les effets sonores d’ouverture, du sceau qui se brise au papier qui se déplie, sont générés avec ElevenLabs et joués avec Web Audio.",
      },
    ],
    // TODO: replace with usage numbers (couples, guests, replies, search traffic).
    results: [
      { value: "30", label: "langues dans lesquelles les invités peuvent lire leur invitation" },
      { value: "63", label: "animations, chacune vérifiée image par image contre les régressions" },
      { value: "21", label: "modèles animés" },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Three.js",
      "Vercel",
      "Neon",
      "Drizzle",
      "Resend",
      "PostHog",
      "Midjourney",
      "fal.ai",
      "ElevenLabs",
    ],
  },
  {
    slug: "features",
    name: "Features",
    tagline: "Voyez votre code en fonctionnalités, pas en fichiers.",
    summary:
      "Une CLI en Rust et un tableau de bord web qui cartographient les fonctionnalités de n’importe quelle base de code, avec leurs responsables, leur historique, leur couverture de tests, leur dette technique, leurs specs et leurs décisions.",
    role: "Créateur · Open source",
    // TODO: confirm the start year.
    year: "2025 —",
    url: "https://features.interaction-dynamics.io",
    repo: "https://github.com/interaction-dynamics/features",
    object: "tiles",
    hint: "Cliquez sur la pile pour changer de vue",
    cover: {
      src: "/assets/projects/features/cover.webp",
      alt: "Tableau de bord de Features listant les fonctionnalités d’un projet par dossier, avec le responsable, le chemin et les métadonnées de la fonctionnalité sélectionnée.",
    },
    problem:
      "Les bases de code sont organisées en fichiers et en dossiers, mais les équipes pensent en fonctionnalités. Personne ne sait dire qui est responsable d’une fonctionnalité, à quel point elle est testée ni combien de dette elle porte.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Des tech leads et des engineering managers qui doivent savoir qui est responsable de quoi, et des développeurs qui arrivent dans une base de code qu’ils ne connaissent pas.",
      methods: [
        {
          phase: "Discover",
          name: "Entretiens avec des développeurs",
          body: "Échanges avec des tech leads sur la façon dont ils répondent aujourd’hui à « à qui appartient ce code ? » : fils Slack, git blame et savoir tribal.",
        },
        {
          phase: "Define",
          name: "Jobs to be done",
          body: "L’outil est pensé autour de trois tâches : trouver une fonctionnalité, voir son état de santé, envoyer un changement à son responsable.",
        },
        {
          phase: "Design",
          name: "Architecture de l’information pensée CLI d’abord",
          body: "Le rapport JSON d’abord, puis le tableau de bord par-dessus, pour que le terminal et le navigateur montrent le même modèle.",
        },
        {
          phase: "Validate",
          name: "Dogfooding sur de vrais dépôts",
          body: "La CLI lancée sur des bases de code open source et clientes, pour vérifier que les fonctionnalités détectées correspondent à la façon dont les équipes en parlent.",
        },
      ],
      principles: [
        "Aucune configuration avant le premier résultat utile",
        "Parler la langue de l’équipe : des fonctionnalités, pas des fichiers",
        "Les mêmes données dans le terminal, la CI et le navigateur",
      ],
    },
    approach: [
      {
        title: "Indépendant de la technologie",
        body: "Les fonctionnalités sont détectées à partir de l’arborescence, des README, de l’historique git et des commentaires du code : l’outil fonctionne avec n’importe quel langage ou framework, et reconnaît les annotations dans 20 langages.",
      },
      {
        title: "CLI et tableau de bord",
        body: "Un seul binaire Rust produit des rapports JSON pour la CI, sert un tableau de bord rafraîchi à chaque modification de fichier, ou en génère une version statique. Le tableau de bord filtre les fonctionnalités avec des requêtes comme owner:john AND lines:>1000 et trace le graphe des dépendances entre elles, imports circulaires signalés.",
      },
      {
        title: "La responsabilité intégrée",
        body: "Responsables, historique git, couverture et statistiques de commits par fonctionnalité, plus un fichier CODEOWNERS généré. features diff relie une pull request aux fonctionnalités et aux équipes qu’elle touche, publie le résultat en commentaire et demande la revue des équipes concernées.",
      },
      {
        title: "Specs et décisions",
        body: "Les specs et les décisions d’architecture (ADR) sont lues dans le dépôt, liées dans les deux sens et affichées sur la page de chaque fonctionnalité : humains et agents IA lisent l’intention avant de modifier le code. Les specs GitHub Spec Kit et Kiro sont rattachées aussi, et features check garde les liens fiables dans la CI.",
      },
    ],
    results: [
      { value: "19,8 k", label: "téléchargements sur npm et crates.io" },
      { value: "61", label: "versions publiées en 14 mois" },
      { value: "20", label: "langages reconnus pour les annotations" },
    ],
    stack: ["Rust", "TypeScript", "React", "Tailwind CSS", "Git", "CLI"],
  },
  {
    slug: "zeph",
    name: "Zeph",
    tagline: "Ce que Warp aurait dû être.",
    summary:
      "Un terminal macOS rapide et léger, bâti sur le moteur de Ghostty, avec une fenêtre qui s’ouvre d’un raccourci, des onglets dans une barre latérale et une ligne de commande que l’on peut cliquer et éditer.",
    role: "Créateur · Open source",
    year: "2026 —",
    url: "https://zeph.interaction-dynamics.io",
    repo: "https://github.com/interaction-dynamics/terminal",
    cover: {
      src: "/assets/projects/zeph/cover.webp",
      alt: "Fenêtre du terminal Zeph : des onglets dans une barre latérale, trois commandes avec leur dossier, leur branche, leur code de sortie et leur durée, et le champ de saisie en bas.",
    },
    problem:
      "Warp a la bonne disposition et le bon look, mais il est lourd : ses extras (IA, cloud, connexion, blocs) lui font consommer beaucoup trop de mémoire. Ghostty est rapide mais dépouillé, et son prompt fonctionne à peine avec la souris.",
    approach: [
      {
        title: "Le moteur de Ghostty",
        body: "Les séquences d’échappement, l’état de l’écran et le rendu Metal viennent de libghostty, intégré dans une app native en Swift et AppKit : le dessin reste sur le GPU et l’app reste légère.",
      },
      {
        title: "Rapide grâce à ce qu’il laisse de côté",
        body: "Pas de compte, pas de télémétrie, pas d’IA par défaut, pas de plugins ni de tâches de fond : au repos, il ne fait rien. Chaque fonctionnalité est mesurée face à un budget de performance avant sa sortie, et si la frappe ralentit, elle ne sort pas.",
      },
      {
        title: "Saisie intelligente",
        body: "La ligne de commande est un vrai champ de texte ancré en bas : cliquez pour déplacer le curseur, faites glisser pour sélectionner, annulez. Les suggestions sont apprises de l’historique local dans SQLite et classées pour le dossier courant, avec les chemins, les branches git et les scripts de paquets issus des specs open source de Fig.",
      },
      {
        title: "Fenêtre à raccourci et mises à jour en un clic",
        body: "⌘⇧\\ fait apparaître Zeph par-dessus n’importe quelle app, sur chaque Space. Chaque merge publie une release GitHub, et un bandeau l’installe et relance l’app en un clic.",
      },
    ],
    results: [
      { value: "18 Mo", label: "de taille d’app, contre 464 Mo pour Warp" },
      { value: "9 jours", label: "du premier commit à la sortie publique" },
      { value: "0", label: "dépendance en dehors de libghostty" },
    ],
    stack: ["Swift", "AppKit", "libghostty", "Metal", "SQLite", "JavaScriptCore", "Next.js", "Bun"],
  },
  {
    slug: "life-productivity",
    name: "Life Productivity",
    tagline: "Toutes vos corvées dans une app, et dans Claude.",
    summary:
      "Recettes, courses, menus, tâches, cartes du portefeuille et voyages dans une app iPhone pensée pour le hors-ligne, aussi servie comme Claude Connector pour que chaque conversation puisse les lire et les modifier.",
    role: "Créateur · Projet personnel",
    year: "2026 —",
    url: "https://life-productivity.interaction-dynamics.io",
    // TODO: add the repo once it is public.
    cover: {
      src: "/assets/projects/life-productivity/cover.webp",
      alt: "Page d’accueil de Life Productivity : le titre « Every chore in one app. Done in less time. » à côté de trois iPhone affichant les tâches, le résumé de la journée et la liste de courses.",
    },
    problem:
      "Les recettes vivent dans une app, la liste de courses dans une autre, les cartes de fidélité dans un tiroir et les budgets de voyage dans un tableur. Aucune ne trie quoi que ce soit pour vous, et aucune n’est accessible depuis Claude, là où se fait déjà une part croissante de l’organisation.",
    // TODO: confirm the motivation in your own words.
    motivation: [
      "Je planifiais déjà les repas de la semaine et mes voyages en conversation avec Claude, puis je recopiais le résultat à la main dans quatre autres apps. La première version, en novembre 2026, n’était donc pas une app du tout : un serveur MCP distant qui donnait à Claude un livre de recettes et une liste de courses qu’il pouvait lire et modifier, depuis le téléphone, l’ordinateur ou Claude Code.",
      "L’utiliser tous les jours en a montré la limite. Au magasin, on n’a pas le temps de converser, le sous-sol n’a pas de réseau, et une carte d’embarquement doit s’ouvrir d’un geste à la porte. En décembre, le même serveur a reçu une app iPhone native qui fonctionne hors ligne, et Claude est devenu une porte d’entrée parmi d’autres au lieu d’être la seule.",
      "C’est aussi là que je teste une façon AI-first de construire un produit seul : des agents écrivent la plupart des changements avec Claude Code en petites pull requests, chaque choix non trivial est consigné dans une décision d’architecture avant le code, et avant chaque push, une vérification compare le changement avec le code, la fonctionnalité et l’écran existants les plus proches, et me questionne sur chaque différence.",
    ],
    approach: [
      {
        title: "Un Claude Connector d’abord",
        body: "Claude sur le web, l’ordinateur, le mobile ou dans Claude Code peut enregistrer une recette depuis un lien, planifier la semaine, remplir la liste de courses pour 4 personnes moins ce que vous avez déjà, ou noter une dépense de voyage. Les recettes s’affichent en cartes interactives dans la conversation, où vous ajustez les portions et envoyez les ingrédients sur la liste sans écrire un autre message.",
      },
      {
        title: "Une app iPhone pensée pour le hors-ligne",
        body: "Chaque changement s’affiche aussitôt, est enregistré sur le téléphone et attend dans une file jusqu’à ce que le serveur le confirme : la liste de courses fonctionne dans un magasin en sous-sol et la carte d’embarquement en mode avion. Une petite pastille indique combien de changements attendent encore.",
      },
      {
        title: "C’est elle qui trie",
        body: "Les courses suivent l’ordre des rayons du magasin où vous êtes, appris de l’ordre dans lequel vous les cochez. Une recette devient une liste de courses ajustée en un geste, et le mode cuisine affiche chaque étape en gros caractères avec seulement les quantités utiles, et transforme « laisser mijoter 20 minutes » en minuteur sur l’écran verrouillé et dans la Dynamic Island.",
      },
      {
        title: "Sur l’écran verrouillé au bon moment",
        body: "Scanner une carte d’embarquement remplit le vol à partir de son code-barres. Les cartes partent dans Apple Wallet, signées par le serveur, avec un rappel avant l’embarquement et quand vous entrez dans le magasin. Siri et Spotlight connaissent chaque carte par son nom.",
      },
      {
        title: "Un seul bouton pour ce qu’il vous faut maintenant",
        body: "Les actions intelligentes sont des règles écrites une fois : au supermarché, ouvrir la liste de courses et la carte de fidélité, le jour d’un vol, ouvrir la carte d’embarquement. Un seul raccourci, sur le bouton Action, vérifie les règles sur le téléphone et ouvre la bonne page.",
      },
      {
        title: "Un assistant à qui parler",
        body: "L’onglet Assistant répond à la voix et peut modifier tout ce que contient l’app, avec les mêmes outils que Claude sur le web. Il peut aussi afficher des boutons qui ouvrent la bonne page, et propose des anniversaires à enregistrer dans Contacts.",
      },
    ],
    screens: [
      {
        src: "/assets/projects/life-productivity/recipes.webp",
        alt: "Le livre de recettes avec un champ de recherche, des filtres par type de plat et la carte d’un curry de pois chiches aux épinards.",
        caption: "Livre de recettes, filtré par type de plat",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/recipe.webp",
        alt: "Une recette avec un sélecteur de portions réglé sur 4, un bouton Start cooking, ses ingrédients et des boutons pour la planifier ou l’ajouter à la liste de courses.",
        caption: "Les quantités suivent les portions",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/cooking.webp",
        alt: "Le mode cuisine à l’étape 3 sur 4, avec les pois chiches et le lait de coco nécessaires et un bouton Start 15 min timer.",
        caption: "Mode cuisine, étape par étape avec minuteurs",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/mealplan.webp",
        alt: "Les menus de la semaine du 7 décembre, avec les déjeuners et les dîners de chaque jour.",
        caption: "Menus de la semaine, reflétés dans Google Agenda",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/groceries.webp",
        alt: "La liste de courses triée par rayon : fruits et légumes, boulangerie, produits laitiers et œufs, chaque article avec sa quantité et la recette d’où il vient.",
        caption: "Les courses dans l’ordre des rayons",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/tasks.webp",
        alt: "L’onglet Tasks avec la liste de courses, une liste de tâches générale et une liste Home.",
        caption: "Courses et listes de tâches réunies",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/wallet.webp",
        alt: "Le portefeuille avec une carte d’embarquement et trois cartes de fidélité empilées.",
        caption: "Cartes de fidélité et cartes d’embarquement",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/boarding.webp",
        alt: "Une carte d’embarquement de New York JFK à Paris CDG avec la porte, le siège, son code QR et un bouton Add to Apple Wallet.",
        caption: "Carte d’embarquement, prête pour Apple Wallet",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/travel.webp",
        alt: "Un voyage à New York avec le budget dépensé jusqu’ici et un convertisseur de dollars américains en euros.",
        caption: "Budget de voyage et convertisseur hors ligne",
        ...phoneScreen,
      },
    ],
    build: [
      {
        title: "Un seul serveur pour Claude et l’app",
        body: "Une app Next.js sur Vercel sert le serveur MCP, la connexion, l’API de synchronisation et l’assistant intégré depuis un seul déploiement et une seule base Postgres sur Neon. Claude et l’iPhone se connectent via le même fournisseur OAuth 2.1, et l’assistant appelle les mêmes outils via l’API Claude : la clé n’est jamais embarquée dans l’app.",
      },
      {
        title: "Les règles métier au même endroit",
        body: "Les règles comme l’ajustement d’une recette vivent dans de simples entités TypeScript validées avec Zod. Chaque fournisseur est derrière un port, dans une architecture hexagonale, et testé avec une suite de contrats commune sur un vrai Postgres et le vrai client MCP, sans aucun mock.",
      },
      {
        title: "Synchro hors ligne sans moteur de synchro",
        body: "L’app met chaque changement en file sous forme de mutation métier. Le serveur rejoue la file avec le même code que les outils MCP, ignore les envois en double et répond avec un instantané. Ce que vous voyez, c’est cet instantané plus les changements encore en attente.",
      },
      {
        title: "SwiftUI natif, zéro code tiers",
        body: "Uniquement des frameworks Apple, pour le scan, la voix, les Live Activities et Siri. La logique vit dans un package Swift testé sans simulateur, et chaque merge qui touche l’app part sur TestFlight depuis GitHub Actions.",
      },
    ],
    benefits: [
      {
        title: "Natif sur chaque plateforme",
        body: "Construite avec les outils propres au système, SwiftUI sur iPhone et Kotlin avec Jetpack Compose sur Android, l’app suit les standards de chaque plateforme : navigation, taille du texte, mode sombre, accessibilité. Elle paraît familière dès le premier geste, reste rapide, et profite de l’écran verrouillé, de Siri, des widgets et d’Apple ou Google Wallet dès leur sortie.",
      },
      {
        title: "Fonctionne sans réseau",
        body: "Chaque changement est d’abord enregistré sur le téléphone, puis envoyé au retour de la connexion : rien ne se perd dans un sous-sol, en avion ou sur un chantier. Idéal pour les équipes terrain, les commerces et les déplacements.",
      },
      {
        title: "Votre produit dans Claude",
        body: "Le même serveur est un Claude Connector : vos clients utilisent votre produit depuis les conversations qu’ils ont déjà, et un assistant intégré à votre app vient presque gratuitement, avec une seule liste d’actions pour les deux.",
      },
      {
        title: "Pensé pour évoluer",
        body: "Les règles métier sont séparées des fournisseurs : changer de service d’e-mail, de paiement ou d’IA reste un changement circonscrit, pas une réécriture. Chaque choix est documenté, pour que votre équipe puisse reprendre le code.",
      },
      {
        title: "Confidentiel par conception",
        body: "Ce qui peut rester sur le téléphone y reste : position, contacts, photos et voix. Moins de données personnelles sur le serveur, c’est moins de risques et des revues de confidentialité et de l’App Store plus fluides.",
      },
      {
        title: "Du concret entre vos mains chaque semaine",
        body: "Le premier build iPhone est arrivé sur TestFlight 4 semaines après le premier commit, et depuis, chaque changement arrive sur le téléphone le jour même : vous testez la vraie app tout du long au lieu d’attendre un lancement.",
      },
    ],
    // TODO: replace with usage numbers (users, recipes saved, Claude tool calls).
    results: [
      { value: "47", label: "outils que Claude peut appeler via le Connector" },
      { value: "4 semaines", label: "du premier commit à l’app iPhone sur TestFlight" },
      { value: "78", label: "décisions documentées derrière l’architecture" },
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "ActivityKit",
      "App Intents",
      "Next.js",
      "TypeScript",
      "MCP",
      "MCP Apps",
      "Claude API",
      "Better Auth",
      "Zod",
      "Drizzle",
      "Neon",
      "Vercel",
      "GitHub Actions",
    ],
  },
  {
    slug: "design-system-hub",
    name: "Design System Hub",
    tagline: "Un espace zéro config pour votre design system.",
    summary:
      "Une alternative open source à Storybook, synchronisée avec Figma : présentez vos composants, gardez vos produits cohérents et livrez plus vite.",
    role: "Créateur · Open source",
    year: "2024 —",
    url: "https://design-system-hub.com",
    repo: "https://github.com/interaction-dynamics/design-system-hub",
    cover: {
      src: "/assets/projects/design-system-hub/cover.webp",
      alt: "Page d’accueil de Design System Hub au-dessus d’un exemple de design system montrant un composant Button avec des liens vers Figma et GitHub.",
    },
    problem:
      "Les mises à jour de Storybook cassent, il se charge lentement, demande une lourde configuration et dialogue à peine avec Figma. Les équipes passent plus de temps à maintenir l’outil que le design system.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Des designers et des développeurs qui partagent un design system et ont besoin d’un seul endroit pour parcourir, documenter et vérifier les composants.",
      methods: [
        {
          phase: "Discover",
          name: "Analyse concurrentielle",
          body: "Audit de Storybook, Zeroheight et Supernova sur le temps de mise en place, le temps de chargement et l’intégration Figma.",
        },
        {
          phase: "Define",
          name: "Cartographie des points de friction",
          body: "Les frictions du passage de relais designer ↔ développeur, cartographiées pour choisir les problèmes à résoudre en premier.",
        },
        {
          phase: "Design",
          name: "Prototypes Figma",
          body: "Le hub prototypé dans Figma et revu avec des designers avant d’écrire le moteur zéro config.",
        },
        {
          phase: "Validate",
          name: "Retours en public",
          body: "Les premières versions partagées ouvertement, et les issues GitHub et les retours de la communauté transformés en roadmap.",
        },
      ],
      principles: [
        "Les designers sont des utilisateurs à part entière, pas des invités",
        "Assez rapide pour l’ouvrir en pleine réunion",
        "La convention plutôt que la configuration",
      ],
    },
    approach: [
      {
        title: "Zéro config",
        body: "Le hub lit vos composants et vos tokens sans configuration et les garde synchronisés avec Figma, la source de vérité.",
      },
      {
        title: "Construit en public",
        body: "Open source, avec un soin particulier pour le temps de chargement, une API claire et une interface que les designers apprécient autant que les développeurs.",
      },
    ],
    results: [
      { value: "7", label: "patterns de composants React détectés, zéro config" },
      { value: "96", label: "tests unitaires sur les parseurs Figma et React" },
      { value: "5 mois", label: "du premier commit à la synchro Figma" },
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "Figma API", "Bun"],
  },
  {
    slug: "la-loupe-de-correction",
    name: "La Loupe de correction",
    tagline: "Les élèves trouvent et corrigent leurs propres erreurs.",
    summary:
      "Un outil d’écriture en français qui signale les erreurs sans les corriger : les élèves comprennent et corrigent leurs fautes eux-mêmes, et gagnent une étoile une fois le texte corrigé.",
    // TODO: confirm role.
    role: "Produit et ingénierie",
    year: "2025 —",
    url: "https://loupedecorrection.com",
    object: "loupe",
    hint: "Les fautes passent au vert sous la loupe",
    cover: {
      src: "/assets/projects/la-loupe-de-correction/cover.webp",
      alt: "Page d’accueil de La Loupe de correction : un texte d’élève avec les fautes soulignées par catégorie, une loupe et la chouette mascotte.",
    },
    problem:
      "Les correcteurs corrigent le texte à la place de l’élève. L’erreur disparaît, la leçon aussi. Les enseignants passent des heures sur les mêmes fautes.",
    // TODO: confirm the research methods, numbers and principles.
    ux: {
      users:
        "Des élèves du primaire qui apprennent à écrire en français, et les enseignants qui corrigent leurs travaux.",
      methods: [
        {
          phase: "Discover",
          name: "Entretiens avec des enseignants et observation en classe",
          body: "Observer comment les enseignants corrigent les copies et comment les élèves réagissent à l’encre rouge, pour voir où l’apprentissage se perd.",
        },
        {
          phase: "Define",
          name: "Personas et objectifs d’apprentissage",
          body: "Un persona élève, un persona enseignant et un seul objectif : l’élève doit trouver la correction, pas la recevoir.",
        },
        {
          phase: "Design",
          name: "Prototypes basse fidélité et gamification",
          body: "Prototypes papier et Figma de la loupe, des indices et de l’étoile en récompense, adaptés aux jeunes lecteurs.",
        },
        {
          phase: "Validate",
          name: "Tests d’utilisabilité avec des élèves",
          body: "Tests en classe avec des enfants : trouvent-ils l’erreur, comprennent-ils l’indice, la corrigent-ils sans aide ?",
        },
      ],
      principles: [
        "Guider, sans jamais donner la réponse",
        "Récompenser l’effort, pas la perfection du premier coup",
        "Lisible et utilisable par un enfant de 7 ans",
      ],
    },
    approach: [
      {
        title: "Signaler, pas corriger",
        body: "L’élève voit où sont les fautes, comprend pourquoi et les corrige seul. Une étoile récompense un texte entièrement corrigé.",
      },
      {
        title: "Ludique, mais sérieux",
        body: "Une chouette mascotte et des étoiles pour les enfants, et un vrai gain de temps pour les enseignants.",
      },
    ],
    results: [
      { value: "200", label: "élèves l’utilisent" },
      { value: "60 %", label: "des erreurs signalées corrigées par les élèves" },
      { value: "84,5 %", label: "des fautes signalées sont de vraies fautes" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Azure Vision", "Gemini"],
  },
  {
    slug: "plusgrade",
    name: "Plusgrade",
    tagline: "Du frontend à grande échelle pour les surclassements de voyage.",
    summary:
      "Travail frontend de niveau staff sur la plateforme de surclassement et de vente additionnelle utilisée par les compagnies aériennes et les entreprises du voyage : expérimentation, micro-frontends et design system multimarque.",
    role: "Staff Software Developer",
    year: "2023 —",
    object: "pass",
    hint: "La variante A gagne le test",
    cover: {
      src: "/assets/projects/plusgrade/cover.webp",
      alt: "Page d’offre de surclassement Plusgrade pour un vol Aeromexico, avec les offres par cabine et un curseur pour fixer l’enchère. Les détails de réservation sont fictifs.",
    },
    problem:
      "Une seule plateforme sert de nombreuses marques du voyage. Elle devait rapporter plus par visite, se charger vite sur toute connexion et rester cohérente à travers des dizaines de thèmes et de langues.",
    ux: {
      users:
        "Des voyageurs qui décident en quelques secondes d’acheter ou non un surclassement, sur tout appareil et toute connexion, sous des dizaines de marques aériennes.",
      methods: [
        {
          phase: "Discover",
          name: "Analyse de l’entonnoir",
          body: "Analytics et données de session pour repérer où les voyageurs quittent le parcours de surclassement.",
        },
        {
          phase: "Define",
          name: "Backlog d’hypothèses",
          body: "Chaque idée formulée comme une hypothèse testable avec une métrique, priorisée selon l’impact attendu et l’effort.",
        },
        {
          phase: "Design",
          name: "Design tokens avec l’équipe UX",
          body: "En binôme avec les designers pour traduire le système multimarque en tokens, afin que chaque marque ait les mêmes composants accessibles.",
        },
        {
          phase: "Validate",
          name: "Tests A/B",
          body: "25+ expériences par trimestre, livrées derrière des feature flags et mesurées sur le revenu avant d’être déployées.",
        },
      ],
      principles: [
        "Les données décident, pas les opinions",
        "Accessible dans chaque thème et chaque langue",
        "La vitesse est une fonctionnalité : rapide sur toute connexion",
      ],
    },
    approach: [
      {
        title: "Expérimentation",
        body: "Pilotage de la stratégie de tests A/B : 25+ expériences par trimestre, de l’hypothèse au résultat mesuré.",
      },
      {
        title: "Performance",
        body: "Refonte d’un site e-commerce de voyage sur une architecture micro-frontends.",
      },
      {
        title: "Design system",
        body: "90+ thèmes, plusieurs langues, 10+ produits et 100+ composants accessibles et testés, migrés vers des design tokens avec l’équipe UX.",
      },
    ],
    results: [
      { value: "1,3 M$", label: "de revenus supplémentaires au T1 2026 grâce aux expériences" },
      { value: "15 s → 3 s", label: "de temps de chargement après la refonte micro-frontends" },
      { value: "25+", label: "expériences par trimestre" },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Micro-frontends", "MUI", "Storybook"],
  },
  {
    slug: "learn-frontend",
    name: "Learn Frontend",
    tagline: "Pas apprendre à coder : apprendre à mieux coder.",
    summary:
      "Une plateforme d’apprentissage gratuite qui rassemble des années de bonnes pratiques frontend sur la qualité du code, l’ingénierie, l’UX et la productivité.",
    role: "Créateur · Formation",
    // TODO: confirm the start year, stack and numbers.
    year: "2024 —",
    url: "https://learn.interaction-dynamics.io",
    cover: {
      src: "/assets/projects/learn-frontend/cover.webp",
      alt: "Page d’accueil de Learn Frontend avec le chapitre Getting started et la navigation du cours.",
    },
    problem:
      "Les cours enseignent les bases, puis s’arrêtent. Les développeurs qui livrent déjà du code ont peu d’endroits où apprendre les pratiques qui font durer un code.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Des développeurs qui livrent déjà du code et veulent progresser en qualité du code, en pratiques d’ingénierie et en UX.",
      methods: [
        {
          phase: "Discover",
          name: "Retours de mentorat",
          body: "Les questions que juniors et seniors posaient le plus souvent en revue de code et en séance de mentorat, rassemblées.",
        },
        {
          phase: "Define",
          name: "Architecture du contenu",
          body: "Les sujets regroupés en quatre parcours, pour trouver une pratique sans lire un cours entier.",
        },
        {
          phase: "Design",
          name: "Gabarit de page pensé comme une référence",
          body: "Un gabarit par sujet : la recommandation d’abord, puis le pourquoi, puis des exemples, pour que chaque page se suffise à elle-même.",
        },
        {
          phase: "Validate",
          name: "Retours des lecteurs",
          body: "Des issues GitHub sur chaque page transforment les questions des lecteurs en réécritures.",
        },
      ],
      principles: [
        "Une seule façon recommandée, pas toutes les options",
        "Lisible en une minute, approfondi quand il le faut",
        "Gratuit et ouvert à tous",
      ],
    },
    approach: [
      {
        title: "Choisi et assumé",
        body: "Une seule façon recommandée par sujet plutôt que toutes les options, pour que le lecteur puisse l’appliquer tout de suite.",
      },
      {
        title: "Au-delà des bases",
        body: "Les juniors apprennent beaucoup, les seniors glanent quelques idées : chaque page se suffit à elle-même et sert de référence.",
      },
    ],
    results: [
      { value: "24", label: "pages de bonnes pratiques réparties en 4 parcours" },
      { value: "13 k+", label: "mots de conseils choisis, en accès libre" },
      { value: "100", label: "aux scores Lighthouse d’accessibilité et de SEO" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Technical writing"],
  },
  {
    slug: "clement-friedrich",
    name: "Clément Friedrich",
    tagline: "Une filmographie qui laisse parler les films.",
    summary:
      "Portfolio du réalisateur Clément Friedrich : tous ses courts métrages de 2016 à aujourd’hui, du drame au documentaire expérimental, à regarder en un clic.",
    // TODO: confirm the role.
    role: "Design et ingénierie",
    // TODO: confirm the year.
    year: "2025",
    url: "https://clementfriedrich.com",
    cover: {
      src: "/assets/projects/clement-friedrich/cover.webp",
      alt: "Filmographie de Clément Friedrich : une grille de courts métrages, chacun avec un photogramme, son titre, son année, ses coréalisateurs, ses genres et un pitch d’une ligne.",
    },
    problem:
      "Les films d’un réalisateur sont éparpillés entre Vimeo, IMDb et Instagram. Programmateurs de festivals et producteurs ont besoin d’un seul endroit pour découvrir l’œuvre, regarder un film et prendre contact.",
    approach: [
      {
        title: "Les films d’abord",
        body: "La page d’accueil est la filmographie : un photogramme, l’année, les coréalisateurs, les genres et un pitch d’une ligne par film, pour que l’œuvre se voie avant la biographie.",
      },
      {
        title: "Regarder sans quitter le site",
        body: "Chaque film s’ouvre en plein écran dans une boîte de dialogue accessible avec le lecteur Vimeo : on passe d’un photogramme au film en un clic.",
      },
      {
        title: "Géré par le réalisateur",
        body: "Films, photogrammes et textes vivent dans Sanity : un nouveau film est mis en ligne sans développeur, et Next.js sert les images redimensionnées pour chaque écran.",
      },
    ],
    results: [
      { value: "7", label: "courts métrages, de 2016 à 2025" },
      { value: "72 min", label: "de films, à un clic de chaque photogramme" },
      { value: "100", label: "au score Lighthouse sur ordinateur, dans les 4 catégories" },
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Sanity", "Vimeo", "Vercel"],
  },
];
