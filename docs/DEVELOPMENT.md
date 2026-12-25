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

The Vite production base is `/`, matching the Cloudflare custom domain root. Local development also serves at `/`.

## Cloudflare hosting

The Cloudflare dashboard screenshot supplied on 2026-12-24 shows a production Worker at `suttonb-000.sttnbonte0.workers.dev`, preview URLs under `*-suttonb-000.sttnbonte0.workers.dev`, and the custom domain `suttoncodes.com` attached to the production Worker. The screenshot confirms the dashboard configuration; it does not by itself verify which commit is deployed or how this repository is connected to that Worker.

The repository still contains `.github/workflows/pages.yml`, which builds and deploys to GitHub Pages. That workflow is not a Cloudflare deployment. Before treating Cloudflare as the source of the live site, document the Worker build/deploy method and confirm the deployed routes. The Vite build output is `dist/`; the app's current routes are `/`, `/contact.html`, `/projects/money-bags.html`, `/projects/secure-packager.html`, `/projects/SecretScannerPy/SecretScanner.html`, and `/404.html`.

Cloudflare Workers can serve the static build and provide server-side endpoints. Keep any contact-form recipient address and email-provider credentials in Worker secrets or bindings, not in the React bundle. See the [Cloudflare Workers Static Assets documentation](https://developers.cloudflare.com/workers/static-assets/) and [Workers secrets documentation](https://developers.cloudflare.com/workers/configuration/secrets/).
