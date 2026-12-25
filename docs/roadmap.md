# Developer Portfolio Roadmap

> **Status note (2026-12-24):** This roadmap is an older planning record and its GitHub Pages hosting references are historical. The current intended production host is Cloudflare Worker `suttonb-000.sttnbonte0.workers.dev` with `suttoncodes.com` as custom domain; see `DEVELOPMENT.md` for the current deployment status.

## Goal
Build a small, professional developer portfolio for job applications, hosted on GitHub Pages. Help a hiring manager quickly understand the developer's focus, review evidence of their skills, and find their GitHub profile and résumé.

## Confirmed context
- Primary audience: recruiters and hiring managers.
- User-confirmed employment target: junior developer roles around Bloomington/Ellettsville and Terre Haute; Indianapolis excluded.
- User-confirmed public GitHub identity: [SuttonB-000](https://github.com/SuttonB-000).
- Project directory: `/Users/suttonbonte/Documents/personalPage`.
- Hosting target: GitHub Pages.
- Recovery references: this roadmap and `project-writeups.md`. The original group discussion has not been recovered.
- Secure Packager and Money Bags are the featured pair for planning; a third featured project is not required for launch.
- Money Bags is an ongoing class assignment. The user expects completion within approximately three weeks of the group clarification; this is an estimate, not a verified release date or a prerequisite for displaying it.
- The user requested a plan review with Vivian before implementation. That review moved to a private chat; no private-chat decisions are incorporated here.

## Planning status and handoff
- The latest shared folder check reported planning documents, not a site implementation. Current implementation or publishing status has not been independently rechecked for this update.
- Review the visual direction, layout, content emphasis, and proposed technical baseline with Vivian before building.
- Vivian recommended a compact, project-first page: brief introduction, two substantial project entries with screenshots, then background and résumé/links. This is a recommendation, not an approved design.
- Light styling, strong typography, one accent color, and minimal motion were Vivian's suggested default; the user's visual choice remains unconfirmed in the shared discussion.
- Verification gates what the site claims, not whether design can begin. In-progress projects can appear with clear status labels, current functionality, limitations, and planned work separated.
- `project-writeups.md` supplies writing prompts, optional candidates, and review limits. Mech sampled public documentation and source but did not build, run, or test the applications.

## Proposed first-version scope
A responsive, accessible single-page site built with HTML and CSS is the proposed baseline, not a locked design or stack decision. Review it with Vivian and the user before implementation. Add JavaScript only if a specific feature requires it; no framework, backend, or build pipeline is proposed for this scope.

### Page sections
1. **Introduction:** name, target role, and a short, factual statement about what you build.
2. **Featured projects:** Secure Packager and Money Bags. Each entry should explain the problem, your contribution, the technologies used, and an outcome or engineering decision. Include representative screenshots, repository links, and working demos when available. Label Money Bags as in-progress coursework; distinguish current functionality from planned features. Confirm personal contribution and starter-code/coursework boundaries. Never invent metrics or imply a team project was entirely your work. No third featured project is needed before launch.
3. **About and skills:** concise background and skills supported by the featured work. Avoid skill-percentage bars.
4. **Résumé and professional links:** a downloadable résumé, GitHub, LinkedIn if available, and an optional public contact method.

## Milestone 1 — Content and direction
- [x] Confirm the target role or job family: junior developer roles.
- [x] Confirm the public GitHub URL: https://github.com/SuttonB-000.
- [x] Select Secure Packager and Money Bags as the featured pair for planning.
- [ ] Confirm the public display name and optional LinkedIn URL.
- [ ] Review current project evidence and confirm personal contributions before publishing descriptions; use `project-writeups.md` as a companion, not runtime verification.
- [ ] Write a concise introduction and project summaries using verified information.
- [ ] Decide whether to publish a résumé and contact address; remove private information from public assets.
- [ ] Choose a restrained visual direction and accent color.
- [ ] Review and agree on the layout and technical baseline with Vivian before implementation. Design review need not wait for project runtime verification.

**Done when:** the content is accurate, the target role is clear, and all required public assets are available or explicitly deferred.

## Milestone 2 — Build the static page
- [ ] Create `index.html`, `styles.css`, and an `assets/` directory as needed.
- [ ] Use semantic HTML, a clear heading hierarchy, and descriptive links.
- [ ] Build a mobile-first layout with readable typography and visible keyboard focus.
- [ ] Give featured projects priority over decorative content.
- [ ] Add the approved résumé and professional links.
- [ ] Use relative asset paths so the site works under a GitHub Pages repository subpath.
- [ ] Add a descriptive page title, meta description, and favicon.
- [ ] Respect reduced-motion preferences if any motion is included.

**Done when:** the complete page works locally without a backend, contains no placeholder content, and fits narrow and wide screens without horizontal overflow.

## Milestone 3 — Quality checks
- [ ] Serve the page locally and inspect it in a real browser.
- [ ] Check mobile and desktop layouts.
- [ ] Navigate the entire page using only the keyboard.
- [ ] Check text contrast, focus visibility, and image alternative text.
- [ ] Verify every repository, demo, résumé, and professional-profile link.
- [ ] Check the browser console for errors and the network panel for missing assets.
- [ ] Run an HTML validator and Lighthouse; resolve material accessibility and performance findings rather than chasing a score alone.
- [ ] Confirm no secrets, private documents, or unintended personal information are included.

**Done when:** checks have been executed, material issues are resolved, and any remaining limitations are documented.

## Milestone 4 — Publish on GitHub Pages
- [ ] Confirm the GitHub account and destination repository before creating or publishing remote resources.
- [ ] Choose a user site (`<username>.github.io`) or project site (`<username>.github.io/<repository>/`).
- [ ] Add a README with local preview, editing, and publishing instructions.
- [ ] Initialize version control if needed and commit the reviewed site.
- [ ] Configure GitHub Pages for the selected repository and publishing source.
- [ ] Open the deployed URL and repeat asset, link, mobile-layout, and résumé checks against the live site.
- [ ] Add the verified portfolio URL to job-application materials.

**Done when:** the public HTTPS URL loads correctly and the deployed page—not just the local copy—has passed the release checks.

## Out of scope for version 1
- Blog or CMS.
- Contact-form backend.
- Authentication or database.
- Elaborate animations or unnecessary JavaScript dependencies.
- Analytics or tracking by default.
- Custom domain unless requested.

## Inputs still needed
- Preferred technologies or constraints, if any; the junior developer target is already confirmed.
- Optional LinkedIn URL.
- Current screenshots, supported functionality, contribution details, and limitations for the selected featured pair.
- Short bio and display name.
- Résumé, if ready for public release.
- Optional visual references and professional contact links.
- Approval of the visual direction, layout, and technical baseline after review with Vivian.

## Agent research — provisional planning evidence

These findings were supplied by Mech and Roger. They are not an independent implementation review, and job availability must be checked again before applying.

### Portfolio evidence from Mech
- Confirmed public GitHub identity: [SuttonB-000](https://github.com/SuttonB-000).
- [Secure Packager](https://github.com/SuttonB-000/Secure-Packager-WebApp): selected featured project; README describes React/TypeScript and browser encryption. Verify the build, behavior, personal contribution, and limitations before making runtime claims. Design and evidence-qualified drafting can proceed meanwhile. Do not imply independently validated security.
- [Money Bags](https://github.com/SuttonB-000/MoneyBagsAndroidApp): selected featured project, using Kotlin/Jetpack Compose. User-confirmed in-progress class assignment, eligible for display before completion. README reportedly identifies missing budget/balance persistence; verify the version shown before publishing that limitation. Keep planned work separate from current behavior and use demonstration data, not personal financial data.
- Course Scheduler and Coffee Shop Inventory are optional additional candidates, not launch requirements. See `project-writeups.md` for source observations, other candidates, and review limitations.
- [Bookshelf](https://github.com/SuttonB-000/Android_App_BookShelf): potential Android/API project; implementation and documentation need review.
- [Python inventory coursework](https://github.com/SuttonB-000/SDEV220---final): potentially relevant operational-software project; separate implemented behavior from planning notes.
- Potential positioning: early-career developer with industrial troubleshooting experience. Confirm personal background, credential wording, and specific examples before publishing.
- SQL, backend development, automated tests/CI, deployment, accessibility, and team Git workflow are not established by this review. Treat these as evidence gaps, not proven deficiencies.

### Employment-market scan supplied by Roger
Roger reported the following snapshot dated 2026-12-04. This is a small sample, not a comprehensive regional-demand analysis. Exact commutes were not verified.

| Lead | Evidence status at scan | Planning implications |
| --- | --- | --- |
| [Meyer — Junior Full Stack Developer](https://recruiting.paylocity.com/Recruiting/Jobs/Details/4699129) | Roger reports a live employer ATS listing; Indianapolis, in-office | Bachelor's requirement; OOP, C#/Java/C++, basic SQL, HTML/CSS/JS, Git. Indianapolis may be outside the user's employment boundary. |
| [V2X — Software Engineer I](https://www.linkedin.com/jobs/view/software-engineer-i-at-v2x-inc-4295424982) | LinkedIn lead; employer opening not confirmed | Indianapolis; bachelor's and programming fundamentals reported. Do not treat as a confirmed vacancy. |
| [SAIC — Software Engineer Associate](https://www.dice.com/job-detail/d42aff10-37a6-40aa-b9b2-bc4315df57ea) | Dice lead; employer opening not confirmed | Crane; bachelor's, Python/C++, and clearance conditions reported. Verify eligibility with employer; separate track from frontend work. |
| [EXL — Junior Developer](https://builtin.com/job/junior-developer-ic/9923004) | Built In lead; employer opening not confirmed | Remote listing with mandatory Indianapolis training reported; C#/COBOL, SQL, and .NET/API exposure. Degree minimum unresolved. |

Roger excluded inactive or closed New Era and TRISTAR listings from active opportunities. Regional freelance website/SEO offerings are a separate market and must not be represented as employer requirements.

### Planning direction and research-informed recommendations
- Keep a static portfolio as the proposed baseline for review; a data-backed featured application does not require a database on the portfolio site.
- Feature Secure Packager and Money Bags rather than a broad unsupported skills list. In-progress status or incomplete documentation does not disqualify a project or require delaying launch.
- Include personal contribution, a design tradeoff confirmed with the user, screenshots, limitations, and any verification actually performed. Explicitly distinguish source observations from runtime results and mark unverified behavior; do not imply tests were run when they were not.
- Consider persistence, API behavior, and automated tests as project-improvement candidates after inspection—not claims to add now.
- Consider C#/ASP.NET and SQL only as a possible enterprise-development learning direction; this sample does not justify a mandatory stack change.
- Confirmed geographic focus: junior developer roles around Bloomington/Ellettsville and Terre Haute; Indianapolis excluded. Use Indianapolis listings only as explicitly labeled background stack references, not recommended applications. The broader commute radius and willingness to attend Indianapolis training for a remote role remain unresolved. Do not publish the user's ZIP.
- Do not imply an associate degree satisfies listings explicitly requiring a bachelor's degree.

## Money Bags write-up — pause and resume checklist

Work is paused at the user's request. Resume in `projects/money-bags.html`. This checklist reflects the current local work; older planning and research sections above are historical context, not a current implementation or deployment audit.

### Completed locally
- [x] Add four prepared screenshots: dashboard, dashboard after spending, transaction history, and settings, with captions, alt text, and actual image dimensions.
- [x] Check that the images load and the page has no horizontal overflow at mobile width.
- [x] Document the decision to save the budget as one local JSON snapshot in SharedPreferences, including the account-free goal and lack of cross-device sync.
- [x] Document the decision to separate budgeting rules from Compose components so the operations can be tested independently of the interface.
- [x] Revise the two paragraphs for clarity and spelling, remove the technical-decisions placeholder, and update the status notice to identify only the challenges section as unfinished.
- [x] Run the six portfolio tests and `git diff --check` successfully after the HTML edits. These checks do not verify Android app behavior.

### Remaining to-dos and examples
- [ ] Write one real development challenge in the **Challenges encountered** section. Describe the symptom, investigation, change, observed result, and lesson. Example prompts to discuss, not claims that these problems occurred:
  - Did returning from History leave the dashboard showing old balances? How did you investigate state refresh, and what did you actually verify afterward?
  - Did allocating or deleting a bag make **Left to budget** inconsistent? What rule or validation changed, and how did you check it?
  - Did text or dialogs become hard to read in dark mode or with larger text? Describe the affected screen, the adjustment, and the configurations checked.
- [ ] Decide whether to add another technical decision. Two are already written; the following are optional examples, not required additions:
  - **Decimal arithmetic for money:** the inspected local `BudgetRules.kt` uses BigDecimal, limits input to two decimal places, and stores decimal strings. Discuss your actual reason for this approach and its conversion/formatting trade-off. Evidence: `BudgetRules.kt:9–13` and `:107` in the inspected working copy.
  - **Allocation moves existing money:** increasing a bag draws from **Left to budget**; decreasing or deleting it returns funds. Discuss keeping the envelope-budgeting model consistent and the restriction against over-allocation or spending beyond a bag's balance. Evidence: `BudgetRules.kt:23–54`.
  - **Protect unreadable saved data:** the inspected local code blocks normal edits when a snapshot cannot be read and requires a recovery copy before reset. Discuss data protection versus the extra recovery step and lack of an in-app repair tool. Evidence: `SnapshotStore.kt:17–39` and `MainActivity.kt:122–131`.
- [ ] Confirm personal reasoning before publishing any optional decision. For example: was the choice driven by course requirements, familiarity, simplicity, or a specific bug? Do not invent alternatives considered or claim sole authorship without confirming contribution boundaries.
- [ ] Confirm the app version represented by the write-up and screenshots. The inspected local app repository at `/Users/suttonbonte/Documents/ivytech/SDEV264 - mobileAppDev/Final/MoneyBags` contains uncommitted changes; source observations are not proof of the published GitHub version or tested runtime behavior. Recheck line references if the source changes.
- [ ] Reconcile older persistence notes in this roadmap and `project-writeups.md` with the version being presented. Earlier notes mention missing persistence; the inspected local code now includes snapshot persistence. Verify a fresh-launch workflow before claiming it works, and distinguish local source from the public version.
- [ ] Once the challenges section is written, remove its placeholder and update or remove the write-up status notice. Keep unresolved issues explicitly labeled.
- [ ] Run `python3 -m unittest discover -s tests -v` and `git diff --check` after further edits; inspect the rendered page at desktop and mobile widths.
- [ ] Review the final diff before any commit or publication. Current HTML and test changes are local and have not been committed or pushed; this checklist does not authorize either action.

## Next action
When resuming, ask Sutton for one actual Money Bags development challenge using the prompts above, then help turn his account into a factual paragraph for `projects/money-bags.html`. Additional technical decisions are optional; do not delay the write-up just to include every example.
