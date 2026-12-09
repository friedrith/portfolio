import type { Localized } from "@/i18n/config";

export type Service = { title: string; body: string };
export type ProcessStep = { title: string; body: string; outcome: string };

export const services: Localized<Service[]> = {
  en: [
    {
      title: "Product frontends",
      body: "Web apps and sites in React and Next.js, fast and accessible from day one.",
    },
    {
      title: "Design systems",
      body: "Tokens, themes and component libraries your designers and developers both trust.",
    },
    {
      title: "Frontend architecture",
      body: "Micro-frontends, monorepos, performance and quality gates for teams that grow.",
    },
    {
      title: "Experimentation",
      body: "A/B testing foundations that turn product ideas into measured revenue.",
    },
  ],
  fr: [
    {
      title: "Frontends produit",
      body: "Applications et sites web en React et Next.js, rapides et accessibles dès le premier jour.",
    },
    {
      title: "Design systems",
      body: "Tokens, thèmes et bibliothèques de composants auxquels vos designers et vos développeurs font confiance.",
    },
    {
      title: "Architecture frontend",
      body: "Micro-frontends, monorepos, performance et garde-fous qualité pour les équipes qui grandissent.",
    },
    {
      title: "Expérimentation",
      body: "Des bases d’A/B testing qui transforment les idées produit en revenus mesurés.",
    },
  ],
};

export const processSteps: Localized<ProcessStep[]> = {
  en: [
    {
      title: "Discover",
      body: "A call and a short workshop to understand your users, goals and constraints.",
      outcome: "A scoped plan and an estimate",
    },
    {
      title: "Prototype",
      body: "Clickable prototypes and technical spikes that test the riskiest ideas before production code.",
      outcome: "Validated direction, no surprises",
    },
    {
      title: "Build",
      body: "The production frontend in small, reviewed increments: accessible, tested and documented.",
      outcome: "Weekly deploys you can try",
    },
    {
      title: "Measure",
      body: "Analytics, Core Web Vitals and A/B tests to prove the impact of what shipped.",
      outcome: "Numbers and a roadmap for what's next",
    },
  ],
  fr: [
    {
      title: "Découvrir",
      body: "Un appel et un court atelier pour comprendre vos utilisateurs, vos objectifs et vos contraintes.",
      outcome: "Un plan cadré et une estimation",
    },
    {
      title: "Prototyper",
      body: "Des prototypes cliquables et des spikes techniques qui testent les idées les plus risquées avant le code de production.",
      outcome: "Une direction validée, sans surprise",
    },
    {
      title: "Construire",
      body: "Le frontend de production par petits incréments relus : accessible, testé et documenté.",
      outcome: "Des déploiements hebdomadaires à essayer",
    },
    {
      title: "Mesurer",
      body: "Analytics, Core Web Vitals et tests A/B pour prouver l’impact de ce qui a été livré.",
      outcome: "Des chiffres et une feuille de route pour la suite",
    },
  ],
};
