# Richard Odhiambo portfolio: Claude Code build and deploy handoff

This file tells Claude Code how to build Richard Odhiambo's AI engineering portfolio as a static Next.js site and deploy it to GitHub Pages. Read it whole before writing code, then work through the phases in order. Stop at the end of each phase for Richard to review.

## 1. What you are building

A four-page personal portfolio for an AI engineer:

| Route                         | Page                                        | Design source                                 |
| ----------------------------- | ------------------------------------------- | --------------------------------------------- |
| `/`                           | Home                                        | `docs/design/Main.dc.html`                    |
| `/work/org-assessment-agent/` | Case study: Salesforce org assessment agent | `docs/design/CaseStudy-OrgAssessment.dc.html` |
| `/work/risk-readiness/`       | Case study: Presales risk and readiness     | `docs/design/CaseStudy-RiskReadiness.dc.html` |
| `/work/estimation-app/`       | Case study: Estimation application          | `docs/design/CaseStudy-Estimator.dc.html`     |

Also add a `404` page and serve the CV at `/cv.pdf`.

Hosting is **GitHub Pages**, a static host. There is no server, no API routes, no server actions, no middleware and no runtime image optimisation. Everything must work as plain files.

## 2. The design files are the source of truth

The four files in `docs/design/` were exported from the approved design. Each one is a "Design Component" page:

- **Markup** sits inside `<x-dc>` and uses inline styles. That markup is the visual spec: spacing, sizes, colours, radii and layout.
- **`{{name}}` holes** are values that come from `renderVals()` in the `<script type="text/x-dc">` block at the bottom.
- **`<sc-for list="{{items}}" as="item">`** repeats its children for each item. **`<sc-if value="{{flag}}">`** renders its children only when the flag is true.
- **`onClick="{{handler}}"`** binds a handler defined in `renderVals()`.
- **The `<helmet><style>` block** holds keyframes, the dot-grid patterns, cursor rules and reduced-motion rules.
- **All content** (agent traces, roles, case studies, systems, projects, case study page data) is defined as JavaScript data in the script block. Case study pages keep it in `data()`.

Rules for translating them:

1. **Copy every word verbatim.** Headlines, body text, bullets, stats, button labels and alt text all come from the design files. Do not rewrite, shorten or invent copy, numbers or claims.
2. **Rebuild as React components.** Use Tailwind classes or CSS modules that reproduce the inline styles. Do not paste the design HTML into the app.
3. **Move all data into typed content files** (section 5). Components render from those files.
4. **Keep only one placeholder:** the portrait in the About section. If Richard has not supplied `public/images/richard-portrait.jpg`, show the dashed placeholder box exactly as designed.

## 3. Stack

- **Next.js** (App Router) with `output: "export"`, TypeScript in strict mode, and React.
- **Tailwind CSS**, with the tokens below defined as CSS variables and mapped into the Tailwind theme.
- **Fonts:** DM Sans and DM Mono through `next/font/google` (self-hosted at build time, so it works on Pages).
- **No UI kit** and no animation library. All motion is CSS plus small hooks using `requestAnimationFrame`.
- **Tooling:** ESLint and Prettier; Playwright with `@axe-core/playwright` for tests.
- **Versions:** install the current stable release of each package. Record the versions you chose in `README.md`; this file does not pin them.

## 4. Repository structure

```
/
  CLAUDE.md
  README.md
  next.config.ts
  .github/workflows/deploy.yml        provided; keep it
  app/
    layout.tsx                        fonts, metadata, CustomCursor, global styles
    page.tsx                          home
    work/[slug]/page.tsx              case study pages via generateStaticParams
    not-found.tsx
    globals.css                       tokens, keyframes, patterns, reduced motion
  components/
    SiteHeader.tsx  Hero.tsx  HeroAmbience.tsx  AgentRunConsole.tsx
    FactsMarquee.tsx  About.tsx  ExperienceExplorer.tsx  CaseStudyCard.tsx
    SystemsMap.tsx  ProjectCarousel.tsx  Values.tsx  ContactSection.tsx
    CaseStudyPage.tsx  BuildStepper.tsx  AgentNetwork.tsx  CodeRain.tsx
    CustomCursor.tsx
  content/
    agents.ts  experience.ts  cases.ts  systems.ts  projects.ts  site.ts
    case-pages/org-assessment-agent.ts  risk-readiness.ts  estimation-app.ts
  lib/
    paths.ts                          withBasePath helper for raw asset URLs
    useReducedMotion.ts  usePointer.ts
  public/
    cv.pdf                            supplied by Richard, without the phone number
    images/richard-portrait.jpg       supplied by Richard
    og-image.png                      1200x630 social preview you generate from the hero
    .nojekyll
  tests/
    smoke.spec.ts  a11y.spec.ts
  docs/
    HANDOFF.md
    design/*.dc.html
```

