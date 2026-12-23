# React Rebuild Handoff

Unless shown as a clickable relative link, paths below are relative to the repository root.

## Status

The React rewrite is implemented and live on GitHub Pages. Sutton reports that the GitHub Actions build and deployment completed successfully. The Pages publishing source is GitHub Actions.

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
- Production base path is `/SuttonB-000/`; local development uses `/`.
- Project content and typed page data are in `../react-app/src/data/projects.tsx`.
- Shared components are in `../react-app/src/components/`; page components are in `../react-app/src/pages/`.
- React stylesheet is `../react-app/src/styles.css`, migrated from the root `../styles.css` and aligned with `STYLE-GUIDE.md`.
- Existing image assets are copied under `../public/assets/` and included in the build.
- Root HTML pages remain in the repository as reference/legacy sources. The deployed site is built from the React app.

## Routes

- `/` — portfolio homepage
- `/projects/money-bags.html` — Money Bags write-up
- `/projects/secure-packager.html` — Secure Packager write-up
- `/projects/SecretScannerPy/SecretScanner.html` — Secret Scanner write-up
- `/404.html` — custom not-found page

## Deployment

Workflow: `../.github/workflows/pages.yml`.

It runs on pushes to `main` and manual dispatch. The build job runs `npm ci` and `npm test`, uploads `dist/` as the Pages artifact, and the deploy job publishes it. GitHub repository Settings → Pages should remain set to **GitHub Actions**.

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
- Do not add Secret Scanner to featured projects unless asked; it is currently a standalone write-up.
- Keep unfinished write-up notices intact unless Sutton supplies verified content.
- Check the GitHub Actions deployment after future pushes to `main`.
