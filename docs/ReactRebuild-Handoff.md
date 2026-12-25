# React Rebuild Handoff

Unless shown as a clickable relative link, paths below are relative to the repository root.

## Status

The React rewrite is implemented. The Cloudflare dashboard screenshot supplied on 2026-12-24 shows a production Worker at `suttonb-000.sttnbonte0.workers.dev` with `suttoncodes.com` attached as a custom domain. This is the intended hosting target. The repository still has a GitHub Pages workflow, so the Cloudflare build/deploy connection and currently served commit have not been verified from repository configuration.

The last local verification recorded for this work was:

```sh
npm ci
npm test
git diff --check
```

`npm test` builds the site and runs nine Python checks. All passed. Safari was used to inspect the homepage and Money Bags detail page at the GitHub Pages repository path; content and screenshots rendered, project links stayed in the same tab, and the keyboard skip link was visible on focus.

## Architecture

- React + TypeScript + Vite; package and versions are locked in `../package-lock.json`.
- Vite source root: `../react-app/`.
- Vite output: `../dist/` (ignored by Git; never commit the generated output).
- The Vite build emits dedicated HTML files for the existing routes, so direct navigation does not depend on an SPA fallback.
- Vite builds with base path `/`, matching the Cloudflare custom domain root; local development also uses `/`.
- Project content and typed page data are in `../react-app/src/data/projects.tsx`.
- Shared components are in `../react-app/src/components/`; page components are in `../react-app/src/pages/`.
- React stylesheet is `../react-app/src/styles.css`, migrated from the root `../styles.css` and aligned with `STYLE-GUIDE.md`.
- Existing image assets are copied under `../public/assets/` and included in the build.
- Root HTML pages remain in the repository as reference/legacy sources. The deployed site is built from the React app.

## Routes

- `/` — portfolio homepage
- `/contact.html` — contact form page (submission endpoint still needs Cloudflare Worker integration)
- `/projects/money-bags.html` — Money Bags write-up
- `/projects/secure-packager.html` — Secure Packager write-up
- `/projects/SecretScannerPy/SecretScanner.html` — Secret Scanner write-up
- `/404.html` — custom not-found page

## Deployment status

Cloudflare dashboard evidence: production Worker URL `suttonb-000.sttnbonte0.workers.dev`, preview Worker URL pattern `*-suttonb-000.sttnbonte0.workers.dev`, and custom domain `suttoncodes.com` attached to production.

The repository workflow at `../.github/workflows/pages.yml` still deploys to GitHub Pages. It runs on pushes to `main` and manual dispatch, runs `npm ci` and `npm test`, then publishes `dist/` as a Pages artifact. Do not treat this workflow as deploying to Cloudflare. Record the Worker deployment method once confirmed.

## Useful commands

```sh
npm ci
npm run dev
npm run build
npm run preview
npm test
```

## Follow-up guidance

- Keep `ReactRebuild.md` and this handoff aligned if deployment or architecture changes.
- For site changes, consult `../AGENTS.md` and `STYLE-GUIDE.md` first.
- Preserve the current URLs, asset base path, per-page metadata, and section fragment IDs.
- Secret Scanner now has a homepage featured-project card linking to its existing write-up.
- Keep unfinished write-up notices intact unless Sutton supplies verified content.
- Confirm which service is authoritative for production and document the Cloudflare Worker deployment path.
- Align Vite's base path with the custom domain root before the next production build.