## 5. Content files

Define a TypeScript type for each file and move the data out of the design scripts unchanged.

| File                      | Source in the design files                                                                                   | Shape                                                                                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/agents.ts`       | `agents()` in Main                                                                                           | `{ id, label, steps: { kind: 'plan' \| 'tool' \| 'compute' \| 'eval' \| 'gate' \| 'output', label, detail }[] }[]`                                                      |
| `content/experience.ts`   | `roleData()` and the `ARC` array in Main, plus the certifications, courses, education and volunteering cards | `roles: { id, stage, role, org, dates, place, summary, facts: {value,label}[], bullets: string[], tools: string[] }[]`, `arc`, `certifications`, `courses`, `education` |
| `content/cases.ts`        | the `C` array in Main                                                                                        | `{ id, slug, meta, stack, title, summary, stats, problem, constraints, did, outcome, lesson }[]`                                                                        |
| `content/systems.ts`      | the `N` array in Main                                                                                        | `{ id, name, kind, desc, access }[]`                                                                                                                                    |
| `content/projects.ts`     | the `P` array in Main                                                                                        | `{ title, when, problem, body, stack, code }[]`                                                                                                                         |
| `content/case-pages/*.ts` | `data()` in each case study file                                                                             | everything `data()` returns: eyebrow, title, lead, meta, stats, problem, constraints, stages, outputs, evals, outcome, lesson, codeA, codeB, accent                     |
| `content/site.ts`         | header, hero, about, values, contact copy                                                                    | name, role, email, LinkedIn URL, nav links                                                                                                                              |

Case study slugs map to designs as follows: `org-assessment-agent` uses CaseStudy-OrgAssessment, `risk-readiness` uses CaseStudy-RiskReadiness, and `estimation-app` uses CaseStudy-Estimator. Home case study cards link to `/work/<slug>/`, replacing the `.dc.html` hrefs.

## 6. Design tokens

Brand: Zennify colour and type system (colours and fonts only; no Zennify images or logos anywhere). Put these in `app/globals.css` and map them into Tailwind. Do not invent new shades.

```css
:root {
  --z-black: #0b1f20; /* hero, dark bands, code cards */
  --z-dark-green: #1c4a4d; /* all body text, primary buttons, console */
  --z-dark-teal: #185f60; /* eyebrows, links */
  --z-teal: #27bbaf; /* focus ring, cursor, selected borders; decorative only, never small text */
  --z-light-teal: #62d7b8; /* eval steps, network edges on dark */
  --z-light-green: #b0eed3; /* eyebrows and labels on dark */
  --z-white-green: #e8f7f6; /* tinted sections, stat tiles */
  --z-surface-tint: #f5faf9; /* experience and case study bands */
  --z-white-purple: #f2f4f9; /* cool tinted sections, tool chips */
  --z-light-blue: #a5c6ff; /* tool steps */
  --z-light-orange: #ffcb99; /* gate steps, running state */
  --z-ink-700: #2f6366; /* secondary text */
  --z-ink-500: #567a7c; /* captions, dates */
  --z-ink-300: #9fb6b7; /* muted text on dark */
  --z-ink-100: #d6e4e4; /* lead text on dark */
  --on-dark-muted: #c9dcdc;
  --step-bg: #235457; /* console step rows */
  --border-subtle: rgba(28, 74, 77, 0.08);
  --border-default: rgba(28, 74, 77, 0.14);
  --border-strong: rgba(28, 74, 77, 0.28);
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

