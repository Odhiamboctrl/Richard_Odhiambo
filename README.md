# Start here

This folder is the starting point for Richard Odhiambo's portfolio repository.

1. Create an empty folder, copy everything from this package into it (including the hidden `.github` folder), and run `git init`.
2. Add your portrait at `public/images/richard-portrait.jpg` and your CV, with the phone number removed, at `public/cv.pdf`.
3. Open the folder in Claude Code and paste:

   > Read CLAUDE.md and docs/HANDOFF.md in full, then start Phase 1 in plan mode. Stop at the end of each phase for my review.

4. When Phase 7 is done, create a public GitHub repository, push to `main`, and set **Settings → Pages → Source** to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

Claude Code will replace this README with the project README in Phase 7.
