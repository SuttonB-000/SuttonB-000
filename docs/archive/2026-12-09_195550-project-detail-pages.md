# Featured project detail pages

## Goal

Add a reusable, plain-HTML project write-up structure and a separate detail page for each featured project, without changing the existing homepage write-ups.

## Current context and confirmed requirements

- Workspace: `/Users/suttonbonte/Documents/SuttonB-000`.
- The site is deployed on GitHub Pages, according to the user. No deployment configuration was inspected or changed.
- `index.html` contains two featured `<article>` elements: Money Bags and Secure Packager. Preserve all existing text, feature lists, limitations, source links, and demo links. Only append a project-specific write-up link to each article.
- `styles.css` supplies the shared cream/teal palette, typography, responsive page width, article styling, and keyboard focus indicators. Reuse it; do not redesign the homepage.
- Existing images: `assets/SecurePackageOverview.png`, `assets/SecurePackageEncrypt.png`, and `assets/github_icon.png`. No Money Bags screenshot is present.
- `project-writeups.md` contains useful prompts but explicitly warns against inventing engineering rationale or treating source inspection as runtime verification.
- Git status was clean during planning. There is no tracked package manifest, build system, or test suite. Python 3 and Node are available; choose Python standard-library tests to avoid dependencies.
- Scope: reusable page template, two initial detail pages, homepage navigation, scoped styles, authoring instructions, and local verification. No backend, editor, framework, JavaScript, build step, automatic page generation, or deployment changes.
- Content assumption: initial pages may contain clearly labeled unfinished editorial sections. The user has not supplied actual technical decisions or challenges. Do not invent them or present drafts as completed case studies.

## Architecture / proposed approach

Use `projects/money-bags.html` and `projects/secure-packager.html`, with shared styling in `styles.css` and a copyable `projects/_template.html`. Each detail page uses the same reading-oriented layout: project overview, screenshots, technical decisions, challenges, source/demo links, and navigation back to Featured Projects. All local URLs are relative, so the site works both at a domain root and below a GitHub Pages repository prefix.

Reusable means a documented HTML template, not a runtime component system. Small repeated semantic HTML is intentional; CSS is centralized and no templating/build dependency is introduced.

## Acceptance criteria

1. Homepage content remains unchanged except for one new, clearly named write-up link per featured article.
2. Both links open real standalone HTML documents; browser Back and explicit return links work.
3. Detail pages have distinct titles/descriptions, exactly one h1, a main landmark, screenshot/decision/challenge sections, and source links.
4. Secure Packager uses the existing genuine screenshots with meaningful alt text and captions after visual inspection. Money Bags uses an honest text notice until a real image is supplied; no broken image or synthetic screenshot.
5. Unwritten rationale and challenges are explicitly marked unfinished. No invented first-person claims, performance figures, runtime results, or features.
6. Template and authoring guide make adding another project a copy/edit/link process without code generation or dependencies.
7. Shared CSS leaves the homepage layout intact. New pages have no horizontal scrolling at 375px and 1280px; screenshots remain readable and do not overflow.
8. Local paths and fragments resolve, including under a simulated repository prefix. Keyboard navigation has visible focus.
9. Tests and browser checks are actually run during implementation; failures/blockers are reported, not described as passes.

## Step-by-step tasks

Each numbered task is a roughly 2–5 minute focused edit/check slice. Tasks containing paired RED/GREEN edits must be performed in order. Commit only the explicit files named, and never commit unrelated user changes. Commands below are instructions for implementation, not commands executed during planning.

### 1. Add a minimal regression harness

Create `tests/test_project_pages.py` with the following complete initial content. This captures the current homepage articles, ignoring only the two proposed links, before changing production HTML.

```python
import json
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DETAILS = {
    'Money Bags': 'projects/money-bags.html',
    'Secure Packager': 'projects/secure-packager.html',
}
NEW_LINKS = set(DETAILS.values())


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.starts = []
        self.ids = set()
        self.articles = []
        self.article = None
        self.skip_link = False
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.starts.append((tag, attrs))
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        if tag == 'article':
            self.article = []
        if tag == 'a' and attrs.get('href') in NEW_LINKS:
            self.skip_link = True
        if self.article is not None and not self.skip_link:
            self.article.append(['start', tag, sorted(attrs.items())])

    def handle_endtag(self, tag):
        if self.skip_link:
            if tag == 'a':
                self.skip_link = False
            return
        if self.article is not None:
            self.article.append(['end', tag])
        if tag == 'article' and self.article is not None:
            self.articles.append(self.article)
            self.article = None

    def handle_data(self, data):
        text = ' '.join(data.split())
        if text and self.article is not None and not self.skip_link:
            self.article.append(['text', text])


class ProjectPagesTests(unittest.TestCase):
    def test_existing_homepage_articles_are_preserved(self):
        baseline = json.loads(
            (ROOT / 'tests/homepage-articles.json').read_text(encoding='utf-8')
        )
        # JSON round-trip normalizes attribute tuples to lists.
        current = json.loads(json.dumps(Document(ROOT / 'index.html').articles))
        self.assertEqual(baseline, current)


if __name__ == '__main__':
    unittest.main()
```