**Type.**

- DM Sans for everything. Headings use weight 500, sentence case and -0.01 to -0.022em tracking.
- Eyebrows are 13px, weight 600, uppercase, 0.12em tracking, in dark teal (light green on dark backgrounds).
- DM Mono only for code-like text: trace steps, stack lines, `mcp://` addresses, code cards and dates in the career arc.
- Body text is 17px with line height 1.65.

**Shape.** Content max width is 1240px, with side padding `clamp(20px, 4vw, 48px)`. Radii are 12px for inputs, 16 to 20px for cards and 28px for feature panels, with pills for buttons and chips. No box shadows anywhere.

**Patterns** (copy from the design `<helmet>` blocks):

- `.ro-dots`: a light-teal dot grid at 16% opacity on 26px spacing, for dark backgrounds.
- `.ro-dots-light`: the same grid in dark teal at 10%, for light backgrounds.

## 7. Behaviour specs

All interactive components are client components (`"use client"`); everything else is a server component that renders to static HTML. Every animation listed here stops, or shows its final state, under `prefers-reduced-motion: reduce`.

### CustomCursor (every page, mounted once in `layout.tsx`)

- **Shape:** an 8px teal dot that tracks the pointer exactly, plus a 34px teal ring (1.5px border) that trails with a 0.18s transform transition.
- **Hover state:** over `a`, `button`, `[role="tab"]` or `label`, the ring grows to 56px with a `rgba(39,187,175,0.14)` fill.
- **Where it shows:** only when `(pointer: fine)` matches. Hide the native cursor with `cursor: none` on the page, but keep it for `input`, `textarea` and `select`. Hide the custom cursor when the pointer leaves the window or on touch devices.
- **Implementation:** a ref and `transform: translate3d()` updated inside `requestAnimationFrame`. Do not use React state per mouse move. The elements are `aria-hidden`, `pointer-events: none` and fixed at z-index 100.

### HeroAmbience (home hero and each case study hero)

The hero background is `--z-black`, with four decorative layers, all `aria-hidden` and `pointer-events: none`:

1. A `.ro-dots` grid.
2. `CodeRain`: two or three columns of DM Mono code at `rgba(176,238,211,0.12)`, rising at 60 to 75s per loop. Each column's list is duplicated so it loops seamlessly. The code lines are in the design files.
3. `AgentNetwork`: the SVG network copied from the design, with node coordinates, base edges at `rgba(98,215,184,0.22)`, three flowing paths (`stroke-dasharray: 6 18`, dash offset animating over 6 to 9s), and pulsing nodes (`opacity` 0.35 to 1 over 2.8s). On case study pages, the flowing path and two pulse nodes use that page's `accent`. The layer shifts up to ±12px horizontally and ±8px vertically, opposite to the pointer, with a 0.4s ease. Use CSS variables set in `requestAnimationFrame`.
4. **Glow:** `radial-gradient(520px circle at var(--hx) var(--hy), rgba(39,187,175,0.16), transparent 70%)` that follows the pointer within the hero.

### AgentRunConsole (home hero)

- **Tabs:** three agent tabs (`role="tablist"`, with left and right arrow keys moving between tabs).
- **Run:** steps reveal one every 800ms. Start when the console first scrolls into view (IntersectionObserver), not on page load. Selecting a tab restarts the run, and "Replay run" restarts the current agent.
- **Steps:** kind colours are plan `#9fb6b7`, tool `#a5c6ff`, compute `#ffffff`, eval `#62d7b8`, gate `#ffcb99`, output `#b0eed3`. Each new step fades and rises 8px over 0.42s. A blinking `_` shows while running.
- **Status:** "Running" in light orange, then "Complete" in light teal.
- **Accessibility and motion:** the step list is `aria-live="polite"`. Under reduced motion, all steps show immediately.
- The footer line "Simplified trace of an agent I built. No client data." is required.

### FactsMarquee

A white-green strip that scrolls horizontally over 48s, linear, infinite. The content is duplicated once, with the copy marked `aria-hidden`. It is static under reduced motion.

### ExperienceExplorer (directly after About)

