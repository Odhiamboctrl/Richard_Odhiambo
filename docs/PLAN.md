# Development plan: Richard Odhiambo portfolio

Companion to `docs/HANDOFF.md`. HANDOFF is the spec; this file records how it will be built, what was found in the package, and the decisions taken.

## 0. What the package review found

| Finding                                                                                                                                             | Consequence for the build                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The three case-study designs share one identical template; only `data()` differs (accents: org `#62d7b8`, risk `#ffcb99`, estimator `#a5c6ff`).     | One `CaseStudyPage` component, three content files.                                                                                                             |
| Home design holds all content in `agents()`, `roleData()`, `ARC`, `C`, `N`, `P`, plus hard-coded markup (marquee, certifications, values, contact). | Everything moves to `content/*.ts`; hard-coded markup copy goes to `content/site.ts` / `experience.ts`.                                                         |
| Target repo `Odhis1099/Richard_portfolio` is public, empty, default branch `main`, Pages not yet enabled.                                           | Base path is `/Richard_portfolio`. Live URL: `https://odhis1099.github.io/Richard_portfolio/` (case-sensitive).                                                 |
| Design "Download CV" points at `#cv`; case links point at `.dc.html` files.                                                                         | Rewire to `withBasePath('/cv.pdf')` and `/work/<slug>/`.                                                                                                        |
| Design cursor/glow/parallax call `setState` on every mouse move.                                                                                    | Rebuilt on refs + one shared `requestAnimationFrame` loop (spec section 7).                                                                                     |
| Design form is a fake `send` that just flips a flag.                                                                                                | Real Formspree POST, honeypot, error state, hidden when no ID.                                                                                                  |
| Workflow only runs on `main`, and `npm test` must serve `out/` under the base path, which `npx serve out` cannot do.                                | Workflow runs build+test on every branch, deploys only from `main`; a zero-dependency `scripts/serve-out.mjs` serves `out/` under the base path for Playwright. |
| Workflow pins Node 22 and v3/v4/v5 actions.                                                                                                         | Move to Node 24 LTS; bump any action with a newer major at Phase 7 (checked against releases at the time).                                                      |
| Local toolchain: Node 25, npm 11, git 2.53, Git Credential Manager. No `gh` CLI.                                                                    | Pushing works through git; enabling Pages is a Settings click Richard does.                                                                                     |
| Tailwind's current major is CSS-first.                                                                                                              | Tokens live in `globals.css` under `:root` and are mapped with `@theme`; there is no `tailwind.config`.                                                         |

## 1. Ground rules for this build

- Copy is verbatim from `docs/design/`. Nothing invented. Anything that looks missing is asked, not filled.
- Static export only. No API routes, server actions, middleware or runtime image optimisation.
- Server components by default; `"use client"` only on the interactive islands (cursor, ambience, console, explorer, case cards, systems map, carousel, contact form, stepper).
- No phone number anywhere, enforced by a test that scans `out/`. No client names or Zennify imagery; Zennify appears once (the role).
- Commit at the end of every phase. Push only with Richard's go-ahead (see section 4).

## 2. Phases

Each phase ends with `npm run build`, serving `out/` under `/Richard_portfolio`, a check at 375 / 768 / 1280 px, a commit, and a stop for review.

### Phase 1: Scaffold

- Clone the empty repo to `C:\Users\richa\Richard_portfolio`; copy the handoff package in (including `.github`).
- `create-next-app` (App Router, TypeScript strict, Tailwind, ESLint), add Prettier.
- `next.config.ts` exactly as HANDOFF section 9; `lib/paths.ts` (`withBasePath`); `public/.nojekyll`.
- `globals.css`: tokens, `@theme` mapping, `.ro-dots` / `.ro-dots-light`, keyframes (`ro-in`, `ro-marq`, `ro-blink`, `ro-flow`, `ro-pulse`, `ro-rise`), focus ring, `cursor:none` rule scoped to `(pointer:fine)`, reduced-motion block.
- Fonts via `next/font/google`: DM Sans (variable, `opsz` axis, latin subset), DM Mono 400/500.
- Workflow: Node 24, branch builds, main-only deploy.
- Exit: empty page builds and serves under the base path; tree shown.

### Phase 2: Content

- Typed files per HANDOFF section 5: `agents`, `experience` (roles, arc, certifications, courses, education), `cases` (with slugs), `systems`, `projects`, `site`, and `case-pages/*` (eyebrow, title, lead, meta, stats, problem, constraints, stages, outputs, evals, outcome, lesson, codeA, codeB, accent, plus outEyebrow/outTitle/evalTitle which `data()` also returns).
- `scripts/verify-copy.mjs`: extracts every string literal and text node from the design files and asserts each appears in `content/` (with the known rewires listed as allowed exceptions). Runs in `npm run lint`.
- Exit: verifier passes with zero dropped strings.

### Phase 3: Shared pieces