Capture the baseline once, before modifying `index.html`:

```sh
python3 -c 'import json,sys; sys.path.insert(0,"tests"); from test_project_pages import Document,ROOT; (ROOT/"tests/homepage-articles.json").write_text(json.dumps(Document(ROOT/"index.html").articles, indent=2)+"\n", encoding="utf-8")'
python3 -m unittest discover -s tests -v
```

Expected: one passing preservation test. This is a regression baseline, not the RED test for a new feature. Do not regenerate the baseline after changing the homepage.

```sh
git add tests/test_project_pages.py tests/homepage-articles.json
git commit -m "test: capture featured project content baseline"
```

### 2. RED: specify standalone detail-page structure

Append this method inside `ProjectPagesTests` before the `if __name__` block:

```python
    def test_detail_documents_have_required_structure(self):
        for name, relative in DETAILS.items():
            with self.subTest(project=name):
                path = ROOT / relative
                self.assertTrue(path.is_file(), relative)
                doc = Document(path)
                self.assertEqual(1, sum(t == 'h1' for t, _ in doc.starts))
                self.assertEqual(1, sum(t == 'main' for t, _ in doc.starts))
                self.assertTrue({'screenshots', 'technical-decisions', 'challenges'} <= doc.ids)
                self.assertTrue(any(t == 'link' and a.get('href') == '../styles.css'
                                    for t, a in doc.starts))
                self.assertTrue(any(t == 'a' and a.get('href') == '../index.html#projects'
                                    for t, a in doc.starts))
                text = path.read_text(encoding='utf-8')
                self.assertIn(f'<title>{name} | Sutton Bonte</title>', text)
                self.assertIn('name="description"', text)
```

Run `python3 -m unittest discover -s tests -v`.
Expected: preservation passes; structural test fails with the missing detail file paths, not an import or syntax error. Do not commit the failing state.

### 3. GREEN: create the reusable document and initial pages

Create `projects/_template.html` with this complete HTML:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PROJECT_NAME | Sutton Bonte</title>
    <meta name="description" content="PROJECT_DESCRIPTION">
    <link rel="stylesheet" href="../styles.css">
  </head>
  <body class="project-page">
    <header>
      <nav class="intro-links" aria-label="Portfolio navigation">
        <a href="../index.html#projects">Back to featured projects</a>
      </nav>
      <h1>PROJECT_NAME</h1>
      <p>PROJECT_SUMMARY</p>
      <p class="writeup-status">Write-up in progress: technical decisions and challenges have not been documented yet.</p>
      <nav class="intro-links" aria-label="Project resources">
        <a href="PROJECT_SOURCE">View PROJECT_NAME source code</a>
      </nav>
    </header>
    <main id="main-content">
      <article class="project-writeup" aria-label="Project write-up">
        <section id="screenshots" aria-labelledby="screenshots-heading">
          <h2 id="screenshots-heading">Screenshots</h2>
          <p>Project screenshots have not been added yet.</p>
          <!-- Replace the notice with real figures. Use this structure:
          <figure>
            <img src="../assets/projects/PROJECT_SLUG/screen.png"
                 alt="Describe the visible interface and relevant state"
                 width="1200" height="800" loading="lazy">
            <figcaption>Explain what this real screenshot demonstrates.</figcaption>
          </figure>
          Use the image's actual pixel dimensions. Never publish a broken src.
          -->
        </section>
        <section id="technical-decisions" aria-labelledby="decisions-heading">
          <h2 id="decisions-heading">Technical decisions</h2>
          <p>This section is not written yet.</p>
          <!-- For each real decision, add an h3 and explain the problem,
               choice, reason, alternative, and downside. Ask Sutton for
               rationale; do not infer personal reasoning from source code. -->
        </section>
        <section id="challenges" aria-labelledby="challenges-heading">
          <h2 id="challenges-heading">Challenges encountered</h2>
          <p>This section is not written yet.</p>
          <!-- For each real challenge, add an h3 and explain the symptom,
               investigation, change, observed result, and lesson. Distinguish
               unresolved issues from fixes and actually verified results. -->
        </section>
      </article>
    </main>
    <footer>
      <nav class="project-return" aria-label="Return navigation">
        <a href="../index.html#projects">Back to featured projects</a>
      </nav>
    </footer>
  </body>
