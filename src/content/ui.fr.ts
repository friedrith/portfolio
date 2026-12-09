import type { Ui } from "./ui.en";

/** French interface copy, same shape as `ui.en.ts`. */
export const uiFr: Ui = {
  meta: {
    skipToContent: "Aller au contenu",
    opensInNewTab: "(s’ouvre dans un nouvel onglet)",
    socials: "Réseaux",
    stack: "Stack",
    level: (level: number) => `Niveau ${level} sur 3`,
  },
  header: {
    home: "Thibault Friedrich, accueil",
    main: "Principale",
    projects: "Projets",
    skills: "Compétences",
    blog: "Articles et conférences",
    contact: "Contact",
    language: "Langue",
  },
  bottomBar: {
    hero: "glissez pour lancer · défilez pour voler",
    pages: { projects: "projets", skills: "compétences", blog: "articles et conférences" },
  },
  palette: {
    label: "Palette de commandes",
    search: "Rechercher une commande",
    placeholder: "Rechercher un projet, une page, une action…",
    empty: "Aucun résultat",
    groups: {
      navigate: "Naviguer",
      projects: "Projets",
      audience: "Voir le site en tant que",
      actions: "Actions",
      language: "Langue",
      socials: "Réseaux",
    },
    home: "Accueil",
    projects: "Projets",
    allProjects: "Tous les projets",
    experience: "Expérience",
    skills: "Carte des compétences",
    blog: "Articles et conférences",
    contact: "Contact",
    copyEmail: "Copier l’adresse e-mail",
    emailCopied: "Adresse copiée",
    downloadCv: "Télécharger le CV",
    open: (name: string) => `Ouvrir ${name}`,
  },
  hero: {
    audienceQuestion: "qu’est-ce qui vous amène ?",
    portraitPlaceholder: "Emplacement du portrait",
  },
  impact: {
    label: "Impact",
    title: "Des chiffres, pas des adjectifs.",
    subtitle: "Ce que le travail a changé pour les produits et les équipes derrière eux.",
  },
  projects: {
    label: "Projets",
    title: "Le code devient produit.",
    subtitle:
      "Continuez à défiler : chaque projet commence par quelques frappes au clavier et finit en produit bien réel.",
    visit: "Visiter",
    caseStudy: "Étude de cas",
    caseStudyOf: (name: string) => `Étude de cas : ${name}`,
    all: (count: number) => `Les ${count} projets`,
  },
  experience: {
    label: "Expérience",
    title: "12 ans, de cofondateur à staff engineer.",
    subtitle:
      "Startups, scale-ups et freelance : toujours sur le frontend, toujours proche des utilisateurs.",
    downloadCv: "Télécharger le CV",
    window: "Expérience",
    roles: (count: number) => `${count} postes`,
    now: "ACTUEL",
  },
  services: {
    label: "Travailler ensemble",
    title: "De la première frappe au produit livré.",
    subtitle:
      "Des missions freelance pour les équipes qui tiennent à l’UX, à la performance et à un code qui dure.",
    bookCall: "Réserver un appel",
    process: "Démarche",
  },
  skills: {
    label: "Compétences",
    title: "Une carte du ciel, pas une barre de progression.",
    subtitle:
      "Survolez une étoile pour l’aperçu, cliquez pour l’épingler et suivez sa preuve jusqu’au travail.",
    exploreMap: "Explorer la carte complète",
  },
  skillsMap: {
    list: "Compétences",
    hint: "Survolez pour l’aperçu · cliquez pour épingler",
    star: (name: string, level: number) => `${name}, niveau ${level} sur 3`,
    details: (name: string) => `Détails : ${name}`,
    pinned: "ÉPINGLÉ",
    stack: "Stack",
    proof: "Preuves",
    groups: {
      Frontend: "Frontend",
      Craft: "Savoir-faire",
      Product: "Produit",
      Community: "Communauté",
    },
  },
  writing: {
    label: "Conférences et articles",
    title: "Sur scène et à l’écrit.",
    subtitle:
      "Des conférences à ConFoo et /dev/mtl, et une trentaine d’articles (en anglais) sur le craftsmanship, les design systems, TypeScript et l’UX.",
    all: "Tous les articles et conférences",
  },
  follow: {
    label: "Suivre",
    title: "Il y a une chaîne pour ça.",
    subtitle:
      "Le craft du code sur Medium et Dev.to, l’open source sur GitHub, et la tech en thème sombre en vidéo.",
    comingSoon: "Bientôt",
  },
  contact: {
    label: "Contact",
    title: "Construisons.",
    body: "Un poste, une mission ou une collaboration. Appuyez sur la touche, ou écrivez-moi directement.",
    cta: "Démarrer la conversation",
    builtWith:
      "Fait avec Next.js, React Three Fiber, Rapier et GSAP. Chaque touche est du vrai code.",
  },
  projectsPage: {
    title: "Projets",
    description:
      "Outils open source, produits et projets clients : design systems, outils pour développeurs, éducation et frontend à grande échelle.",
    heading: "Tout ce que j’ai construit.",
    subtitle: "Outils open source, produits et projets clients, chacun avec son étude de cas.",
  },
  projectPage: {
    all: "Tous les projets",
    next: "Projet suivant",
    chapters: {
      problem: "Problème",
      why: "Pourquoi",
      ux: "Design UX",
      approach: "Approche",
      screens: "Écrans",
      build: "Sous le capot",
      benefits: "Pour un produit similaire",
      results: "Résultats",
      stack: "Stack",
    },
    users: "Utilisateurs",
    methodology: "Méthodologie",
    principles: "Principes de design",
    phases: {
      Discover: "Découvrir",
      Define: "Définir",
      Design: "Concevoir",
      Validate: "Valider",
    },
  },
  blogPage: {
    title: "Articles et conférences",
    description:
      "Des articles sur le craftsmanship, les design systems et l’UX, et les conférences qui vont avec.",
    heading: "Notes de métier.",
    subtitle:
      "Conférences à ConFoo et /dev/mtl, et articles publiés sur Medium et Dev.to, en anglais.",
    talks: "Conférences",
    articles: "Articles",
  },
  skillsPage: {
    title: "Compétences",
    description:
      "Compétences frontend, savoir-faire, produit et communauté, chacune appuyée par un projet, un article ou une conférence.",
    heading: "Chaque étoile a sa preuve.",
    subtitle:
      "Survolez la constellation ou parcourez-la au clavier, cliquez sur une étoile pour l’épingler, puis suivez sa preuve jusqu’au travail.",
    all: "Toutes les compétences",
  },
};
