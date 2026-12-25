# React Rebuild Implementation Plan

Repository paths in this plan refer to the project root unless a path is explicitly linked relative to this document.

> **Hosting update (2026-12-24):** This document records the completed GitHub Pages migration as historical project context. The intended current host is the Cloudflare Worker `suttonb-000.sttnbonte0.workers.dev`, with `suttoncodes.com` attached as a production custom domain according to the Cloudflare dashboard screenshot supplied by Sutton. The repository still contains a GitHub Pages workflow; the Worker deployment configuration and production build connection have not yet been verified. See `DEVELOPMENT.md` and `ReactRebuild-Handoff.md` for current status.

## Goal

Rewrite this portfolio as a maintainable React and TypeScript site while preserving its current content, visual style, accessibility behavior, project links, and GitHub Pages compatibility. Keep the current URL paths working so existing links remain valid.

## Project findings

The current site is hand-authored HTML with one shared stylesheet and no build system. The main pages are:

- `index.html` — homepage, featured Money Bags and Secure Packager projects, and About section.
- `projects/money-bags.html` — Money Bags write-up and four screenshots.
- `projects/secure-packager.html` — Secure Packager write-up and two screenshots.
- `projects/SecretScannerPy/SecretScanner.html` — standalone Secret Scanner write-up; currently not linked from the homepage.

Shared styles and design conventions are in `styles.css` and `STYLE-GUIDE.md`. Existing local checks are in `tests/test_project_pages.py`; they validate current HTML source, links, article content, and image metadata. The React setup now lives in `react-app/` so the current HTML remains intact while migration proceeds.

## Decisions

- Use **React + TypeScript + Vite**.
- Keep the site statically hosted on GitHub Pages; do not add a server requirement.
- Client-rendered React is sufficient for search previews for now; give each page its own title and description in its HTML entry.
- Add a custom `404.html` page for unknown URLs.
- Target current Safari as the stated browser support target and verify the site in Safari. Keep in mind that the Secure Packager demo's browser APIs may need a more specific minimum Safari version if that app's compatibility is included in this portfolio target.
- Project and resource links open in the same tab unless a later requirement says otherwise.
- Preserve the existing `.html` route paths, including the deeper Secret Scanner path. Use Vite multi-page HTML entry points that mount the shared React application and select the right page from the browser pathname. Do not depend on server-side route fallback.
- Keep content in typed project data and shared React components. Avoid adding a content management system or unnecessary UI dependencies.
- Keep the existing design tokens, writing, images, and accessibility conventions as the baseline. Make visual or editorial changes separately from the structural migration.

## Target structure

```text
react-app/                         # Isolated Vite root during migration
  index.html
  projects/
    money-bags.html
    secure-packager.html
    SecretScannerPy/SecretScanner.html
  src/
  main.tsx                         # App bootstrap and route selection
  App.tsx                          # Chooses homepage or write-up view
  data/
    projects.ts                    # Typed project descriptions and resources
  components/
    SiteHeader.tsx
    SiteFooter.tsx
    ProjectCard.tsx
    ProjectWriteup.tsx
    ScreenshotFigure.tsx
  pages/
    HomePage.tsx
    MoneyBagsPage.tsx
    SecurePackagerPage.tsx
    SecretScannerPage.tsx
  styles.css                       # Migrated shared styles and tokens
public/
  assets/                          # Existing images, copied without renaming
dist/                              # Generated build output; do not commit
```

The original root HTML remains the live source until content migration is complete. The isolated `react-app/` entry pages build to the same paths in `dist/`. The exact split between `App.tsx` and page components can be adjusted during implementation, but route-specific content should not be mixed into generic layout components.

## Implementation phases

### Phase 1: Baseline and setup — complete

1. Record the current route paths, titles, meta descriptions, section IDs, links, image paths, dimensions, alt text, and captions.
2. Preserve any existing working-tree edits before restructuring files. The original hand-authored pages remain in place during the migration.
3. Add `package.json`, TypeScript configuration, and Vite configuration with development, build, and preview scripts.
4. Configure Vite's production base path as `/SuttonB-000/`; local development uses `/`.
5. Add React HTML entry scaffolds under `react-app/` for all four existing routes. Each loads the shared React entry point, which selects a temporary scaffold page from `window.location.pathname`.

The initial React pages are scaffolds only. They do not replace the live static content until later phases migrate the site and the deployment source changes.

### Phase 2: Shared shell and styling — complete

