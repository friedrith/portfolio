---
name: detail-project
description: Turn a short project entry in src/content/projects.ts into a detailed case study, with the reason it exists, product screenshots, how it was built and why, and what a client gets from a similar product. Use when asked to detail, expand, explain more or add screenshots to a portfolio project, or runs /detail-project <slug>.
---

# Detail a portfolio project

Goal: a project page that explains why the project exists, shows it, explains how it was built and
why, and tells a prospective client what they would get from a similar product. Everything is data
in `src/content/projects.ts`; `src/app/projects/[slug]/page.tsx` renders it. Never hard-code copy
in the page.

Fields used (see `Project` in `src/content/types.ts`), rendered as chapters in this order:

| Field        | Chapter               | What goes in it                                                   |
| ------------ | --------------------- | ----------------------------------------------------------------- |
| `problem`    | Problem               | The user's problem, one paragraph                                 |
| `motivation` | Why                   | 2–3 paragraphs: where it started, what changed, what it tests     |
| `ux`         | UX design             | Only if real UX research happened                                 |
| `approach`   | Approach              | Product decisions, in user terms, 4–6 items                       |
| `screens`    | Screens               | Product screenshots with alt text and a short caption             |
| `build`      | How it's built        | 4 short blocks (2–3 sentences each): architecture and its reasons |
| `benefits`   | For a similar product | What a client gets, in their terms, not the stack's               |
| `results`    | Results               | 3 measured numbers                                                |
| `stack`      | Stack                 | Technologies                                                      |

All of them except `problem`, `approach`, `results` and `stack` are optional: leave out what the
project has no real material for.

## 1. Find the source

- Locate the project's repository on disk (`find ~/Developer -maxdepth 3 -iname "*<name>*"`).
- The local checkout may be stale. `git fetch` and read `origin/<default branch>` through
  `git archive origin/<branch> | tar -x -C <scratchpad>` instead of checking anything out, so the
  user's working tree and branches stay untouched.
- Read, in order: `README.md`, architecture notes (`.docs/architecture`, `docs/`), decision
  records (`.docs/decisions`, `adr/`), the app READMEs, and `git log --format='%ad %s'
  --date=short` for the timeline.
- Decision records are the best source for "why": read their "Decision Outcome" and
  "Consequences" sections.

## 2. Check what is stale

- Compare the current entry with the git log: features removed since (`feat!:` commits,
  "remove ..."), renamed, or added. Fix the summary and approach.
- Recount every number in `results` from the repository (tools, records, weeks) and say in the
  final reply which ones changed and how they were counted.

## 3. Screenshots

- Look for existing ones first: landing-page assets (`public/landing`, `public/screenshots`),
  README images, App Store folders.
- View every candidate (montage them with `magick montage ... -tile Nx1` and read the image) and
  drop any that shows a removed feature or an old design. Ask the user if unsure: they know what
  the app looks like today.
- To retake a screen of an iOS app:
  - Use a booted simulator that already has the app (`xcrun simctl listapps <udid>`); match the
    size of the other screenshots (an iPhone Pro is 1206×2622, halved to 603×1311).
  - Back up the app's data file before touching it, load fictional demo data that matches the
    other screenshots (same names, flights, cards), and empty any pending sync queue so nothing
    reaches the production server.
  - `xcrun simctl status_bar <udid> override --time "09:41" --batteryState charging
    --batteryLevel 100 --cellularBars 4 --wifiBars 3`, navigate with the simulator tool, then
    `xcrun simctl io <udid> screenshot`.
  - Restore the data file and `xcrun simctl status_bar <udid> clear` afterwards, and check the
    restore with `cmp`.
- For a web app, take screenshots in the browser pane at a fixed viewport.
- Save as WebP under `public/assets/projects/<slug>/` (`magick in.png -resize WxH -quality 82
  -define webp:method=6 out.webp`), keep each under ~100 KB, and give `screens` exact pixel
  `width` and `height` (a shared const such as `phoneScreen` when they all match).
- Only fictional data on screenshots: no real names, emails, cards or bookings.

## 4. Write the content

Follow the existing voice in `projects.ts`: plain sentences, concrete examples ("simmer 20 minutes"
becomes a timer), no hype words, no italics, curly quotes “like this”.

- **Why**: the origin story from the timeline and the first decision records. It is an inference,
  so add `// TODO: confirm the motivation in your own words.` above it.
- **How it's built**: at most 4 blocks of 2–3 sentences. Each block names a choice and its reason
  or trade-off. Keep detail out; the decision records hold it.
- **For a similar product**: 4–6 benefits a client would pay for, phrased for them: native
  technologies that follow each operating system's standards, offline use, privacy, ability to
  change vendors, speed of delivery, AI integration. Only claim what the project proves.
- Keep any existing `TODO` the user has not resolved.

## 5. Verify and ship

- `bun run check` (lint, format check, typecheck, build) must pass.
- Open `/projects/<slug>` in the browser pane: every chapter renders, screenshots load, and no
  horizontal scroll at 320 px (`document.documentElement.scrollWidth === clientWidth`).
- Commit with Conventional Commits, e.g. `feat(projects): detail <Name> with screens and how
  it's built`. Before pushing, run `bun install` and `bun run format`.
- In the reply, list what was inferred (motivation, benefits), which numbers changed, and which
  screenshots were left out and why.
