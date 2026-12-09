import type { Localized } from "@/i18n/config";
import { projectsFr } from "./projects.fr";
import type { Project } from "./types";

/** Size of the iPhone screenshots, in pixels. */
const phoneScreen = { width: 603, height: 1311 };

const projectsEn: Project[] = [
  {
    slug: "zendegi-studio",
    name: "Zendegi.Studio",
    tagline: "A wedding website your guests will talk about.",
    summary:
      "Zendegi means “life” in Persian. Animated wedding websites that speak each guest's language: the seal breaks, the venue paints itself in, and guests reply in under a minute.",
    role: "Co-founder · Product & engineering",
    year: "2026 —",
    url: "https://zendegi.io",
    cover: {
      src: "/assets/projects/zendegi-studio/cover.webp",
      alt: "Zendegi.Studio home page next to a phone showing the Montreal save the date: the couple's names in ink above a painted bay window with the couple dancing.",
    },
    problem:
      "Wedding builders are English-first and US-centric: other languages are machine-translated or missing, and dates and prices are formatted for the US. Multicultural families get a site that looks like a form, in a language half of them don't read, and couples searching for a better one rarely find it.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Couples planning a wedding, often bilingual or multicultural, and guests of every age and language who open the link from a text message.",
      methods: [
        {
          phase: "Discover",
          name: "Our own wedding and competitive analysis",
          body: "Started from the sites we could not find for our own wedding, then audited the leading builders on templates, languages and RSVP.",
        },
        {
          phase: "Define",
          name: "Product concept",
          body: "Ranked the value in one order: the wow first, then a real wedding website, then an RSVP that runs itself.",
        },
        {
          phase: "Design",
          name: "Storyboards and an animation lab",
          body: "Each animation is storyboarded, specified to the beat and reviewed on its own in an animation lab before it reaches a page.",
        },
        {
          phase: "Validate",
          name: "Automated accessibility, visual and performance checks",
          body: "Playwright accessibility and visual regression tests, animation frame checks and Lighthouse on a mid-range phone.",
        },
      ],
      principles: [
        "Every guest reads the site in their own language, right to left included",
        "Localized, not translated: dates, times and prices follow each locale",
        "Easy to find, for search engines and AI answer engines alike",
      ],
    },
    approach: [
      {
        title: "Localization at the core",
        body: "English, Canadian French and French from France, with each household in its own language. Persian and other right-to-left scripts read right to left, down to the handwritten names, dates follow each locale through Intl.DateTimeFormat, and prices are in Canadian dollars.",
      },
      {
        title: "SEO",
        body: "A canonical URL, hreflang alternates for every locale, a sitemap, localized meta descriptions and Schema.org JSON-LD for the organization, the pricing offer and each demo.",
      },
      {
        title: "GEO",
        body: "Couples now ask ChatGPT, Perplexity or Claude for a wedding website, so the site serves an llms.txt summary and robots.txt explicitly welcomes AI answer crawlers.",
      },
      {
        title: "Animation down to the last detail",
        body: "Wax seals that crack, envelopes and gatefold cards that open like paper, names written in ink stroke by stroke and venues painted in front of the guest. Each animation is storyboarded and specified on its own, frame-checked against regressions, and has a calm still version for reduced motion.",
      },
      {
        title: "AI-crafted art and sound",
        body: "Scenes of real places are painted with Midjourney and fal.ai, then retouched with inpainting and erasing models on fal.ai. Opening sound effects, from the seal breaking to the paper unfolding, are generated with ElevenLabs and played with Web Audio.",
      },
    ],
    // TODO: replace with usage numbers (couples, guests, replies, search traffic).
    results: [
      { value: "30", label: "languages guests can read their invitation in" },
      { value: "63", label: "animations, each frame-checked for regressions" },
      { value: "21", label: "animated templates" },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Three.js",
      "Vercel",
      "Neon",
      "Drizzle",
      "Resend",
      "PostHog",
      "Midjourney",
      "fal.ai",
      "ElevenLabs",
    ],
  },
  {
    slug: "features",
    name: "Features",
    tagline: "See your codebase as features, not files.",
    summary:
      "A Rust CLI and web dashboard that maps the features of any codebase, with their owners, history, test coverage, technical debt, specs and decisions.",
    role: "Creator · Open source",
    // TODO: confirm the start year.
    year: "2025 —",
    url: "https://features.interaction-dynamics.io",
    repo: "https://github.com/interaction-dynamics/features",
    object: "tiles",
    hint: "Click the stack to switch view",
    cover: {
      src: "/assets/projects/features/cover.webp",
      alt: "Features dashboard listing a project's features by folder, with the owner, path and metadata of the selected feature.",
    },
    problem:
      "Codebases are organized by files and folders, but teams think in features. Nobody can say who owns a feature, how well it is tested or how much debt it carries.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Tech leads and engineering managers who need to know who owns what, and developers who land in an unfamiliar codebase.",
      methods: [
        {
          phase: "Discover",
          name: "Developer interviews",
          body: 'Talked with tech leads about how they answer "who owns this?" today: Slack threads, git blame and tribal knowledge.',
        },
        {
          phase: "Define",
          name: "Jobs to be done",
          body: "Framed the tool around three jobs: find a feature, see its health, route a change to its owner.",
        },
        {
          phase: "Design",
          name: "CLI-first information architecture",
          body: "Designed the JSON report first, then the dashboard on top of it, so terminal and browser show the same model.",
        },
        {
          phase: "Validate",
          name: "Dogfooding on real repos",
          body: "Ran the CLI on open-source and client codebases to check that detected features match how teams talk about them.",
        },
      ],
      principles: [
        "Zero setup before the first useful output",
        "Speak the team's language: features, not files",
        "Same data in the terminal, CI and the browser",
      ],
    },
    approach: [
      {
        title: "Technology agnostic",
        body: "Features are found from the folder structure, READMEs, git history and code comments, so it works with any language or framework, with annotations recognized in 20 languages.",
      },
      {
        title: "CLI and dashboard",
        body: "One Rust binary prints JSON reports for CI, serves a live dashboard refreshed on every file change, or builds a static version of it. The dashboard filters features with queries like owner:john AND lines:>1000 and draws the dependency graph between them, circular imports flagged.",
      },
      {
        title: "Ownership built in",
        body: "Owners, git history, coverage and commit stats per feature, and a generated CODEOWNERS file. features diff maps a pull request to the features and teams it touches, posts it as a comment and requests reviews from the owning teams.",
      },
      {
        title: "Specs and decisions",
        body: "Specs and decision records (ADR) are read from the repository, linked both ways and shown on each feature's page, so people and AI agents read the intent before they change the code. GitHub Spec Kit and Kiro specs are attached too, and features check keeps the links honest in CI.",
      },
    ],
    results: [
      { value: "19.8k", label: "downloads on npm and crates.io" },
      { value: "61", label: "releases shipped in 14 months" },
      { value: "20", label: "languages recognized for annotations" },
    ],
    stack: ["Rust", "TypeScript", "React", "Tailwind CSS", "Git", "CLI"],
  },
  {
    slug: "zeph",
    name: "Zeph",
    tagline: "What Warp should have been.",
    summary:
      "A fast, light macOS terminal built on Ghostty's engine, with a hotkey window, tabs in a sidebar and a command line you can click and edit.",
    role: "Creator · Open source",
    year: "2026 —",
    url: "https://zeph.interaction-dynamics.io",
    repo: "https://github.com/interaction-dynamics/terminal",
    cover: {
      src: "/assets/projects/zeph/cover.webp",
      alt: "Zeph terminal window: tabs in a sidebar, three commands with their folder, branch, exit status and duration, and the input box at the bottom.",
    },
    problem:
      "Warp has the right layout and look, but it is heavy: its extras (AI, cloud, sign-in, blocks) make it use far too much memory. Ghostty is fast but plain, and its prompt barely works with the mouse.",
    approach: [
      {
        title: "Ghostty's engine",
        body: "Escape codes, screen state and the Metal renderer come from libghostty, wrapped in a native Swift and AppKit app, so drawing stays on the GPU and the app stays small.",
      },
      {
        title: "Fast because of what it leaves out",
        body: "No account, no telemetry, no AI by default, no plugins and no background work: idle means idle. Every feature is measured against a performance budget before it ships, and if typing gets slower it does not ship.",
      },
      {
        title: "Smart input",
        body: "The command line is a real text box pinned to the bottom: click to move the cursor, drag to select, undo. Suggestions are learned from local history in SQLite, ranked for the current folder, with paths, git branches and package scripts from Fig's open-source specs.",
      },
      {
        title: "Hotkey window and one-click updates",
        body: "⌘⇧\\ drops Zeph over any app, on every Space. Each merge publishes a GitHub release, and a banner installs it and relaunches in one click.",
      },
    ],
    results: [
      { value: "18 MB", label: "app size, against 464 MB for Warp" },
      { value: "9 days", label: "from first commit to public release" },
      { value: "0", label: "dependencies besides libghostty" },
    ],
    stack: ["Swift", "AppKit", "libghostty", "Metal", "SQLite", "JavaScriptCore", "Next.js", "Bun"],
  },
  {
    slug: "life-productivity",
    name: "Life Productivity",
    tagline: "Every chore in one app, and in your Claude.",
    summary:
      "Recipes, groceries, meal plans, to-dos, wallet cards and trips in one offline-first iPhone app, also served as a Claude Connector so every conversation can read and change them.",
    role: "Creator · Side project",
    year: "2026 —",
    url: "https://life-productivity.interaction-dynamics.io",
    // TODO: add the repo once it is public.
    cover: {
      src: "/assets/projects/life-productivity/cover.webp",
      alt: "Life Productivity landing page: the headline “Every chore in one app. Done in less time.” next to three iPhones showing the tasks, the summary of the day and the grocery list.",
    },
    problem:
      "Recipes live in one app, the grocery list in another, loyalty cards in a drawer and trip budgets in a spreadsheet. None of them sort anything for you, and none of them can be reached from Claude, where more and more of the planning already happens.",
    // TODO: confirm the motivation in your own words.
    motivation: [
      "I already planned the week's meals and my trips in conversations with Claude, then copied the result by hand into four other apps. So the first version, in November 2026, was not an app at all: a remote MCP server that gave Claude a recipe book and a grocery list it could read and change, from the phone, the desktop or Claude Code.",
      "Using it every day showed the limit. At the shop there is no time for a conversation, the basement has no network, and a boarding pass has to open in one tap at the gate. In December the same server got a native iPhone app that works offline, and Claude became one way in among others instead of the only one.",
      "It is also where I test an AI-first way of building a product alone: agents write most changes with Claude Code in small pull requests, every non-trivial choice is written down as a decision record before the code, and before every push a check compares the change with the closest existing code, feature and screen, and asks me about any difference.",
    ],
    approach: [
      {
        title: "A Claude Connector first",
        body: "Claude on the web, desktop, mobile or in Claude Code can save a recipe from a link, plan the week, fill the grocery list for 4 people minus what you already have, or log a trip expense. Recipes show up as interactive cards inside the conversation, where you scale the servings and send the ingredients to the list without typing another message.",
      },
      {
        title: "Offline-first iPhone app",
        body: "Every change shows at once, is saved on the phone and waits in a queue until the server confirms it, so the grocery list works in a basement shop and the boarding pass works in airplane mode. A small pill says how many changes are still waiting.",
      },
      {
        title: "It does the sorting",
        body: "Groceries follow the aisle order of the shop you are in, learned from the order you tick them off. A recipe becomes a scaled shopping list in one tap, and cooking mode shows each step in large type with only the quantities it needs, and turns “simmer 20 minutes” into a timer on the Lock Screen and in the Dynamic Island.",
      },
      {
        title: "On the Lock Screen when you need it",
        body: "Scanning a boarding pass fills in the flight from its barcode. Cards go to Apple Wallet as passes signed by the server, with a reminder before boarding and when you walk into the shop. Siri and Spotlight know every card by name.",
      },
      {
        title: "One button for what you need now",
        body: "Smart actions are rules you write once: at the supermarket open the grocery list and the loyalty card, on the day of a flight open the boarding pass. One shortcut, on the Action button, checks the rules on the phone and opens the right page.",
      },
      {
        title: "An assistant you can talk to",
        body: "The Assistant tab answers by voice and can change everything the app holds, with the same tools as Claude on the web. It can also show buttons that open the right page, and it suggests birthdays to save in Contacts.",
      },
    ],
    screens: [
      {
        src: "/assets/projects/life-productivity/recipes.webp",
        alt: "The recipe book with a search field, course filters and a chickpea and spinach curry card.",
        caption: "Recipe book, filtered by course",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/recipe.webp",
        alt: "A recipe with a servings stepper set to 4, a Start cooking button, its ingredients and buttons to plan it or add it to the grocery list.",
        caption: "Quantities scale with servings",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/cooking.webp",
        alt: "Cooking mode on step 3 of 4, with the chickpeas and coconut milk it needs and a Start 15 min timer button.",
        caption: "Cooking mode, step by step with timers",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/mealplan.webp",
        alt: "The meal plan for the week of December 7, with lunches and dinners on each day.",
        caption: "Meal plan, mirrored to Google Calendar",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/groceries.webp",
        alt: "The grocery list sorted by aisle: fruit and vegetables, bakery, dairy and eggs, each item with its quantity and the recipe it comes from.",
        caption: "Groceries in the shop's aisle order",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/tasks.webp",
        alt: "The Tasks tab with the grocery list, a general to-do list and a Home list.",
        caption: "Groceries and to-do lists together",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/wallet.webp",
        alt: "The wallet with a boarding pass and three loyalty cards in a stack.",
        caption: "Loyalty cards and boarding passes",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/boarding.webp",
        alt: "A boarding pass from New York JFK to Paris CDG with the gate, the seat, its QR code and an Add to Apple Wallet button.",
        caption: "Boarding pass, ready for Apple Wallet",
        ...phoneScreen,
      },
      {
        src: "/assets/projects/life-productivity/travel.webp",
        alt: "A trip to New York with its budget spent so far and a US dollar to euro converter.",
        caption: "Trip budget and offline converter",
        ...phoneScreen,
      },
    ],
    build: [
      {
        title: "One server for Claude and the app",
        body: "A Next.js app on Vercel serves the MCP server, the sign-in, the sync API and the in-app assistant from one deployment and one Postgres database on Neon. Claude and the iPhone sign in through the same OAuth 2.1 provider, and the assistant calls the same tools through the Claude API, so the key never ships in the app.",
      },
      {
        title: "Business rules in one place",
        body: "Rules like scaling a recipe live in plain TypeScript entities validated with Zod. Every vendor sits behind a port in a hexagonal architecture, tested against a shared contract suite on a real Postgres and the real MCP client, with nothing mocked.",
      },
      {
        title: "Offline sync without a sync engine",
        body: "The app queues each change as a domain mutation. The server replays the queue through the same code as the MCP tools, ignores retries and answers with a snapshot. What you see is that snapshot plus the changes still waiting.",
      },
      {
        title: "Native SwiftUI, no third-party code",
        body: "Apple frameworks only, for scanning, voice, Live Activities and Siri. The logic lives in a Swift package tested without a simulator, and every merge that touches the app ships to TestFlight from GitHub Actions.",
      },
    ],
    benefits: [
      {
        title: "Native on each platform",
        body: "Built with the operating system's own tools, SwiftUI on iPhone and Kotlin with Jetpack Compose on Android, the app follows each platform's standards: navigation, text size, dark mode, accessibility. It feels familiar from the first tap, stays fast, and gets the Lock Screen, Siri, widgets and Apple or Google Wallet as soon as they ship.",
      },
      {
        title: "Works without network",
        body: "Every change is saved on the phone first and sent when the connection comes back, so nothing is lost in a basement, on a plane or on a building site. Fits field teams, shops and travel.",
      },
      {
        title: "Your product inside Claude",
        body: "The same server is a Claude Connector: your customers use your product from the conversations they already have, and an assistant inside your app comes almost for free, with one list of actions for both.",
      },
      {
        title: "Built to change",
        body: "Business rules are separate from the vendors, so switching the email, payment or AI provider is a contained change instead of a rewrite. Every choice is written down, so your team can take the code over.",
      },
      {
        title: "Private by design",
        body: "What can stay on the phone stays on it: location, contacts, photos and voice. Less personal data on the server means less risk and smoother privacy and App Store reviews.",
      },
      {
        title: "Something in your hands every week",
        body: "The first iPhone build reached TestFlight 4 weeks after the first commit, and every change since lands on the phone the same day, so you test the real app all along instead of waiting for a launch.",
      },
    ],
    // TODO: replace with usage numbers (users, recipes saved, Claude tool calls).
    results: [
      { value: "47", label: "tools Claude can call through the Connector" },
      { value: "4 weeks", label: "from first commit to the iPhone app on TestFlight" },
      { value: "78", label: "decision records behind the architecture" },
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "ActivityKit",
      "App Intents",
      "Next.js",
      "TypeScript",
      "MCP",
      "MCP Apps",
      "Claude API",
      "Better Auth",
      "Zod",
      "Drizzle",
      "Neon",
      "Vercel",
      "GitHub Actions",
    ],
  },
  {
    slug: "design-system-hub",
    name: "Design System Hub",
    tagline: "A zero-config home for your design system.",
    summary:
      "An open-source alternative to Storybook with Figma sync: present components, keep products consistent and ship features faster.",
    role: "Creator · Open source",
    year: "2024 —",
    url: "https://design-system-hub.com",
    repo: "https://github.com/interaction-dynamics/design-system-hub",
    cover: {
      src: "/assets/projects/design-system-hub/cover.webp",
      alt: "Design System Hub landing page above an example design system showing a Button component with links to Figma and GitHub.",
    },
    problem:
      "Storybook upgrades break, it loads slowly, needs heavy configuration and barely talks to Figma. Teams spend more time maintaining the tool than the design system.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Designers and developers who share one design system and need a single place to browse, document and check components.",
      methods: [
        {
          phase: "Discover",
          name: "Competitive analysis",
          body: "Audited Storybook, Zeroheight and Supernova on setup time, load time and Figma integration.",
        },
        {
          phase: "Define",
          name: "Pain point mapping",
          body: "Mapped the friction in the designer ↔ developer handoff to pick the problems worth solving first.",
        },
        {
          phase: "Design",
          name: "Figma prototypes",
          body: "Prototyped the hub in Figma and reviewed it with designers before writing the zero-config engine.",
        },
        {
          phase: "Validate",
          name: "Feedback in public",
          body: "Shared early builds openly and turned GitHub issues and community feedback into the roadmap.",
        },
      ],
      principles: [
        "Designers are first-class users, not guests",
        "Fast enough to open in a meeting",
        "Convention over configuration",
      ],
    },
    approach: [
      {
        title: "Zero config",
        body: "The hub reads your components and tokens without configuration and keeps them in sync with the Figma source of truth.",
      },
      {
        title: "Built in public",
        body: "Open source, with a focus on load time, a clean API and a UI that designers enjoy as much as developers.",
      },
    ],
    results: [
      { value: "7", label: "React component patterns found, zero config" },
      { value: "96", label: "unit tests on the Figma and React parsers" },
      { value: "5 months", label: "from first commit to Figma sync" },
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "Figma API", "Bun"],
  },
  {
    slug: "la-loupe-de-correction",
    name: "La Loupe de correction",
    tagline: "Students find and fix their own mistakes.",
    summary:
      "A French writing tool that flags errors without correcting them, so students understand and fix their mistakes themselves, and earn a star when they're done.",
    // TODO: confirm role.
    role: "Product & engineering",
    year: "2025 —",
    url: "https://loupedecorrection.com",
    object: "loupe",
    hint: "Mistakes turn green under the lens",
    cover: {
      src: "/assets/projects/la-loupe-de-correction/cover.webp",
      alt: "La Loupe de correction home page: a student's text with mistakes underlined by category, a magnifying glass and the owl mascot.",
    },
    problem:
      "Correction tools fix the text for the student. The mistake disappears, and so does the lesson. Teachers spend hours on the same errors.",
    // TODO: confirm the research methods, numbers and principles.
    ux: {
      users:
        "Primary school students learning to write in French, and the teachers who correct their work.",
      methods: [
        {
          phase: "Discover",
          name: "Teacher interviews and classroom observation",
          body: "Watched how teachers correct copies and how students react to red ink, to see where the learning gets lost.",
        },
        {
          phase: "Define",
          name: "Personas and learning goals",
          body: "Defined a student and a teacher persona, and one goal: the student must find the fix, not receive it.",
        },
        {
          phase: "Design",
          name: "Low-fi prototypes and gamification",
          body: "Paper and Figma prototypes of the lens, hints and star reward, tuned for young readers.",
        },
        {
          phase: "Validate",
          name: "Usability tests with students",
          body: "Tested with kids in class: can they find the error, understand the hint and fix it without help?",
        },
      ],
      principles: [
        "Guide, never give the answer",
        "Reward effort, not perfection on the first try",
        "Readable and usable by a 7-year-old",
      ],
    },
    approach: [
      {
        title: "Flag, don't fix",
        body: "The student sees where the mistakes are, works out why, and corrects them alone. A star rewards a fully corrected text.",
      },
      {
        title: "Playful, but serious",
        body: "An owl mascot and stars for kids, and a real time saver for teachers.",
      },
    ],
    results: [
      { value: "200", label: "students using it" },
      { value: "60%", label: "of flagged errors fixed by students" },
      { value: "84.5%", label: "of flagged mistakes are real ones" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Azure Vision", "Gemini"],
  },
  {
    slug: "plusgrade",
    name: "Plusgrade",
    tagline: "Frontend at scale for travel upgrades.",
    summary:
      "Staff frontend work on the upgrade and upsell platform used by airlines and travel companies: experimentation, micro-frontends and a multi-brand design system.",
    role: "Staff Software Developer",
    year: "2023 —",
    object: "pass",
    hint: "Variant A wins the test",
    cover: {
      src: "/assets/projects/plusgrade/cover.webp",
      alt: "Plusgrade upgrade offer page for an Aeromexico flight, with offers per cabin and a slider to set the bid. Booking details are fictional.",
    },
    problem:
      "One platform serves many travel brands. It had to earn more per visit, load fast on any connection and stay consistent across dozens of themes and languages.",
    ux: {
      users:
        "Travellers deciding in seconds whether to buy an upgrade, on any device and connection, under dozens of airline brands.",
      methods: [
        {
          phase: "Discover",
          name: "Funnel analytics",
          body: "Analytics and session data to find where travellers drop out of the upgrade flow.",
        },
        {
          phase: "Define",
          name: "Hypothesis backlog",
          body: "Each idea written as a testable hypothesis with a metric, prioritized by expected impact and effort.",
        },
        {
          phase: "Design",
          name: "Design tokens with the UX team",
          body: "Paired with designers to turn the multi-brand system into tokens, so every brand gets the same accessible components.",
        },
        {
          phase: "Validate",
          name: "A/B testing",
          body: "25+ experiments per quarter, shipped behind flags and measured on revenue before rolling out.",
        },
      ],
      principles: [
        "Let the data decide, not opinions",
        "Accessible in every theme and language",
        "Speed is a feature: fast on any connection",
      ],
    },
    approach: [
      {
        title: "Experimentation",
        body: "Led the A/B testing strategy: 25+ experiments per quarter, from hypothesis to measured result.",
      },
      {
        title: "Performance",
        body: "Rebuilt an e-commerce travel website on a micro-frontend architecture.",
      },
      {
        title: "Design system",
        body: "90+ themes, multiple languages, 10+ products and 100+ accessible, tested components, migrated to design tokens with the UX team.",
      },
    ],
    results: [
      { value: "$1.3M", label: "extra revenue in Q1 2026 from experiments" },
      { value: "15s → 3s", label: "load time after the micro-frontend rebuild" },
      { value: "25+", label: "experiments per quarter" },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Micro-frontends", "MUI", "Storybook"],
  },
  {
    slug: "learn-frontend",
    name: "Learn Frontend",
    tagline: "Not how to code: how to code better.",
    summary:
      "A free learning platform that gathers years of frontend best practices on code craftsmanship, engineering, UX and productivity.",
    role: "Creator · Education",
    // TODO: confirm the start year, stack and numbers.
    year: "2024 —",
    url: "https://learn.interaction-dynamics.io",
    cover: {
      src: "/assets/projects/learn-frontend/cover.webp",
      alt: "Learn Frontend home page with the Getting started chapter and the course navigation.",
    },
    problem:
      "Courses teach the basics, then stop. Developers who already ship code have few places to learn the practices that make code last.",
    // TODO: confirm the research methods and principles.
    ux: {
      users:
        "Developers who already ship code and want to level up on craft, engineering practices and UX.",
      methods: [
        {
          phase: "Discover",
          name: "Mentoring feedback",
          body: "Collected the questions juniors and seniors asked most often in code reviews and mentoring sessions.",
        },
        {
          phase: "Define",
          name: "Content architecture",
          body: "Grouped topics into four tracks so readers can find a practice without reading a whole course.",
        },
        {
          phase: "Design",
          name: "Reference-first page template",
          body: "One template per topic: the recommendation first, then why, then examples, so each page stands on its own.",
        },
        {
          phase: "Validate",
          name: "Reader feedback",
          body: "GitHub issues on every page turn reader questions into rewrites.",
        },
      ],
      principles: [
        "One recommended way, not every option",
        "Scannable in a minute, deep when needed",
        "Free and open to everyone",
      ],
    },
    approach: [
      {
        title: "Curated and opinionated",
        body: "One recommended way for each topic instead of every option, so readers can act on it straight away.",
      },
      {
        title: "Beyond the basics",
        body: "Juniors learn a lot, seniors pick up a few things: each page stands on its own and works as a reference.",
      },
    ],
    results: [
      { value: "24", label: "best-practice pages across 4 tracks" },
      { value: "13k+", label: "words of curated guidance, free" },
      { value: "100", label: "Lighthouse accessibility and SEO scores" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Technical writing"],
  },
  {
    slug: "clement-friedrich",
    name: "Clément Friedrich",
    tagline: "A filmography that lets the films speak.",
    summary:
      "Portfolio of film director Clément Friedrich: every short film from 2016 to today, from drama to experimental documentary, playable in one click.",
    // TODO: confirm the role.
    role: "Design & engineering",
    // TODO: confirm the year.
    year: "2025",
    url: "https://clementfriedrich.com",
    cover: {
      src: "/assets/projects/clement-friedrich/cover.webp",
      alt: "Clément Friedrich filmography: a grid of short films, each with a still, title, year, co-directors, genres and a one-line pitch.",
    },
    problem:
      "A director's films are scattered across Vimeo, IMDb and Instagram. Festival programmers and producers need one place to see the body of work, watch a film and get in touch.",
    approach: [
      {
        title: "The films first",
        body: "The home page is the filmography: a still, the year, co-directors, genres and a one-line pitch per film, so the work is visible before the biography.",
      },
      {
        title: "Watch without leaving",
        body: "Each film opens full screen in an accessible dialog with the Vimeo player, so a visitor goes from a still to the film in one click.",
      },
      {
        title: "Edited by the director",
        body: "Films, stills and texts live in Sanity, so a new film goes online without a developer, and Next.js serves the stills resized for each screen.",
      },
    ],
    results: [
      { value: "7", label: "short films, 2016 to 2025" },
      { value: "72 min", label: "of film, one click from each still" },
      { value: "100", label: "Lighthouse score on desktop, all 4 categories" },
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Sanity", "Vimeo", "Vercel"],
  },
];

/** Every project, same order and slugs in each locale. French copy lives in `projects.fr.ts`. */
export const projects: Localized<Project[]> = { en: projectsEn, fr: projectsFr };

/** Projects with a 3D object, shown on the landing page. */
export const featuredProjects = (list: Project[]) => list.filter((p) => p.object);

export const projectHref = (slug: string) => `/projects/${slug}`;
