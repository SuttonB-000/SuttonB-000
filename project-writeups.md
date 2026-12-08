# Portfolio project write-ups and candidate review

## Scope and decisions

- Keep Secure Packager and Money Bags as the featured pair. Money Bags is an ongoing class assignment; completion is not a prerequisite for displaying it or launching the portfolio. The user expects completion within approximately three weeks; this is not a verified release date.
- Incomplete projects and missing documentation remain eligible. Describe current implementation and planned work separately.
- This review used the public GitHub account SuttonB-000: a paginated inventory returned 44 public repositories. Reviewed profile README and pins; sampled README/file trees for 15 other repositories and selected implementation files for promising candidates. This is candidate selection, not an exhaustive code audit.
- No applications were built, run, or tested during this review. Source observations do not establish runtime correctness. Personal contribution and coursework/starter-code boundaries still need the user's confirmation.
- Do not publish private information, real financial data, API secrets, or restricted assignment material.

## What each write-up should include

### Short portfolio entry

1. **Name and status:** e.g., Money Bags — in-progress coursework project.
2. **Purpose and intended user:** the problem and what the user can do, in plain language.
3. **My contribution:** what Sutton implemented; identify starter code, team contributions, and substantial assistance where relevant. Do not imply all repository code is original work.
4. **Current functionality:** a few concrete behaviors supported by the current project. Keep planned features in a separate sentence or section.
5. **Technology in context:** explain what the key tools do in this application, rather than listing every dependency.
6. **One engineering decision:** what was chosen, why, and the downside or alternative considered. Ask Sutton rather than inventing his reasoning.
7. **Evidence:** a representative screenshot or short recording; repository link; demo link only if available. Clearly label mockups.
8. **Limitations and next step:** the most relevant unfinished behavior and a focused improvement. A project need not have every planned feature.

Suggested format: a short paragraph plus a few useful bullets. Longer explanations can live in a project detail section or README; no mandatory word count.

### Repository README / technical companion

- Prerequisites, setup, configuration variable names (not secret values), and exact run commands.
- Safe sample data and one repeatable user workflow with the expected outcome.
- Verification actually performed: commands or manual steps, observed results, and relevant environment/commit. Explicitly mark anything not checked.
- Architecture/data flow only to the depth needed to explain the work.
- Known limitations, current versus planned features, and relevant security/privacy boundaries.
- Coursework/starter-code attribution and any sharing restrictions.

These are writing prompts and evidence targets, not prerequisites that all must be finished before a project can appear.

### Money Bags prompts

- Explain category-based budgeting and the add-income, allocation, and spending workflow.
- Identify the parts Sutton personally implemented in the class assignment.
- The current public README says budget/bag balances do not persist across a fresh launch, preferences use SharedPreferences, and currency changes formatting rather than performing conversion. Confirm these against the version used for screenshots before publishing.
- Possible discussion prompt: why use the current state-management and storage approach, and what changes when persistent budget storage is added? Do not present a guessed rationale as Sutton's decision.
- Use invented demonstration amounts, not personal financial information.

## Additional project candidates

### 1. Course Scheduler — strongest additional web/full-stack candidate

Repository: https://github.com/SuttonB-000/courseSchedulerTestBed

Inspected source: Next.js student page; course API; registration API. The course handlers query/insert MongoDB documents. Registration handlers verify a JWT cookie, look up selected courses, check existing registrations, insert new registrations, and retrieve joined registration/course records. The student screen fetches courses and submits selections.

Why consider it: adds concrete frontend/API/database evidence alongside Secure Packager and Money Bags. Its value is not dependent on a polished README.

Cautions: sampled course-creation POST handler has no authentication/authorization or field validation in that handler. Do not call the application secure or production-ready. Registration behavior, setup, database seeding, account roles, and personal contribution need further inspection and execution.

Write-up angle: taking a course selection from the browser through an API into database records; discuss duplicate-enrollment handling and its limitations.

### 2. Coffee Shop Inventory — practical Python/business application

Repository: https://github.com/SuttonB-000/SDEV220---final

Inspected class_data.py and gui.py: product classes, stock additions/removals with quantity checks, duplicate-name prevention, low-stock queries, a Tkinter/ttkbootstrap table, product-type filtering, and an add-product form. The sampled implementation holds inventory in memory; it does not establish saved inventory across launches. Do not repeat the README's broad CRUD wording as evidence of a complete create/read/update/delete feature set.

Why consider it: concrete business rules and an understandable operational problem. It can complement the mobile/web work without inventing industrial usage or business results.

Write-up angle: validating stock changes and separating inventory logic from interface code. Confirm the user's actual design reasoning.

### 3. Movie Browser — React Native/API candidate

Repository: https://github.com/SuttonB-000/TMDB_proj

Inspected home and movie-detail screens: home calls a getNowPlaying service, renders posters, includes loading/error states and missing-poster fallback, and navigates to a detail view displaying movie metadata. The service/configuration and live API behavior were not verified.

Why consider it: a focused external-data/mobile project, even without a README. Some overlap with Money Bags means it is optional rather than a necessary third feature.

Write-up angle: presenting asynchronous API data and handling missing data. Document safe API configuration and demonstrate the live workflow later.

### 4. Bookshelf — legitimate early-stage work, not a finished browsing demo

Repository: https://github.com/SuttonB-000/Android_App_BookShelf

Inspected NetworkBooksRepository.kt: Google Books result IDs are mapped through detail requests into book models. MainActivity.kt still renders the template Hello Android greeting. A local repository abstraction is not evidence of persistent offline storage.

Why consider it: can be presented as an API/data-layer work in progress, but do not describe the cover-browsing interface or offline persistence as completed. No root README was returned.

Write-up angle: current data-flow implementation and the next UI integration step. Lower priority than the candidates with more user-facing source already present, not disqualified for being unfinished.

### Other presentation options

- https://github.com/SuttonB-000/portfolio — existing multi-page HTML/CSS/JavaScript coursework site, with index/about/projects/contact pages and dropdown-menu JavaScript. Useful for an earlier-work or learning-progression entry, or reference when building personalPage. Its existence means the new personalPage directory being unimplemented does not mean Sutton has never built a portfolio site. Layout and links were not browser-tested.
- https://github.com/SuttonB-000/SDEV257_ReactNative_StarWars — tree includes separate topic screens and reusable components; inspected Swapi.js calls planets, films, and starships endpoints. Another mobile/API option, but runtime/UI behavior was not reviewed deeply enough to rank it above Movie Browser.
- https://github.com/SuttonB-000/Python_Cryptography_CLI — README documents a focused encryption learning tool. Could support a smaller learning-project entry, but overlaps Secure Packager; implementation was not inspected in this pass.

## Profile presentation observations

The profile bio and README already communicate the career transition and junior-development target. Current pins are Bookshelf, Money Bags, and Secure Packager. If a third project is desired, consider whether Course Scheduler or Coffee Shop Inventory provides more useful evidence than the currently early-stage Bookshelf pin. This is a recommendation, not an account change.

The README's Selected Projects names are plain text rather than direct repository links; adding links would reduce friction. No remote profile or repository was modified.

## Recommendation

Retain Secure Packager and Money Bags. Investigate Course Scheduler first if adding web/API/database breadth; choose Coffee Shop Inventory instead if emphasizing practical Python and operational business rules. Movie Browser is another credible candidate. Keep the rest available for a secondary projects list rather than expanding the homepage into an assignment catalog. Documentation and engineering improvements can follow selection; they are not automatic exclusion criteria.