- **Career arc:** four stages. The selected role's stage is dark (`--z-black`, light-teal bar), earlier stages have a teal bar, and later stages a light grey bar.
- **Role list:** a vertical `role="tablist"` with `aria-orientation="vertical"`, using up and down arrow keys. The selected role is dark green with white text.
- **Panel:**
  - Role, org, dates and place, then the summary on white-green.
  - Dark key-number tiles, only when the role has facts.
  - "What I did" as a list with teal check icons.
  - "Tools" as mono chips.
  - Fade the panel in on change.
- **Below:** three cards for certifications, courses, and education and volunteering.

### CaseStudyCard (home)

- "Read the summary" expands the details in place: Problem, Constraints, What I did, Outcome, What I took from it.
- Only one card is open at a time. Use `aria-expanded`, and give the open card a teal border.
- "Open the full case study" links to the case study page.

### SystemsMap (home)

A dark "Claude agent" card plus five system buttons (`aria-pressed`). The selected system shows its `mcp://slug` address, description and an "Allowed:" access line in the detail panel.

### ProjectCarousel (home)

- **Slides:** four slides. The left panel is a dark `.ro-dots` area with a small flowing network and a code card showing that project's code.
- **Controls:** previous and next buttons, an "N of 4" label, and dot buttons (current dot 28px wide). Wrap around at both ends and support left and right arrow keys when focused.
- The slide region is `aria-live="polite"`.

### ContactSection (home)

- **Layout:** a dark band with a `.ro-dots` grid and a code-drawn network, the email link, LinkedIn and "Download CV" (`/cv.pdf`).
- **Form:** name, email, topic select and message, with real `<label>` elements.
- **Backend:** GitHub Pages cannot process forms, so post to **Formspree** using `NEXT_PUBLIC_FORMSPREE_ID`.
  - Use `fetch` with `Accept: application/json`, add a hidden honeypot field, and show "Message sent" on success.
  - On failure, show an error that offers the email address.
  - If the variable is unset, hide the form and show only the email and links. Never ship a form that silently goes nowhere.

### CaseStudyPage (three pages, one component)

These sections are rendered in this order from the page's content file:

1. Sticky header with the three case studies as links (current one underlined in teal, `aria-current="page"`).
2. Ambience hero with "All case studies" back link and a meta card.
3. A stats strip on white-green.
4. Problem and Constraints cards on a `.ro-dots-light` background.
5. `BuildStepper`: five stage tabs (selected one dark green), and a panel with what the stage does plus a dark "design decision" box. Default to stage 2.
6. A dark-green outputs band with a flowing line.
7. Evaluation table (dark header), then Outcome and "What I took from it".
8. A dark "Next case study" card linking in a loop: org assessment, then risk and readiness, then the estimator, then back.
9. Footer.

## 8. Accessibility and quality bar

- **Contrast:** 4.5:1 for all text. Teal `#27bbaf` is never used for text.
- **Keyboard:** every control is a real `button`, `a` or form element with a visible focus ring (`2px solid #27bbaf`, 2px offset). The custom cursor must never be the only hover cue.
- **Motion:** `prefers-reduced-motion` stops the code rain, network flow, pulses, parallax, marquee, step reveal and cursor trailing.
- **Layout:** no horizontal scroll from 320px to 1920px. Sections stack on phones, and the experience role list and panel stack below 900px.
- **Lighthouse (mobile):** 95 or higher for performance, accessibility, best practices and SEO on every route.
- **axe:** zero serious or critical violations on every route.
- **SEO:**
  - Per-page `<title>` and description, Open Graph and Twitter tags using `og-image.png`, `sitemap.xml` and `robots.txt`.
  - JSON-LD `Person`: name Richard Odhiambo, jobTitle AI Engineer, Nairobi, Kenya, `sameAs` LinkedIn.

## 9. GitHub Pages deployment

### next.config.ts

```ts
import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
```

