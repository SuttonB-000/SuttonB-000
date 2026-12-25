# Website style guide

This guide documents the visual and editorial style used by the Sutton Bonte portfolio. It lives under `docs/`; source paths below are relative to the repository root. The active React styles are in `react-app/src/styles.css`. The legacy static stylesheet is `../styles.css`, `../_template.html` is the old page scaffold, and old write-ups live under `../projects/`.

## Design direction

The site should feel clear, calm, and practical. Use a warm off-white page, white content surfaces, dark readable text, and a restrained teal for links and small accents. Keep the layout simple so the projects and their explanations stay prominent. Avoid decorative effects that compete with the content.

## Color palette

| Use | CSS token | Value |
| --- | --- | --- |
| Page background | `--background` | `#faf9f6` |
| Card and control surface | `--surface` | `#ffffff` |
| Main text | `--text` | `#252d30` |
| Supporting text | `--muted` | `#505e63` |
| Links and accents | `--accent` | `#086b63` |
| Link hover | `--accent-hover` | `#044d47` |
| Rules and borders | `--border` | `#d9dfdc` |

Keep these values centralized in `:root` in `../react-app/src/styles.css`. Use the accent for links, list markers, and focus outlines; use borders to separate regions and define cards. Do not use color alone to communicate a link or state.

## Typography

- Body copy uses the system sans-serif stack: Segoe UI, Helvetica Neue, Arial, then the platform sans-serif default.
- The main page title uses Georgia or the system serif fallback. Keep its weight regular and its letter spacing slightly tight for a personal, understated character.
- Body text is `1rem` with a `1.7` line height. The introductory paragraph is `1.125rem` and muted.
- Use responsive `clamp()` sizing for the main title so it scales between narrow and wide screens.
- Headings use a `1.2` line height and tight tracking. Keep heading text balanced and concise.
- Paragraphs have consistent bottom spacing. Long text measures should stay around 62–70 characters where practical.

## Layout and spacing

- Center the header, main content, and footer in a shared column up to `58rem` wide, with a `1.25rem` gutter on each side.
- Use generous responsive padding above and below the homepage introduction. Separate major page sections with vertical space and a thin border.
- Project cards use a white surface, a subtle border, a `0.5rem` corner radius, and responsive internal padding. Stack cards vertically with a `1.5rem` gap.
- On project detail pages, keep the same shared width. Put the write-up inside a card and separate its sections with space and a top border.
- Avoid fixed-width content that forces horizontal scrolling. Images should scale to their container; detail-page screenshots are centered and capped at `40rem` high.

## Components

### Header

The homepage header presents the portfolio owner's name, a short first-person introduction, and a small set of quick links. Keep the introduction concrete and brief. Detail-page headers begin with a return link, followed by the project name, one-sentence summary, status when relevant, and project resource links.

### Project cards

Each homepage project card follows a consistent order: project name, plain-language purpose, current status or limitation when useful, personal contribution, key features, important caveats, then action links. Use headings and lists to make scanning easy. Keep current functionality distinct from planned work.

Follow the markup pattern in `../react-app/src/pages/HomePage.tsx` and `../react-app/src/components/ProjectCard.tsx`: put each featured project in its own `<article>` inside the projects section. Use an `<h3>` for the project name, paragraphs for purpose, status, contribution, and limitations, an `<h4>` followed by a list for features, and descriptive links for source code, a live app when available, and the project write-up. Omit details that do not apply; do not invent status, features, or limitations.

### Project write-ups

Use the shared React components in `../react-app/src/components/` and page components in `../react-app/src/pages/` when updating the active site. Historical HTML scaffolds remain at `../_template.html` and `../projects/_template.html`. Project write-ups can include screenshots, technical decisions, and challenges. Use real evidence and explain what a screenshot demonstrates. Do not state that a behavior was tested unless it was actually verified. Keep unfinished sections clearly marked until they are complete.

### Links and controls

Links are teal and underlined. Hover changes the teal to the darker hover token. Keyboard focus has a visible `3px` outline with offset. Interactive links should have at least a `44px` high target; the footer icon link uses a `48px` square target. Link labels should describe their destination, rather than relying on “click here.”

### Images

Images are block-level, responsive, and preserve their intrinsic ratio. For project screenshots, use a `figure` with meaningful alt text and a factual `figcaption`. Supply the image's real width and height, and lazy-load below-the-fold images. Use invented demo data and exclude secrets or private information.

## Responsive behavior

The layout is fluid by default: the shared column narrows to the available viewport, cards retain comfortable gutters, and links can wrap. Use responsive type and padding rather than introducing separate fixed mobile layouts. Check narrow screens for readable line lengths, visible focus, and the absence of horizontal scrolling.

## Accessibility

- Keep semantic landmarks: `header`, `nav`, `main`, `section`, `article`, and `footer`.
- Maintain a logical heading order and provide section labels where a heading is referenced by a landmark.
- Preserve visible underlines, clear focus outlines, and sufficiently large link targets.
- Give informative images useful alt text; use empty alt text for decorative images.
- Keep text readable against its surface and never communicate status through color alone.
- Do not add motion or animation without a clear need. The current site intentionally uses no animations or external fonts.

## Editorial voice

Write in a direct, first-person, practical voice. Explain what a project does in familiar language before introducing technical terms. Be specific about Sutton's contribution, the current state, and limitations. Distinguish implemented behavior from plans, demos from production software, and observed results from assumptions. Avoid inflated claims, unexplained jargon, and claims of security or reliability that have not been independently established.

## Change workflow

Update shared React tokens and rules in `../react-app/src/styles.css` instead of adding one-off colors or competing component styles. Keep common presentation in the shared components. The legacy HTML files are reference-only while the deployed site uses the Vite build. The intended production host is Cloudflare Worker `suttonb-000.sttnbonte0.workers.dev` with custom domain `suttoncodes.com`; Vite currently uses the root base path `/` for that custom domain.