</html>
```

Copy the template to the two exact paths and replace tokens using the following values. Do not add a generator script or token system to production.

| Token | `projects/money-bags.html` | `projects/secure-packager.html` |
|---|---|---|
| PROJECT_NAME | Money Bags | Secure Packager |
| PROJECT_DESCRIPTION | Money Bags Android budgeting project: screenshots, technical decisions, and development challenges. | Secure Packager browser encryption demo: screenshots, technical decisions, and development challenges. |
| PROJECT_SUMMARY | An in-progress Android budgeting app for allocating income to named budget bags and recording spending. | A browser-based React and TypeScript demo for encrypting text and files into downloadable packages. |
| PROJECT_SOURCE | https://github.com/SuttonB-000/MoneyBagsAndroidApp | https://github.com/SuttonB-000/Secure-Packager-WebApp |

PROJECT_SLUG exists only in the commented example; replace it with `money-bags` or `secure-packager` in the corresponding copy. Leave template tokens in `_template.html` deliberately.

On Secure Packager only, add this resource link after its source link:

```html
<a href="https://suttonb-000.github.io/Secure-Packager-WebApp/">View the Secure Packager App</a>
```

Run `python3 -m unittest discover -s tests -v`.
Expected: both tests pass. Confirm both page descriptions are project-specific and no active token placeholders remain in the two real pages.

```sh
git add projects/_template.html projects/money-bags.html projects/secure-packager.html tests/test_project_pages.py
git commit -m "feat: add reusable static project write-up pages"
```

### 4. RED/GREEN: connect the homepage without rewriting it

Add this method inside `ProjectPagesTests`:

```python
    def test_homepage_links_to_each_detail_page_once(self):
        doc = Document(ROOT / 'index.html')
        for relative in DETAILS.values():
            self.assertEqual(1, sum(t == 'a' and a.get('href') == relative
                                    for t, a in doc.starts), relative)
```

Run `python3 -m unittest discover -s tests -v`.
Expected: new test fails because the homepage has no detail links; other tests pass.

Append the following direct child link immediately before the closing `</article>` for Money Bags, without changing existing siblings:

```html
<a href="projects/money-bags.html">Read the Money Bags project write-up</a>
```

Append the following direct child link immediately before the closing `</article>` for Secure Packager:

```html
<a href="projects/secure-packager.html">Read the Secure Packager project write-up</a>
```

Run the same test command. Expected: all tests pass, including the untouched-content baseline. Inspect `git diff -- index.html`; only the two links and necessary whitespace should be added.

```sh
git add index.html tests/test_project_pages.py
git commit -m "feat: link featured projects to their write-ups"
```

### 5. RED/GREEN: validate local navigation and add real screenshots

Add this method inside `ProjectPagesTests`:

```python
    def test_secure_packager_has_captioned_real_screenshots(self):
        doc = Document(ROOT / 'projects/secure-packager.html')
        images = [a for t, a in doc.starts if t == 'img']
        self.assertEqual(
            {'../assets/SecurePackageOverview.png', '../assets/SecurePackageEncrypt.png'},
            {a.get('src') for a in images},
        )
        self.assertEqual(2, sum(t == 'figure' for t, _ in doc.starts))
        self.assertEqual(2, sum(t == 'figcaption' for t, _ in doc.starts))
        for attrs in images:
            self.assertTrue(attrs.get('alt', '').strip())
            self.assertTrue(attrs.get('width', '').isdigit())
            self.assertTrue(attrs.get('height', '').isdigit())

    def test_all_local_targets_and_fragments_exist(self):
        pages = [ROOT / 'index.html', ROOT / 'projects/_template.html']
        pages.extend(ROOT / p for p in DETAILS.values())
        for page in pages:
            doc = Document(page)
            for tag, attrs in doc.starts:
                key = 'src' if tag == 'img' else 'href'
                value = attrs.get(key)
                if not value:
                    continue
                parsed = urlsplit(value)
                if parsed.scheme or parsed.netloc or value == 'PROJECT_SOURCE':
                    continue
                self.assertFalse(parsed.path.startswith('/'), (page, value))
                target = (page.parent / unquote(parsed.path)).resolve() if parsed.path else page
                self.assertTrue(target.is_relative_to(ROOT), (page, value))
                self.assertTrue(target.is_file(), (page, value))
                if parsed.fragment:
                    self.assertIn(unquote(parsed.fragment), Document(target).ids, (page, value))
