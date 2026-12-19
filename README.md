# Learnook website

Marketing site for Learnook. Next.js (App Router) + Tailwind CSS, static export, hosted on GitHub Pages.

- Edit text in `content/site.ts`. Colours, radii and shadows are tokens in `app/globals.css`.
- `npm install && npm run dev` to work locally (served under `/iOS-Homeschooling-Website`).
- `npm run build` writes the static site to `out/`.
- Live site is served from the `gh-pages` branch (Settings → Pages → Source: *Deploy from a branch* → `gh-pages` / root). To rebuild it: `npm run build`, then publish the contents of `out/` (including `.nojekyll`) to `gh-pages`.
- To deploy automatically instead, copy `docs/github-pages-workflow.yml` to `.github/workflows/deploy.yml` and set Pages source to *GitHub Actions*.