- **Project site** (`https://<user>.github.io/<repo>/`): the workflow sets `NEXT_PUBLIC_BASE_PATH` to `/<repo>` automatically from `actions/configure-pages`.
- **User site** (repo named `<user>.github.io`) **or a custom domain:** the base path is empty. For a custom domain, add `public/CNAME` containing the domain, and set the variable to an empty string in the workflow.
- **Links:** `next/link` handles the base path. For raw URLs (`/cv.pdf`, images in plain `<img>`, the OG image), use `withBasePath()` from `lib/paths.ts`.
- **`.nojekyll`:** add an empty `public/.nojekyll` so folders starting with `_` (such as `_next`) are always served.

### Workflow

`.github/workflows/deploy.yml` is provided in this package. On every push to `main` it:

1. installs dependencies,
2. runs lint and tests,
3. builds the static export into `out/`, with the base path from `configure-pages` and `NEXT_PUBLIC_FORMSPREE_ID` from a repository variable,
4. uploads `out/` and deploys it to Pages.

Check the action versions against their current releases when you start; bump any that have a newer major version.

### One-time repository setup (Richard does these)

1. Create a public GitHub repository and push this project to `main`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. To use the contact form, create a free Formspree form. Then add a repository variable `NEXT_PUBLIC_FORMSPREE_ID` (under **Settings → Secrets and variables → Actions → Variables**) with its ID. It is a public ID, not a secret.
4. Optional custom domain: add it under **Settings → Pages**, create `public/CNAME`, and point the domain's DNS at GitHub Pages.

## 10. Build phases

Work in plan mode. At the end of each phase, run `npm run build` and `npx serve out` (or `npx http-server out`), check the result, commit, and stop for review.

1. **Scaffold.** Create the Next.js app with static export, strict TypeScript, Tailwind, ESLint and Prettier. Add the tokens, fonts, patterns and keyframes to `globals.css`, and add `next.config.ts`, `lib/paths.ts` and `public/.nojekyll`. Show the tree.
2. **Content.** Create the typed content files in section 5 by moving the data out of `docs/design/*.dc.html` verbatim. Write a quick script or test that confirms no copy was dropped, by comparing string counts against the design files.
3. **Shared pieces.** Build `CustomCursor`, `HeroAmbience` (`CodeRain`, `AgentNetwork`, glow), `useReducedMotion` and `usePointer`. Check them at 375px, 768px and 1280px, with and without reduced motion.
4. **Home.** Build every home section in the design order: header, hero with `AgentRunConsole`, marquee, About, `ExperienceExplorer`, case study cards, `SystemsMap`, `ProjectCarousel`, Values, `ContactSection`. Compare each section side by side with `docs/design/Main.dc.html`.
5. **Case study pages.** Build `CaseStudyPage` and `BuildStepper`, and generate the three routes with `generateStaticParams`. Compare against the three design files.
6. **Quality.** Add Playwright smoke tests for every route (status 200, h1 present, no console errors) and axe checks. Add metadata, OG image, sitemap, robots and JSON-LD, and the 404 page. Fix everything until section 8 passes.
7. **Deploy prep.** Confirm the workflow runs green on a branch build. Confirm the base path works by building with `NEXT_PUBLIC_BASE_PATH=/test` and serving `out/` under `/test`. Write `README.md` with local commands, the chosen versions and the deploy steps from section 9. Then hand back to Richard for the one-time setup and the first push to `main`.

## 11. Guardrails

- **Contact details:** never add Richard's phone number anywhere. Email and LinkedIn are the only contact details.
- **Company and client information:** no client names, client data or internal tool names. Zennify appears once, in the Experience role. Do not add Zennify logos or illustrations.
- **No invented content:** do not invent metrics, outcomes, testimonials, project details or blog posts. If something seems missing, ask.
- **No account actions:** do not push, create repositories, change repository settings, create accounts or add secrets. Richard does those. Prepare the commands and tell him what to run.
- **Dependencies:** keep them minimal. Do not add packages for things CSS and a small hook can do.

## 12. What Richard supplies

- **Portrait:** `public/images/richard-portrait.jpg`, 4:5, at least 1200px tall.
- **CV:** `public/cv.pdf`, with the phone number removed.
- **Formspree form ID:** optional; without it the form is hidden.
- **Repository name:** this decides the base path. Add a custom domain only if he wants one.
