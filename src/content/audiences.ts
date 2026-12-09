import type { Localized } from "@/i18n/config";
import type { Audience, SectionId } from "./types";

export const AUDIENCES: Audience[] = ["hire", "build", "follow"];

export function parseAudience(value: string | string[] | undefined): Audience {
  return value === "build" || value === "follow" ? value : "hire";
}

/** Section order per audience: the landing page tells a different story to each. */
export const audienceSections: Record<Audience, SectionId[]> = {
  hire: ["impact", "projects", "experience", "skills", "writing", "services", "follow", "contact"],
  build: ["projects", "services", "impact", "experience", "skills", "writing", "follow", "contact"],
  follow: [
    "follow",
    "writing",
    "projects",
    "skills",
    "impact",
    "experience",
    "services",
    "contact",
  ],
};

export type AudienceCopy = {
  /** Word in the hero switch: `hire · freelance · learn`. */
  short: string;
  /** Longer label, used in the ⌘K palette. */
  title: string;
  description: string;
  pitch: string;
};

export const audiences: Localized<Record<Audience, AudienceCopy>> = {
  en: {
    hire: {
      short: "hire",
      title: "I'm hiring",
      description: "Impact, experience and CV",
      pitch: "Staff Frontend Engineer. I turn code into products people love.",
    },
    build: {
      short: "freelance",
      title: "I have a project",
      description: "Services, process and case studies",
      pitch: "AI-boosted frontend developer. I build your frontend to scale.",
    },
    follow: {
      short: "learn",
      title: "I want to learn",
      description: "Articles, talks and videos",
      pitch: "Code craft, design systems and dark-theme tech, in articles, talks and videos.",
    },
  },
  fr: {
    hire: {
      short: "recruter",
      title: "Je recrute",
      description: "Impact, expérience et CV",
      pitch: "Staff Frontend Engineer. Je transforme le code en produits que les gens adorent.",
    },
    build: {
      short: "freelance",
      title: "J’ai un projet",
      description: "Services, démarche et études de cas",
      pitch:
        "Développeur frontend boosté à l’IA. Je construis votre frontend pour qu’il passe à l’échelle.",
    },
    follow: {
      short: "apprendre",
      title: "Je veux apprendre",
      description: "Articles, conférences et vidéos",
      pitch:
        "Craft du code, design systems et tech en thème sombre, en articles, conférences et vidéos.",
    },
  },
};

/** Names shown in the bottom bar and the ⌘K palette. */
export const sectionNames: Localized<Record<SectionId, string>> = {
  en: {
    impact: "impact",
    projects: "projects",
    experience: "experience",
    services: "work with me",
    skills: "skills",
    writing: "talks & writing",
    follow: "follow",
    contact: "contact",
  },
  fr: {
    impact: "impact",
    projects: "projets",
    experience: "expérience",
    services: "travailler ensemble",
    skills: "compétences",
    writing: "conférences et articles",
    follow: "suivre",
    contact: "contact",
  },
};
