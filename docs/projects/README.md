# Legacy HTML write-up instructions

The published portfolio now uses React and Vite. Update active project content in `../../react-app/src/data/projects.tsx` and the relevant page component. This guide describes how the retained, legacy HTML pages were authored; editing them does not update the deployed React site.

These are hand-authored HTML pages. There is no build step or backend.

1. Copy `../../projects/_template.html` to `../../projects/<project-slug>.html`.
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
7. Add the project's name/path to DETAILS in `../../tests/test_project_pages.py`.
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
