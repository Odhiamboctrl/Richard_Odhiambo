# Richard Odhiambo, AI Engineer: portfolio

A static Next.js site deployed to GitHub Pages at **https://odhiamboctrl.github.io/Richard_Odhiambo/**.

- Spec: [`docs/HANDOFF.md`](docs/HANDOFF.md). Build plan and decisions: [`docs/PLAN.md`](docs/PLAN.md).
- Design source of truth: `docs/design/*.dc.html`. All copy lives in `content/` and is checked against the designs.

## Local commands

| Command          | What it does                                                             |
| ---------------- | ------------------------------------------------------------------------ |
| `npm install`    | Install dependencies (Node 22+; CI uses Node 24)                         |
| `npm run dev`    | Dev server at http://localhost:3000                                      |
| `npm run build`  | Static export to `out/` (runs `scripts/flatten-segments.mjs` afterwards) |
| `npm run serve`  | Serve `out/` like GitHub Pages (base path, gzip, 404 page) on port 4173  |
| `npm run lint`   | Copy check against the designs, ESLint, Prettier                         |
| `npm test`       | Playwright smoke, interaction, layout and axe tests against `out/`       |
| `npm run format` | Prettier write                                                           |

To build and test exactly as production does (PowerShell):

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/Richard_Odhiambo"; npm run build; npm test
```

`npx playwright install chromium` is needed once before the first `npm test`.

To regenerate the social preview after changing the hero: `npm run build`, then `node scripts/og-image.mjs`.

## Versions

| Package                                | Version         |
| -------------------------------------- | --------------- |
| next                                   | 16.4.6          |
| react / react-dom                      | 19.3.0          |
| tailwindcss / @tailwindcss/turbopack   | 4.3.3           |
| typescript                             | 5.9.3           |
| eslint / eslint-config-next            | 9.39.5 / 16.4.6 |
| prettier / prettier-plugin-tailwindcss | 3.10.1 / 0.8.1  |
| @playwright/test                       | 1.65.1          |
| @axe-core/playwright                   | 4.14.1          |

GitHub Actions: `checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`.

## How it is built

- `output: "export"`, `trailingSlash: true`, unoptimised images. The base path comes from `NEXT_PUBLIC_BASE_PATH`; use `next/link` for pages and `withBasePath()` (`lib/paths.ts`) for raw asset URLs.
- Server components by default. Client islands: cursor, hero ambience controller, agent console, experience explorer, case cards, systems map, project carousel, build stepper, contact form.
- Pointer effects share one listener and one `requestAnimationFrame` loop (`lib/usePointer.ts`). Hero animations start after the page is idle and pause off-screen. Everything respects `prefers-reduced-motion`.
- Layout matches the prototype at 1440px. `app/globals.css` uses the browser-default `content-box` sizing the designs were drawn with.
- `scripts/flatten-segments.mjs` works around Next 16 writing prefetch files in nested folders while the client requests flat names, which would otherwise 404 on Pages.

## Deploy

`.github/workflows/deploy.yml` lints, builds and tests on every push. Only pushes to `main` deploy.

### One-time setup (Richard)

1. Push this repository to `main` on `Odhiamboctrl/Richard_Odhiambo`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Re-run the latest workflow from the **Actions** tab if it ran before Pages was enabled.

### Contact form

The form posts to Formspree form `mdegrlnn`. The ID is public and lives in `.env.production`. To use a different form, set a repository variable `NEXT_PUBLIC_FORMSPREE_ID` (**Settings → Secrets and variables → Actions → Variables**), which overrides the file. To hide the form, delete the line from `.env.production` and leave the variable unset: the section then shows only email, LinkedIn and the CV.

### Custom domain (optional)

1. Add `public/CNAME` containing the domain, and point the domain's DNS at GitHub Pages.
2. Nothing to change in the workflow: on `main` it takes the base path from `configure-pages`, which is empty for a custom domain.
3. Change `site.url` in `content/site.ts` to the new origin (it drives canonical URLs, the sitemap and OG tags).

## Supplied assets

- `public/cv.pdf`: Richard's CV, with no phone number.
- `public/images/richard-portrait*.jpg` and `richard-avatar.jpg`: cropped from Richard's photo.
- `public/og-image.png`: rendered from the hero by `scripts/og-image.mjs`.
