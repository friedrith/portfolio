import type { Localized } from "@/i18n/config";
import type { SocialId } from "./types";

export type Channel = {
  id: SocialId;
  name: string;
  handle: string;
  description: Localized<string>;
  href: string;
};

// TODO: real handle and link once the channel launches.
export const featuredChannel: Channel = {
  id: "youtube",
  name: "Dark Theme Tech",
  handle: "YouTube · Instagram · TikTok",
  description: {
    en: "Tech EDC, travel EDC and smart desks — curated, beautiful, all in dark.",
    fr: "EDC tech, EDC voyage et bureaux connectés — choisis avec soin, beaux, tout en sombre.",
  },
  href: "#",
};

export const channels: Channel[] = [
  {
    id: "medium",
    name: "Medium",
    handle: "@thibault-friedrich",
    description: {
      en: "Monthly articles on code craft, design systems and UX.",
      fr: "Des articles chaque mois sur le craft du code, les design systems et l’UX (en anglais).",
    },
    href: "https://medium.com/@thibault-friedrich",
  },
  {
    id: "devto",
    name: "Dev.to",
    handle: "friedrith",
    description: {
      en: "The same articles, for the dev.to community.",
      fr: "Les mêmes articles, pour la communauté dev.to.",
    },
    href: "https://dev.to/friedrith",
  },
  {
    id: "github",
    name: "GitHub",
    handle: "friedrith",
    description: {
      en: "Design System Hub and other open-source work.",
      fr: "Design System Hub et d’autres projets open source.",
    },
    href: "https://github.com/friedrith",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "thibault-friedrich",
    description: {
      en: "Career updates and frontend leadership.",
      fr: "Actualités de carrière et leadership frontend.",
    },
    href: "https://www.linkedin.com/in/thibault-friedrich/",
  },
  {
    id: "x",
    name: "X",
    handle: "@R_Thibault_Oliw",
    description: {
      en: "Short takes on frontend and tooling.",
      fr: "Des avis courts sur le frontend et l’outillage.",
    },
    href: "https://x.com/R_Thibault_Oliw",
  },
  {
    id: "instagram",
    name: "Instagram",
    // TODO: real handle.
    handle: "Dark Theme Tech",
    description: {
      en: "Desk setups and EDC flat lays.",
      fr: "Setups de bureau et flat lays EDC.",
    },
    href: "#",
  },
];
