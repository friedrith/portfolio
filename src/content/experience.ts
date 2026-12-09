import type { Localized } from "@/i18n/config";

export type Role = {
  company: string;
  role: string;
  period: string;
  place: string;
  summary: string;
  current?: boolean;
};

export const experience: Localized<Role[]> = {
  en: [
    {
      company: "Plusgrade",
      role: "Staff Software Developer",
      period: "2025 — now",
      place: "Montreal",
      summary:
        "A/B experimentation (~$1.3M in Q1 2026), micro-frontend rebuild (15s → 3s), 90+ theme design system, 10+ hires.",
      current: true,
    },
    {
      company: "Interaction Dynamics",
      role: "Founder",
      period: "2023 — now",
      place: "Canada",
      summary: "A collective of developers and designers building digital products.",
      current: true,
    },
    {
      company: "Plusgrade",
      role: "Senior Frontend Developer",
      period: "2023 — 2024",
      place: "Montreal",
      summary: "Design system with 10+ themes and the first micro-frontend architecture.",
    },
    {
      company: "Independent",
      role: "Tech Lead Web Developer",
      period: "2017 — 2023",
      place: "France & Canada",
      summary: "Ontology editor rewrite (80% of 11k lines), offline PWA, 100+ page UX redesign.",
    },
    {
      company: "Pollen Metrology",
      role: "Team Lead Frontend & UX",
      period: "2017 — 2019",
      place: "Grenoble",
      summary: "Qt → web migration, team of 6–8, craftsmanship practices and design workshops.",
    },
    {
      company: "Elqui",
      role: "Cofounder & CTO",
      period: "2014 — 2017",
      place: "Grenoble",
      summary: "Offline WiFi hotspot with file sharing; raised €250k.",
    },
  ],
  fr: [
    {
      company: "Plusgrade",
      role: "Staff Software Developer",
      period: "2025 — auj.",
      place: "Montréal",
      summary:
        "Expérimentation A/B (~1,3 M$ au T1 2026), refonte en micro-frontends (15 s → 3 s), design system de plus de 90 thèmes, plus de 10 recrutements.",
      current: true,
    },
    {
      company: "Interaction Dynamics",
      role: "Fondateur",
      period: "2023 — auj.",
      place: "Canada",
      summary:
        "Un collectif de développeurs et de designers qui construisent des produits numériques.",
      current: true,
    },
    {
      company: "Plusgrade",
      role: "Senior Frontend Developer",
      period: "2023 — 2024",
      place: "Montréal",
      summary: "Design system de plus de 10 thèmes et première architecture micro-frontends.",
    },
    {
      company: "Indépendant",
      role: "Tech Lead développeur web",
      period: "2017 — 2023",
      place: "France et Canada",
      summary:
        "Réécriture d’un éditeur d’ontologies (80 % de 11 000 lignes), PWA hors ligne, refonte UX de plus de 100 pages.",
    },
    {
      company: "Pollen Metrology",
      role: "Team Lead Frontend et UX",
      period: "2017 — 2019",
      place: "Grenoble",
      summary:
        "Migration de Qt vers le web, équipe de 6 à 8 personnes, pratiques de craftsmanship et ateliers de design.",
    },
    {
      company: "Elqui",
      role: "Cofondateur et CTO",
      period: "2014 — 2017",
      place: "Grenoble",
      summary: "Hotspot WiFi hors ligne avec partage de fichiers ; 250 k€ levés.",
    },
  ],
};
