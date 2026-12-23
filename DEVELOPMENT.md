# Development

## Requirements

- Node.js 22.12 or newer in the Node 22 line (or Node.js 20.19 or newer).
- npm, installed with Node.js.
- Python 3 for the existing and generated-site checks.

## Local commands

```sh
npm ci
npm run dev
npm run build
npm run preview
npm test
```

`npm run dev` starts Vite for the React source in `react-app/`. `npm run build` type-checks and writes the static site to `dist/`. `npm run preview` serves that production build. `npm test` rebuilds the site, then checks both the preserved static source pages and the generated React output.

The Vite production base is `/SuttonB-000/`, matching this GitHub Pages project site. Local development serves at `/`.

## GitHub Pages publishing

The workflow at `.github/workflows/pages.yml` builds and checks the site on pushes to `main`, uploads `dist/` as a Pages artifact, then deploys it. In repository Settings → Pages, select **GitHub Actions** as the publishing source before using the workflow for a live deployment. The workflow does not commit `dist/`; it publishes the build artifact directly.

After a workflow run, check the build and deploy jobs in the Actions tab. The deployed page routes are the homepage, `projects/money-bags.html`, `projects/secure-packager.html`, `projects/SecretScannerPy/SecretScanner.html`, and `404.html`.