1. Move the current `styles.css` into the React source tree without redesigning it.
2. Preserve the color tokens, typography, column width, card treatment, spacing, responsive behavior, underlined links, focus outline, and image constraints from `STYLE-GUIDE.md`.
3. Build shared header, footer, project card, write-up, and screenshot components using semantic HTML (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`).
4. Keep all external links descriptive and all interactive links keyboard accessible with the existing target sizing.

Phase 2 establishes the shared components and visual system. Project-specific card and screenshot components are ready to use; the actual content will be connected during Phase 3.

### Phase 3: Content migration — complete

1. Create TypeScript interfaces for project summaries, project resources, screenshots, and write-up sections.
2. Move the homepage's Money Bags and Secure Packager card content into typed data, retaining current ordering and wording.
3. Move each project write-up into route-specific data or page modules. Preserve incomplete-section notices exactly; do not invent technical decisions, challenges, or claims.
4. Preserve the Secret Scanner route and standalone status. Do not add it to featured projects as part of the rewrite.
5. Copy existing image assets into `public/assets` without renaming them. Retain intrinsic width and height, descriptive alt text, captions, and lazy loading where already used.
6. Keep relative links and resource destinations correct, including return links to the homepage projects section.

Phase 3 content is implemented in `react-app/src/data/projects.tsx` and the homepage/project page components. The original HTML files remain in the repository as reference and for legacy-source checks; GitHub Pages now publishes the React build.

### Phase 4: Page metadata and routes — complete

1. Ensure each generated HTML entry has an appropriate page title, viewport declaration, and description metadata.
2. Render the homepage at `/` and write-ups at their existing `.html` routes.
3. Verify direct navigation and refresh on each route on the static preview server; route behavior must not rely on navigation from the homepage first.
4. Preserve section fragment IDs so links to project sections continue to work.

Phase 4 adds a generated `404.html`, routes unknown paths to a not-found view, and keeps all original section IDs. The four content routes have dedicated HTML entries with page-specific titles and descriptions.

### Phase 5: Checks and deployment — complete

1. Update the project documentation with install, development, build, preview, and deployment commands.
2. Replace or adapt `tests/test_project_pages.py`, because it currently parses hand-authored HTML source. Check the built output instead, or add suitable React/build-level checks.
3. Build the production site and check that all four pages are emitted at the expected paths.
4. Check internal links, fragments, and local image requests in the built output. Confirm project content, screenshots, metadata, and resource links remain present.
5. Run the site locally and inspect desktop and narrow viewport layouts, keyboard focus, and image scaling.
6. Add a GitHub Actions Pages workflow that installs dependencies, runs the production build and checks, and deploys the generated `dist` artifact. Configure GitHub Pages to use **GitHub Actions** as its deployment source. Preserve the repository subpath configuration.
7. Verify the deployed site after publishing, especially direct links to the nested Secret Scanner route and the two project pages.

The GitHub Pages source has been switched to GitHub Actions. Sutton reports the workflow completed successfully and the React site is live.

### Recommended publishing model

Before the rewrite, GitHub Pages serves the committed static files from the repository. After the rewrite, keep the React source, public assets, and workflow in the repository; have GitHub Actions build the site and publish the generated `dist` directory as a Pages artifact. Do not commit generated build output as a second maintained copy of the site. A normal push to the publishing branch should trigger build, then deploy; review the Actions run if the live site does not update.

The rollout was completed after confirming the Vite build contains the existing routes and assets, adding the workflow, and changing the Pages source to GitHub Actions.

## Acceptance criteria

- `npm run build` succeeds and emits the homepage and all three detail pages at the existing paths.
- The homepage contains the same two featured projects in the same order with equivalent copy and working links.
- Money Bags and Secure Packager detail pages retain their current screenshots, captions, alt text, dimensions, sections, and project resource links.
- Secret Scanner remains reachable at `projects/SecretScannerPy/SecretScanner.html` and its existing content is preserved.
- The visual system follows `STYLE-GUIDE.md`, including narrow-screen layout, readable text, visible underlines and focus styles, and semantic landmarks.
- All assets and internal links work when served from the GitHub Pages repository subpath.
- Directly opening or refreshing any detail route loads the right page without a 404.
- Automated checks cover generated routes, required content, local assets, and links.

## Risks and handling

- **GitHub Pages path prefix:** Set and verify Vite's `base` value and inspect built URLs under the repository path.
- **Deep `.html` route preservation:** Keep dedicated HTML build entries instead of relying on SPA fallback.
- **Regression in editorial details:** Compare migrated copy and project evidence against the current pages; keep unfinished sections marked as unfinished.
- **Tests tied to source HTML:** Update checks to examine the generated site, since JSX does not preserve the current source markup for Python's HTML parser.
- **Image path or metadata loss:** Keep original filenames and explicitly carry over dimensions, alt text, captions, and lazy-loading behavior.

## Completion record

- Phase 1 setup implemented: React, TypeScript, Vite scripts/configuration, four route entry scaffolds, and generated-file ignores.
- Verified with `npm run build`; TypeScript checking and Vite production build succeeded, emitting all four expected HTML paths under `dist/`.
- Phase 2 implemented: shared header and footer, project-card, write-up, and screenshot components; the existing stylesheet is carried into the React app; added a keyboard-visible skip link and copied the GitHub icon to `public/assets/`.
- Verified again with `npm run build`; TypeScript checking and Vite production build succeeded after the shared component changes.
- Phase 3 implemented: migrated homepage cards and About copy, all three project write-ups, screenshots and figure metadata, resource links, and unfinished-section notices into typed React data and page components. Existing image files are copied under `public/assets/` with their original paths.
- Verified with `npm run build`; TypeScript checking and Vite production build succeeded after content migration.
- Phase 4 implemented: distinct metadata remains in each page entry, all existing route and fragment paths are retained, and a custom `404.html` plus not-found view is included.
- Verified with `npm run build` and Vite preview requests to the homepage, all three project HTML paths, and `404.html`; the generated entries returned their expected page titles.
- GitHub Pages is now configured to publish through GitHub Actions; Sutton reports the workflow succeeded and the React site is live.
- Phase 5 implementation completed: added developer commands, generated-output checks, and the Pages workflow. `npm ci`, `npm test`, and `git diff --check` pass; all nine Python checks pass.
- Reviewed the built homepage and Money Bags detail page in Safari using a local server mapped to the GitHub Pages repository prefix. Confirmed the content and screenshots render, the project link stays in the same tab, and the skip link is visible on keyboard focus.
- No known deployment blocker remains. Continue to check the Actions workflow after future pushes to `main`.