- `usePointer`: one `pointermove` listener, one rAF loop, subscribers read from a ref. Feeds the cursor, hero glow and parallax.
- `useReducedMotion`: `matchMedia` with change listener, SSR-safe.
- `CustomCursor`: dot + trailing ring via `translate3d`, hover growth over `a, button, [role=tab], label`, hidden off-window and on coarse pointers.
- `HeroAmbience` = `.ro-dots` + `CodeRain` (CSS-only, duplicated lists) + `AgentNetwork` (SVG copied from design, `accent` prop, parallax through CSS variables) + glow (`--hx/--hy`).
- Off-screen heroes pause their animations (`IntersectionObserver` toggles `animation-play-state`) so nothing animates out of view.
- Exit: checked at three widths, with and without reduced motion.

### Phase 4: Home

Header, Hero + `AgentRunConsole`, `FactsMarquee`, About (portrait or dashed placeholder), `ExperienceExplorer`, `CaseStudyCard` x3, `SystemsMap`, `ProjectCarousel`, Values, `ContactSection`, compared section by section against `Main.dc.html`.

- Console: tablist with arrow keys, 800 ms reveal started by `IntersectionObserver`, replay, `aria-live`, reduced motion shows all steps.
- Explorer: vertical tablist (up/down keys), arc colours from stage, panel fade, stacks below 900 px.
- Case cards: one open at a time, `aria-expanded`, teal border when open.
- Carousel: wrap-around, arrow keys, "N of 4", 28 px current dot, `aria-live`.
- Contact: real labels, Formspree `fetch` with `Accept: application/json`, honeypot, success and error states, form hidden when `NEXT_PUBLIC_FORMSPREE_ID` is unset.
- Portrait: resized once at build-prep time into two widths with `srcset` (no runtime optimiser on Pages), explicit `width`/`height` to avoid layout shift.

### Phase 5: Case study pages

`CaseStudyPage` + `BuildStepper` (default stage 2), `work/[slug]/page.tsx` with `generateStaticParams`, sticky nav with `aria-current="page"`, next-case loop org, risk, estimator, back to org. Compared against the three design files.

### Phase 6: Quality

- Playwright: every route returns 200, has one `h1`, no console errors; keyboard paths for every tablist and the carousel; reduced-motion snapshot.
- `@axe-core/playwright`: zero serious/critical on every route.
- Guardrail test over `out/`: no phone-number pattern, no `.dc.html` links, no `#cv`.
- Metadata per page, Open Graph/Twitter, `og-image.png` (1200x630, rendered from the hero at build time), `sitemap.xml`, `robots.txt`, JSON-LD `Person`, `not-found.tsx`, favicon derived from the "RO" header tile.
- Lighthouse mobile on each route: 95+ in all four categories.
- Efficiency review: first-load JS per route from the build output (budget: home under ~120 KB gzipped), no client component that could be a server component, no duplicate listeners, fonts limited to used weights. Then a `/code-review` pass on the full diff, with fixes applied.

### Phase 7: Deploy prep and launch

- Build with `NEXT_PUBLIC_BASE_PATH=/Richard_portfolio`, serve under that path, click through every link and asset.
- Bump action majors; `README.md` with commands, chosen versions, and deploy steps.
- Push a branch, confirm the workflow builds and tests green, then (with Richard's go-ahead) push `main`.
- Richard enables **Settings → Pages → Source: GitHub Actions**; re-run the workflow; verify the live URL, CV download and the form.

## 3. What Richard supplies

| Item                                 | Needed by          | Notes                                                                   |
| ------------------------------------ | ------------------ | ----------------------------------------------------------------------- |
| Portrait                             | Phase 4            | JPG, 4:5, at least 1200 px tall. Placeholder is shown until it arrives. |
| CV PDF without phone number          | Phase 4            | Several CV files exist in Downloads; say which one is current.          |
| Confirm public contact details       | Phase 2            | Design shows a Gmail address and `linkedin.com/in/richard-odhiambo`.    |
| Formspree form ID                    | Phase 6 (optional) | Without it the form is hidden and only email/LinkedIn show.             |
| Enable Pages (GitHub Actions source) | Phase 7            | One setting in the repo.                                                |
| Custom domain                        | Optional           | Default is the github.io URL above.                                     |

## 4. Push policy

`CLAUDE.md` and HANDOFF say Claude never pushes. Richard has since asked for the site to be pushed and hosted, so: commits happen locally every phase, a branch is pushed at Phase 7 to prove CI, and `main` is pushed once Richard approves the Phase 7 result. `CLAUDE.md` will be updated to record this. Repository settings, Formspree and DNS stay with Richard.

> **Update 2026-11-30:** Richard renamed the account to `odhiamboctrl` and the repository to `Richard_Odhiambo`. The site is now `https://odhiamboctrl.github.io/Richard_Odhiambo/` with base path `/Richard_Odhiambo`. Mentions of `Richard_portfolio` above are the original plan.
