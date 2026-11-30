# Richard Odhiambo portfolio

Static Next.js portfolio for an AI engineer, deployed to GitHub Pages.

- Full spec: `docs/HANDOFF.md` (read it before any work).
- Visual and copy source of truth: `docs/design/*.dc.html`.

## Commands

- `npm run dev`: local dev server
- `npm run build`: static export to `out/`
- `npm run lint`
- `npm test`: Playwright smoke and axe tests against the built `out/`
- `npm run serve`: preview the export locally under the base path (`scripts/serve-out.mjs`)

## Rules

- Static only: `output: "export"`. No API routes, server actions, middleware or runtime image optimisation.
- Use `next/link` for internal links and `withBasePath()` for raw asset URLs, so the site works under a GitHub Pages base path.
- Tokens only: colours, type, spacing and radii come from `app/globals.css`. Never invent a shade.
- Copy comes verbatim from the design files via `content/`. Never invent copy, metrics, outcomes or projects.
- No phone number anywhere. No client names, client data, internal tool names, or Zennify logos or illustrations.
- Accessibility is required: real buttons and links, visible focus, 4.5:1 contrast, keyboard support for tabs and carousel, and every animation respects `prefers-reduced-motion`.
- Pointer-driven effects (cursor, hero glow, parallax) use refs and `requestAnimationFrame`, never React state per mouse move.
- Work in the phases in `docs/HANDOFF.md`. Propose a plan before editing, and commit at the end of each phase.
- Push policy (updated by Richard, 2026-11-30): commit locally every phase; push a branch only to prove CI, and push `main` only after Richard approves the Phase 7 result. Never create repositories, change repository settings, create accounts or add secrets. Prepare those steps for Richard instead.
- Deploy target: `Odhiamboctrl/Richard_Odhiambo`, base path `/Richard_Odhiambo`, live at `https://odhiamboctrl.github.io/Richard_Odhiambo/`. (Renamed from Odhis1099/Richard_portfolio on 2026-11-30.)
- Plan and decisions: `docs/PLAN.md`. Test against the export with `npm run build && npm test` (served under the base path by `scripts/serve-out.mjs`).
