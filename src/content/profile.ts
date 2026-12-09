import type { Localized } from "@/i18n/config";

// Items marked TODO are placeholders waiting for real content.

export const SITE_URL = "https://thibaultfriedrich.io";

const shared = {
  name: "Thibault Friedrich",
  firstName: "Thibault",
  lastName: "Friedrich",
  // TODO: confirm the public contact address.
  email: "thibault.friedrich@interaction-dynamics.io",
  portrait: "/assets/portrait.webp" as string | null,
  // TODO: drop the PDF in /public/assets/.
  cv: "/assets/thibault-friedrich-cv.pdf",
  // TODO: booking link for freelance calls (Cal.com, Calendly...).
  booking: "/#contact",
};

export type Profile = typeof shared & {
  role: string;
  tagline: string;
  description: string;
  location: string;
};

export const profile: Localized<Profile> = {
  en: {
    ...shared,
    role: "Staff Software Developer",
    tagline: "AI-boosted frontend developer — I build your frontend to scale.",
    description:
      "Staff Frontend Engineer in Montreal with 10+ years of experience. Design systems, micro-frontends, experimentation and code craftsmanship.",
    location: "Montreal, Canada",
  },
  fr: {
    ...shared,
    role: "Staff Software Developer",
    tagline:
      "Développeur frontend boosté à l’IA — je construis votre frontend pour qu’il passe à l’échelle.",
    description:
      "Staff Frontend Engineer à Montréal, plus de 10 ans d’expérience. Design systems, micro-frontends, expérimentation et craftsmanship.",
    location: "Montréal, Canada",
  },
};
