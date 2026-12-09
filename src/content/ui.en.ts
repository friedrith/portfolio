import type { SkillGroup, UxPhase } from "./types";

/** Interface copy: headings, buttons, labels. `ui.fr.ts` must have the same shape. */
export const uiEn = {
  meta: {
    skipToContent: "Skip to content",
    opensInNewTab: "(opens in a new tab)",
    socials: "Socials",
    stack: "Stack",
    level: (level: number) => `Level ${level} of 3`,
  },
  header: {
    home: "Thibault Friedrich, home",
    main: "Main",
    projects: "Projects",
    skills: "Skills",
    blog: "Writing & Talks",
    contact: "Contact",
    language: "Language",
  },
  bottomBar: {
    hero: "drag to throw · scroll to fly",
    pages: { projects: "projects", skills: "skills", blog: "writing & talks" } as Record<
      string,
      string
    >,
  },
  palette: {
    label: "Command palette",
    search: "Search commands",
    placeholder: "Search projects, pages, actions…",
    empty: "No results",
    groups: {
      navigate: "Navigate",
      projects: "Projects",
      audience: "View the site as",
      actions: "Actions",
      language: "Language",
      socials: "Socials",
    },
    home: "Home",
    projects: "Projects",
    allProjects: "All projects",
    experience: "Experience",
    skills: "Skills star map",
    blog: "Writing & talks",
    contact: "Contact",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    downloadCv: "Download CV",
    open: (name: string) => `Open ${name}`,
  },
  hero: {
    audienceQuestion: "what brings you here?",
    portraitPlaceholder: "Portrait placeholder",
  },
  impact: {
    label: "Impact",
    title: "Numbers, not adjectives.",
    subtitle: "What the work changed for the products and the teams behind them.",
  },
  projects: {
    label: "Projects",
    title: "Code becomes product.",
    subtitle:
      "Keep scrolling: every project starts as a handful of keystrokes and ends as something real.",
    visit: "Visit",
    caseStudy: "Case study",
    caseStudyOf: (name: string) => `Case study: ${name}`,
    all: (count: number) => `All ${count} projects`,
  },
  experience: {
    label: "Experience",
    title: "12 years, from cofounder to staff engineer.",
    subtitle: "Startups, scale-ups and freelance: always on the frontend, always close to users.",
    downloadCv: "Download CV",
    window: "Experience",
    roles: (count: number) => `${count} roles`,
    now: "NOW",
  },
  services: {
    label: "Work with me",
    title: "From first keystroke to shipped product.",
    subtitle: "Freelance missions for teams who care about UX, performance and code that lasts.",
    bookCall: "Book a call",
    process: "Process",
  },
  skills: {
    label: "Skills",
    title: "A star map, not a progress bar.",
    subtitle: "Hover a star to preview it, click to pin it and follow its proof to the work.",
    exploreMap: "Explore the full map",
  },
  skillsMap: {
    list: "Skills",
    hint: "Hover to preview · click to pin",
    star: (name: string, level: number) => `${name}, level ${level} of 3`,
    details: (name: string) => `${name} details`,
    pinned: "PINNED",
    stack: "Stack",
    proof: "Proof",
    groups: {
      Frontend: "Frontend",
      Craft: "Craft",
      Product: "Product",
      Community: "Community",
    } satisfies Record<SkillGroup, string>,
  },
  writing: {
    label: "Talks & writing",
    title: "On stage and in writing.",
    subtitle:
      "Talks at ConFoo and /dev/mtl, and ~30 articles on code craftsmanship, design systems, TypeScript and UX.",
    all: "All articles & talks",
  },
  follow: {
    label: "Follow",
    title: "There's a channel for that.",
    subtitle:
      "Code craft on Medium and Dev.to, open source on GitHub, and dark-theme tech on video.",
    comingSoon: "Coming soon",
  },
  contact: {
    label: "Contact",
    title: "Let's build.",
    body: "A role, a mission or a collaboration. Press the key, or write to me directly.",
    cta: "Start a conversation",
    builtWith: "Built with Next.js, React Three Fiber, Rapier & GSAP. Every key is real code.",
  },
  projectsPage: {
    title: "Projects",
    description:
      "Open-source tools, products and client work: design systems, developer tooling, education and frontend at scale.",
    heading: "Everything I've built.",
    subtitle: "Open-source tools, products and client work, each with its case study.",
  },
  projectPage: {
    all: "All projects",
    next: "Next project",
    chapters: {
      problem: "Problem",
      why: "Why",
      ux: "UX design",
      approach: "Approach",
      screens: "Screens",
      build: "How it's built",
      benefits: "For a similar product",
      results: "Results",
      stack: "Stack",
    },
    users: "Users",
    methodology: "Methodology",
    principles: "Design principles",
    phases: {
      Discover: "Discover",
      Define: "Define",
      Design: "Design",
      Validate: "Validate",
    } satisfies Record<UxPhase, string>,
  },
  blogPage: {
    title: "Writing & talks",
    description:
      "Articles on code craftsmanship, design systems and UX, and the talks behind them.",
    heading: "Notes on craft.",
    subtitle: "Talks at ConFoo and /dev/mtl, and articles from Medium and Dev.to.",
    talks: "Talks",
    articles: "Articles",
  },
  skillsPage: {
    title: "Skills",
    description:
      "Frontend, craft, product and community skills, each backed by a project, article or talk.",
    heading: "Every star is backed by proof.",
    subtitle:
      "Hover or tab through the constellation, click a star to pin it, then follow its proof to the work.",
    all: "All skills",
  },
};

export type Ui = typeof uiEn;
