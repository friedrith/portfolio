import type { Talk } from "./types";

const GITHUB = "https://github.com/friedrith";

export const talks: Talk[] = [
  {
    title: "React Patterns to maintain a scalable design system",
    event: "ConFoo",
    year: 2026,
    href: `${GITHUB}/pragmatic-design-system/tree/2026-confoo`,
    thumbnail: "/assets/talks/react-patterns-confoo-2026.webp",
  },
  {
    title: "SOLID patterns for React components",
    event: "ConFoo",
    year: 2025,
    href: `${GITHUB}/react-composition`,
    thumbnail: "/assets/talks/solid-react-confoo-2025.webp",
  },
  {
    title: "Custom ESLint rules with ASTs",
    event: "ConFoo",
    year: 2025,
    href: `${GITHUB}/abstract-syntax-tree`,
    thumbnail: "/assets/talks/custom-eslint-rules-confoo-2025.webp",
  },
  {
    title: "A pragmatic approach to design systems",
    event: "/dev/mtl",
    year: 2025,
    href: `${GITHUB}/pragmatic-design-system/tree/2025-dev-mtl`,
    thumbnail: "/assets/talks/pragmatic-design-system-dev-mtl-2025.webp",
  },
];