```

Run tests. Expected: screenshot test fails on the missing images; local link test passes. `Path.is_relative_to` requires Python 3.9+; check `python3 --version` before using the suite. If unavailable, replace only that assertion with `self.assertIn(ROOT, target.parents)`.

Inspect `assets/SecurePackageOverview.png` and `assets/SecurePackageEncrypt.png` with an image-viewing tool before writing alt text/captions. Read actual dimensions with:

```sh
sips -g pixelWidth -g pixelHeight assets/SecurePackageOverview.png assets/SecurePackageEncrypt.png
```

Expected: each existing PNG's actual pixelWidth/pixelHeight values, not assumed numbers. In `projects/secure-packager.html`, replace the screenshots notice and commented example with two `<figure>` elements using the template's exact figure structure. Set `src` to `../assets/SecurePackageOverview.png` and `../assets/SecurePackageEncrypt.png`; use actual dimensions, descriptive alt text, `loading="lazy"`, and captions faithful to the visible screens. The precise alt/caption wording depends on inspecting these real images; do not fabricate it during planning.

Keep the Money Bags text notice. Do not add an empty `img`, pretend screenshot, or broken placeholder asset. Confirm screenshots contain no personal information, secrets, real keys, or sensitive filenames; omit unsafe images and report the blocker rather than publishing them.

Run tests again. Expected: all tests pass. Do not claim a screenshot verifies current app behavior.

```sh
git add projects/secure-packager.html tests/test_project_pages.py
git commit -m "feat: illustrate Secure Packager with existing screenshots"
```

### 6. RED/GREEN: style the detail layout without touching homepage appearance

RED is a recorded browser/manual acceptance test for CSS, not a misleading string-presence assertion. Serve the repository locally with `python3 -m http.server 8000 --bind 127.0.0.1` in a managed process. Visit `http://127.0.0.1:8000/projects/secure-packager.html` at 375px and 1280px. Record current failures: detail sections lack vertical separation, the inherited footer link rule styles the return link as a 48px icon, and screenshots lack the intended figure treatment. These are expected observations, not already verified facts; if a criterion already passes, do not report it as failing.

Append the following to `styles.css`; do not modify existing selectors:

```css
/* Project detail pages: keep homepage styling unchanged. */
.project-page > header h1 {
  margin-top: 1.5rem;
}

.project-page > header .writeup-status {
  margin-top: 1rem;
  font-size: 1rem;
}

.project-page main {
  padding-block: 3rem;
}

.project-writeup > section + section {
  margin-top: 2.5rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--border);
}

.project-writeup h2 {
  margin-bottom: 1rem;
}

.project-writeup h3 {
  margin-block: 1.5rem 0.75rem;
  font-size: 1.125rem;
}

.project-writeup figure {
  margin: 1.5rem 0 0;
}

.project-writeup figure img {
  margin-inline: auto;
  max-height: 40rem;
  width: auto;
  border: 1px solid var(--border);
  border-radius: 0.25rem;
}

.project-writeup figcaption {
  max-width: 70ch;
  margin-top: 0.75rem;
  color: var(--muted);
  font-size: 0.9375rem;
}

.project-page footer .project-return a {
  width: auto;
  height: auto;
  min-height: 44px;
  padding-block: 0.5rem;
  justify-content: flex-start;
  border: 0;
  border-radius: 0;
  background: transparent;
}
```

GREEN: revisit both detail pages and homepage at 375px and 1280px. Confirm readable section spacing, natural-width return links, no clipped content, and homepage appearance unchanged. At each viewport evaluate `document.documentElement.scrollWidth <= window.innerWidth` in browser tooling; expected `true`. Tab through links; focus outline must remain visible. Run the full Python suite again; expected all pass.

```sh
git add styles.css
git commit -m "style: scope readable project detail layouts"
```

### 7. Document the exact authoring workflow

Create `projects/README.md` containing:

```markdown
# Adding a project write-up

These are hand-authored HTML pages. There is no build step or backend.

1. Copy `projects/_template.html` to `projects/<project-slug>.html`.
2. Replace PROJECT_NAME, PROJECT_DESCRIPTION, PROJECT_SUMMARY, PROJECT_SOURCE,
   and the commented PROJECT_SLUG example. Use a unique title and description.
   Escape HTML text correctly, including `&` as `&amp;`.
3. Fill in Technical decisions and Challenges encountered using your real
   experience. For decisions explain the problem, choice, rationale,
   alternative, and downside. For challenges explain the symptom,
   investigation, change, verified result, and lesson. Separate unresolved
   work from completed work. Remove the unfinished notices only when true.
4. Put new screenshots in `assets/projects/<project-slug>/`. Use invented
   demo data; exclude secrets, keys, financial details, and private information.
   Use a figure, meaningful alt text, a factual caption, and the file's actual
   width/height. Keep the text notice until real screenshots are available.
   The existing Secure Packager images intentionally remain at their current paths.
5. Add a direct child link to the corresponding homepage article:
   `<a href="projects/<project-slug>.html">Read the PROJECT_NAME project write-up</a>`.
   Leave the current homepage write-up and resource links intact.
6. Use `../styles.css`, `../assets/...`, and `../index.html#projects` from detail
   pages. Do not use root-relative `/...` links: GitHub Pages may serve this
   repository below a URL prefix. Do not publish links to `_template.html`.
