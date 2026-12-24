export type Audience = "hire" | "build" | "follow";

export type SectionId =
  | "impact"
  | "projects"
  | "experience"
  | "services"
  | "skills"
  | "writing"
  | "follow"
  | "contact";

export type SocialId = "github" | "linkedin" | "x" | "medium" | "devto" | "youtube" | "instagram";

export type Link = { label: string; href: string };

export type ProjectObject = "tiles" | "loupe" | "pass";

/** Steps of the UX process, in order: research, framing, design, then validation. */
export type UxPhase = "Discover" | "Define" | "Design" | "Validate";

export type UxDesign = {
  /** Who the product is for and what they need, in one or two sentences. */
  users: string;
  /** Methods used at each phase; phases without a method are left out of the timeline. */
  methods: { phase: UxPhase; name: string; body: string }[];
  /** Design principles that came out of the research and guided every decision. */
  principles: string[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  role: string;
  year: string;
  url?: string;
  /** Public source code, for open-source projects. */
  repo?: string;
  /** Screenshot of the product, under /public/assets/projects/{slug}/. */
  cover?: { src: string; alt: string };
  /** 3D object built on the landing page. Projects without one only appear on /projects. */
  object?: ProjectObject;
  /** One-line hint under the project window, describing what the 3D object does. */
  hint?: string;
  problem: string;
  /** Why the project exists and how it got where it is, one paragraph per item. */
  motivation?: string[];
  /** UX design work: users, methodology and principles. */
  ux?: UxDesign;
  approach: { title: string; body: string }[];
  /** Product screenshots under /public/assets/projects/{slug}/, shown as a grid of phone screens. */
  screens?: { src: string; alt: string; caption: string; width: number; height: number }[];
  /** How it was built: architecture, technical choices and their reasons. */
  build?: { title: string; body: string }[];
  /** What a client gets if they want a similar product, in their terms rather than the stack's. */
  benefits?: { title: string; body: string }[];
  results: { value: string; label: string }[];
  stack: string[];
};

export type SkillGroup = "Frontend" | "Craft" | "Product" | "Community";

export type Skill = {
  id: string;
  name: string;
  group: SkillGroup;
  level: 1 | 2 | 3;
  /** Libraries, tools and sub-skills used day to day. */
  stack: string[];
  /** Each proof links to the project, article or talk that backs the skill. */
  proofs: { label: string; href?: string }[];
  /** Position on the star map, in percent of the map box. */
  x: number;
  y: number;
  links: string[];
};

export type Article = {
  title: string;
  series: string;
  year: number;
  href: string;
  /** Shown on the landing page; every article is listed on /blog. */
  featured?: boolean;
  /** Path under /public, e.g. "/assets/articles/code-review.webp". */
  thumbnail?: string;
};

export type Talk = {
  title: string;
  event: string;
  year?: number;
  href?: string;
  /** Path under /public, e.g. "/assets/talks/solid-react-confoo-2025.webp". */
  thumbnail?: string;
};
