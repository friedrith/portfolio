import type { Localized } from "@/i18n/config";

export type Stat = {
  value: number;
  prefix: string;
  suffix: string;
  decimals: number;
  label: string;
};

export const stats: Localized<Stat[]> = {
  en: [
    {
      value: 1.3,
      prefix: "$",
      suffix: "M",
      decimals: 1,
      label: "extra revenue in Q1 2026 from an A/B program running 25+ experiments per quarter",
    },
    {
      value: 3,
      prefix: "15s → ",
      suffix: "s",
      decimals: 0,
      label: "load time after rebuilding an e-commerce travel site on micro-frontends",
    },
    {
      value: 100,
      prefix: "",
      suffix: "+",
      decimals: 0,
      label: "accessible components in a design system with 90+ themes across 10+ products",
    },
    {
      value: 130,
      prefix: "",
      suffix: "+",
      decimals: 0,
      label: "developers trained, and 15+ recruited",
    },
  ],
  fr: [
    {
      value: 1.3,
      prefix: "",
      suffix: " M$",
      decimals: 1,
      label:
        "de revenus supplémentaires au T1 2026, grâce à un programme A/B de plus de 25 expériences par trimestre",
    },
    {
      value: 3,
      prefix: "15 s → ",
      suffix: " s",
      decimals: 0,
      label: "de chargement après la refonte d’un site de voyage e-commerce en micro-frontends",
    },
    {
      value: 100,
      prefix: "",
      suffix: "+",
      decimals: 0,
      label:
        "composants accessibles dans un design system de plus de 90 thèmes pour plus de 10 produits",
    },
    {
      value: 130,
      prefix: "",
      suffix: "+",
      decimals: 0,
      label: "développeurs formés, et plus de 15 recrutés",
    },
  ],
};