7. Add the project's name/path to DETAILS in `tests/test_project_pages.py`.
   For a new featured article, deliberately update the homepage baseline to
   include that article only after reviewing that existing entries are unchanged.
8. Run `python3 -m unittest discover -s tests -v` from the repository root.
9. Run `python3 -m http.server 8000 --bind 127.0.0.1`, then open the homepage
   and the new page in a browser. Test links, keyboard focus, and mobile width.
10. Commit the HTML, any new screenshots, and tests. Publish through the site's
    existing GitHub Pages workflow; no deployment settings need to change.

Money Bags and Secure Packager currently have unfinished editorial sections.
The template is a copy source, not a content management system. Shared layout
changes must be applied to the template and existing detail pages together.
```

Review every documented path against the implementation. Run `git diff --check`; expected no output and exit 0.

```sh
git add projects/README.md
git commit -m "docs: explain authoring static project write-ups"
```

### 8. Final validation, including repository-prefixed URLs

Run:

```sh
python3 -m unittest discover -s tests -v
git diff --check
git status --short
```

Expected: every test passes, no whitespace errors, and no uncommitted implementation files. The plan file may remain untracked unless intentionally included in a separate planning commit; never stage all files indiscriminately.

Use a local server rooted at the repository's parent to test a real nested prefix:

```sh
python3 -m http.server 8001 --bind 127.0.0.1 --directory ..
```

This command assumes the workspace directory remains named `SuttonB-000`. Visit these exact paths:

- `http://127.0.0.1:8001/SuttonB-000/index.html`
- `http://127.0.0.1:8001/SuttonB-000/projects/money-bags.html`
- `http://127.0.0.1:8001/SuttonB-000/projects/secure-packager.html`

Click homepage → detail → back link for each project. Expected: HTML, CSS, and the two screenshots load without local 404s; the return link lands at Featured Projects. Confirm external source/demo hrefs remain unchanged; external app availability is not an acceptance requirement for this static-site change. Check browser console for errors, inspect desktop/mobile screenshots, and stop both managed local servers afterward.

Do not push, alter GitHub Pages settings, or claim the public deployment is updated without a separate explicit request. Final report must distinguish completed navigation/template work from unfinished editorial content and the missing Money Bags screenshot.

## Tests / validation strategy

- Python standard-library unittest protects existing homepage article content, new page structure, exactly one detail link per project, screenshot metadata, local file targets, and fragments.
- Add and run each new behavior test before its implementation; verify expected assertion failures, then green, then commit the vertical slice.
- CSS uses recorded browser acceptance checks before/after rather than brittle assertions against raw CSS strings.
- Browser checks cover direct URL entry, forward/back navigation, actual nested paths, responsive layout, accessible focus, image loading, and visual homepage regression.
- No test or browser result has been produced during planning. Expected outcomes above are acceptance targets, not claims of successful execution.

## Risks, tradeoffs, and open questions

- Real technical decisions/challenges still require Sutton's input. Safest initial behavior is visible unfinished notices; polished substantive content is a later editorial pass, not fabricated filler.
- Money Bags has no local screenshot. The page remains functional with an honest notice. A real sanitized screenshot can be added later using the documented figure structure.
- Existing Secure Packager images need visual/privacy review before publication. Their contents and dimensions were not inspected during planning.
- Copyable HTML has a small maintenance cost: layout updates touch three documents. This deliberately avoids a build system the user does not want.
- Homepage entries remain long by explicit request. Do not silently shorten them for design preferences.
- `_template.html` is publicly reachable if published, though unlinked. It contains no secrets and is an intentional source template; move it outside published content only if the actual deployment later establishes a separate publish directory.
- Do not replace the existing profile-oriented root README. Keep site authoring documentation in `projects/README.md`.
- The local suite checks static structure, not complete HTML conformance or screen-reader behavior. Keep semantic markup simple and report the actual scope of browser/manual verification.
