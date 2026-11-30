# Matin Ghasemi’s academic portfolio redesign

## Goal and first milestone

A prospective supervisor should be able to identify Matin’s field, qualification, and research question, then follow one link to read more. An engineering reviewer should be able to reach project contributions and professional experience through the main navigation.

Build Home and Research as the first reviewable pair. The existing Research page already asks, “What can a machine learning model tell us about the biological system that produced its data?” Use that question to connect the introduction to the academic work. Describe doctoral research as an intention.

## Starting point

- Next.js 16.4.6 App Router, React 19.3, TypeScript, Tailwind CSS 4 and static export. The six original routes existed at baseline. Mobile navigation is the component that needs client-side state.
- Home contains the introduction and three interest cards. Research contains an overview and academic links. Projects, Experience, About and Contact currently contain headings only.
- The working tree contains ongoing edits to Home, Research and profile data, plus new research data and UI components. Build on these files. Review the diff before changing them.
- The repository supplies a portrait, contact details, four external profiles, research interests and a bioinformatics master’s degree. Its current content does not supply a CV, thesis record, project write-ups, employment chronology or publication records.
- Step 1 baseline, 29 November 2026. ESLint and TypeScript passed. Home and Research loaded in the existing development server, the homepage research link worked, and the navigation switched to a menu button at 360px. Desktop and mobile views were captured for comparison.
- Production build failed when the two Geist imports attempted to download from Google Fonts. Phase 2 should use local font assets or system fallbacks and verify the static build with network access unavailable.
- The development log recorded a hydration warning on Home involving an extra `data-paknevis-theme="dark"` attribute on the root HTML element. This points to browser-side injection. The issue indicator did not reproduce in the preview browser. Confirm in the affected browser with Paknevis disabled for localhost if the warning recurs.

## Implementation sequence

| Phase | Changes | Completion check |
| --- | --- | --- |
| 1. Establish the baseline | Read the installed Next.js guides for the APIs being changed, particularly fonts, images, metadata and static export. Run the existing dev and build scripts. Capture Home and Research at desktop and mobile widths. Open the development issue indicator and record the actual message, affected route and browser or terminal diagnostic. | The implementer can distinguish existing issues from regressions and reproduce any reported issue, or document the conditions under which it was absent. |
| 2. Define the visual system | In `app/globals.css`, use warm paper `#F8F7F4`, white `#FFFFFF`, ink `#20252B`, accent `#254B56` and dividers `#E1E3E0`. The proposed muted text `#64748B` measures 4.44:1 on paper. Use a darker value such as `#5F6F83` for small secondary text there. In `app/layout.tsx`, set Source Serif 4 for headings and Inter for body and UI, with Georgia and system sans fallbacks. Use local font assets if available and test the fallback build. In `Container.tsx`, start at a 66rem maximum width, with prose limited to about 65 characters per line. Define shared spacing, link, focus and reduced-motion styles. | An introduction, paragraph, research entry and navigation link read comfortably on phone and desktop. Accent use signals an action or current location. |
| 3. Update the shared header | Edit `Header.tsx` and `Navigation.tsx`. Use the name as a plain home link. Use Home, Research, Projects and Background, plus CV when a real document is present. Give the active link an underline and retain `aria-current`. Preserve mobile toggle state and close on link activation. Support Escape dismissal and focus return when dismissed by keyboard. | All published navigation destinations are reachable by keyboard and touch. The menu remains usable at the width where the desktop links first fit. |
| 4. Compose Home | Update `app/page.tsx`, `Hero.tsx`, `ResearchInterests.tsx` and `data/profile.ts`. Lead with the name, “AI Engineer · MSc in Bioinformatics,” a short introduction and a text link to Research. Use the existing portrait in a restrained right column, starting at about 200px wide, then place it beside the name and credentials, above the full-width biography, on narrow screens. Reserve its dimensions and check its crop. Present Scholar, GitHub, LinkedIn, ORCID and email as readable links. Follow with research interests, selected work when available, then education and experience. | The first screen identifies Matin and his field. A visitor can reach the research question in one action. Mobile reading order and keyboard order agree. |
| 5. Build the work and research layouts | Replace `ResearchInterestCard.tsx` with a semantic interest list shared by Home and Research. Adapt `SectionHeading.tsx` where useful. Update `data/research.ts` to use titles, descriptions and optional question or link fields. Remove icon and badge fields once callers are migrated. Introduce typed project entries in `data/projects.ts` with optional year, contribution, methods, result, links and figure. Home and Projects should read the same entries. Render homepage selected work only when an entry is marked for display. | Changing an interest or selected project updates every relevant view. Missing optional fields leave no empty headings, images or links. |
| 6. Complete the interior pages | Use the route specifications below. Keep editable copy in data files where it is shared. Give each route a descriptive title and description using the root metadata template. | Each route tells the reader what they can learn or do there. Project and publication claims can be traced to supplied material. |
| 7. Simplify the footer | Edit `Footer.tsx` to show the name, email, relevant profiles and copyright in a compact wrapping layout. Reuse profile URLs from the same source as Home and Contact. Remove the duplicate site menu and biography. | Footer links work on every route and wrap cleanly at phone widths. |
| 8. Validate and refine | Run the checks below across the static export. Fix issues found, repeat failed checks and compare the final Home and Research views with the baseline. | The handoff records verified routes, visual checks, command results, changed files, issues resolved and outstanding content. |

## Interior pages and content dependencies

| Route | First implementation | Content needed to expand it |
| --- | --- | --- |
| Research | Open with the existing research question. Develop the three interests in a readable long-form layout. Give Google Scholar and ORCID descriptive text links. | Thesis title and abstract, personal contribution, methods, research roles, citations or ongoing work. Add only supported sections. Present publications as citations and figures with meaningful captions and alt text. |
| Projects | Build a vertical list of technical and engineering work; scientific investigations belong in Research. Each entry should explain the problem, Matin’s contribution and the approach. Add results and links when documented. While the list is empty, offer the existing GitHub profile as a useful destination. | One documented project is enough to launch Selected Work. Request a title, problem, individual contribution and a short description, plus any available year, verified outcome, repository or figure. |
| Background | Lead with Education and the known MSc in Bioinformatics. Follow with research and professional appointments as records become available. Use shared entries for the short homepage overview and the full chronology. | Institution, dates, role titles, organizations and concise descriptions. Sort dated entries newest first within each group. Leave unspecified dates absent. |
| Home (biography) | Merge About into the introduction using the known AI engineering background, bioinformatics degree, research question and doctoral goal. | A specific experience that drew Matin to this question would make the narrative more personal. |
| Home and footer (contact) | Show the existing email and academic and professional profiles as text links. | Add the CV link across the site once a current public PDF or verified URL is supplied. |

The highest-value content input is one thesis or research-project entry. It can support the Research page, the first homepage work selection and a substantive project description from the same factual record. Typography, navigation, the introduction, research interests and contact can proceed immediately.

## Release checks

- Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Verify that the exported site serves the four primary routes and three legacy compatibility routes, including direct entry and refresh. Check the production output for missing fonts, images and links.
- Verify profile URLs against the source data, email opens a correctly addressed draft, and any CV link opens the actual document. Check both an empty and a populated selected-work list without publishing sample records.
- Inspect Home and Research at 360, 768, 1024 and 1440px. Check every other route at phone and desktop widths, including long titles, wrapped links, the portrait and the footer. Verify that zoom and narrow screens introduce no horizontal overflow.
- Check heading order, landmarks, descriptive links, portrait alt text, contrast, visible keyboard focus, mobile menu operation, touch targets and reduced-motion behavior.
- Compare portrait transfer size, layout stability, fonts and client-side code with the baseline. The existing PNG is 821,412 bytes and export uses unoptimized images. Preserve the original asset and generate a smaller local display derivative if the comparison warrants it.
- Revisit the reported development issue under the original reproduction conditions. Record the message, cause, fix and retest result if reproduced. Keep the development indicator available for diagnosis.

## Follow-up: Phase 2 — Typography and design system

- Shared type roles in `app/globals.css`: page titles, section titles, entry titles, lead text, metadata, site brand and text links. All six routes use the same page title style; interior sections share `SectionHeading` with Home. Research and project entries use a common entry-title style without changing semantic heading levels.
- Preserve the warm paper, dark ink, muted text and teal accent from the plan. Content links have a shared underline and hover state; navigation and footer structure remain for the next phase.
- Font strategy: no remote font requests or added dependencies. Inter and Source Serif 4 remain preferred when installed on the visitor's device; otherwise use system sans and Georgia respectively. Exact cross-device font matching remains pending until properly licensed local webfont assets are supplied and registered. Do not add a remote build-time font download.
- Body text is 1rem with 1.65 line height; heading scales are fluid with rem-based bounds. The existing Phase 1 layout widths, spacing tokens and routes remain intact. Reduced-motion rules cover animations, transitions and smooth scrolling.
- Validate full lint, type checking, static export and responsive views with the project's installed dependencies before merging. The review environment does not include the project's Next.js and React dependencies and cannot reach the package registry.

## Follow-up: Phase 3 — Header, footer and profile links

- At Phase 3, kept the six original destinations (superseded by Phase 5) and plain name link; use a 56rem desktop navigation threshold to provide more room for labels. Mobile menu closes on Escape, outside pointer interaction, focus leaving navigation, link activation and transition to desktop. The menu scrolls on short screens. Preserve active-page indication and add a skip-to-content link.
- Shared `ProfileLinks` renders only available URLs on Home, Research, Contact and the footer. Include ORCID on Home. External profiles now open in the same tab consistently; no CV link until supplied.
- Footer stacks copyright and profile links on mobile and uses a horizontal layout on desktop. Header and footer retain the Phase 1 site container.
- Full Next.js build, runtime navigation, browser zoom and keyboard testing remain required with installed project dependencies.

## Follow-up: Phase 4 — Homepage refinement

- Start from the corrected Phase 3 navigation and profile links. Leave the header, footer, navigation, root layout and global CSS unchanged.
- Lead with the existing name, credentials and research question. Add an explicit Research text link before the portrait and profiles. Phase 4 originally placed the portrait after the introduction; Phase 5 placed it first on phones; the Phase 5 mobile refinement places it beside the name and credentials; on desktop, keep the portrait in a 200px column alongside the introduction.
- Use a local WebP derivative of the supplied portrait, retaining the original PNG. Reserve square display dimensions. No external image or font services are required.
- Keep the shared research interests list and switch its column behavior to explicit Tailwind container-query utilities. The component stacks when its own available width is below 44rem.
- Keep selected work conditional on real selected project entries. Add a short education and experience overview with the two existing qualifications/role labels sourced from profile data; reuse them on Background (formerly Experience). Do not invent institutions, dates, projects or publications.
- Full Next.js development and static export checks remain required with the installed project dependencies.


## Phase 5 — Approved information architecture (29 November 2026)

This decision supersedes earlier references to six navigation destinations and the previous mobile portrait order.

### Sitemap and ownership

| Destination | Responsibility | Planned content |
| --- | --- | --- |
| `/` Home | Curated introduction and overview | Portrait, name and credentials, biography and research motivation, contact/profile links, research interests, selected scientific and technical work, short background summary. |
| `/research` Research | Scientific questions and contributions | Research overview, interests, thesis, research projects, publications and future directions as documented. Publications are a section here, not a top-level route. |
| `/projects` Projects | Technical solutions and individual contributions | Engineering and ML projects, problem, approach, contribution, results and resources. |
| `/background` Background | Academic and professional chronology | Education first, then documented research experience, professional experience, technical expertise and qualifications. |
| CV | Real downloadable/public CV | Optional document link, shown in navigation and shared profile links only when `profile.cvUrl` is set. |

- About is merged into Home. Contact is handled by Home (`/#contact`) and the shared footer. The three legacy routes `/about`, `/contact`, `/experience` remain as small, noindex static compatibility pages with links to their new destinations. No server redirects are needed for static hosting.
- On mobile, the portrait and identity form a compact two-column row (portrait first in document order, name and credentials on the right). The biography and links span the full width below. Use a fluid 80–128px portrait column and smaller mobile name typography; on desktop the 200px portrait remains in the right column. Keep the existing navigation utilities, 56rem threshold, typography and layout primitives.
- `data/navigation.ts` owns navigation labels and destinations; `data/profile.ts` owns the optional CV URL and biography. `data/research.ts`, `data/projects.ts` and `data/publications.ts` hold separate factual records. Mark selected work once and reuse it on Home. Missing records omit their sections. Projects retains the useful GitHub link until project records exist.
- Scientific work belongs primarily in Research; a technical implementation can be linked from it rather than duplicating the same full description in Projects. Background owns credentials and chronology, not the full research narrative.

### Detail pages and static export

`components/ui/WorkDetail.tsx` exports `ResearchDetail` and `ProjectDetail`, which share a reading layout and render only supplied sections. Research work supports thesis/other research, abstract, problem, methods, experiments, contribution, findings, discussion, figure and references/resources. Projects support problem, approach, contribution, outcome, figure and resources.

Use individual static App Router pages at `/research/<slug>` and `/projects/<slug>` for substantive documented entries. See README for the small route wrapper. Set `detailHref` only when its matching route exists. Listing and selected-work links use this field, so no placeholder or broken detail routes are published. Explicit static route files are chosen for now rather than an empty dynamic route with `generateStaticParams` under `output: "export"`. Once there are enough entries, a generated dynamic static-params route can be considered and tested with the installed Next.js version.

### Remaining sequence

1. Phase 5: approved sitemap, mobile portrait order, legacy routes and detail-page foundations (implemented here; full runtime verification pending).
2. Phase 6: interior page consistency, including detail layouts, section spacing and responsive checks.
3. Phase 7: data and content architecture for education, experience, research and projects; expand only as real records are supplied.
4. Phase 8: academic and professional content, beginning with the master's thesis and CV.
5. Phase 9: performance and accessibility, including local fonts when available.
6. Phase 10: complete production build, static export routing, browser and deployment checks.

Verify that desktop and mobile navigation show the approved order; CV is absent until supplied; legacy links reach their new locations; detail links exist only for real static pages; research publications and selected work appear only when populated. Re-run lint, TypeScript, build and full browser checks locally. The review environment has no installed project dependencies or Next.js documentation, so this implementation has not been verified in the actual Next.js runtime.


## Phase 6 — Interior page consistency and sample content

- User approved temporary dummy data for layout development. This supersedes the earlier restriction against displaying example entries during development only; no sample represents a verified accomplishment. Keep real records separate, label all sample views, and disable samples before deployment.
- Research, Projects, Background and work-detail pages use the same left-aligned 65ch reading width, standard page-heading component and section spacing. Keep the wider Home layout, header/footer, navigation and mobile portrait unchanged.
- Research retains interests, thesis, research projects, publications and academic profile links. Projects uses an editorial list with explicit approach/contribution/outcome labels for short entries. Background displays education, research experience, employment and optional technical expertise in a responsive chronology, with dates stacked on narrow screens.
- Reusable work-detail pages use standard headings, optional in-page navigation for longer articles, responsive figures and captions, and a return link. The example thesis and pipeline have actual explicit static route files. No fabricated metrics, external resource URLs, or CV are added.
- `data/preview.ts` controls sample visibility. `data/sample-content.ts` contains fictional research/projects/citations; `data/background.ts` contains factual degree/role labels plus preview-only details. Preview mode adds a visible notice and root noindex/nofollow metadata. This is not access control. Disabling the switch removes samples from listings and Home; sample detail routes show a noindex removal notice until deleted or replaced.
- Before deployment: replace real data arrays, remove unused example routes and the sample diagram, disable preview mode, add the real CV, verify links, and run lint, type checking, static build and actual browser testing.
- Component validation: TypeScript transpilation of 37 TS/TSX files and isolated Tailwind 4.1.10 CSS compilation passed. Chromium fixture checks passed for Home, Research, Projects, Background and both sample details at 11 widths (320, 360, 390, 640, 767, 768, 895, 896, 1024, 1440 and 1920px). Verified no horizontal overflow, one page H1, portrait alignment, loaded images, detail anchor targets, sample notices and sample-disabled rendering. Fixture renderer substitutes Next.js Link/Image and does not exercise actual React runtime. Full type checking, lint and Next.js static export remain pending because exact project dependencies and installed Next.js guides are unavailable.

## Phase 7 — Data and content architecture

- Preserve Phase 6 visual layouts, including the compact mobile portrait, navigation, footer, reading width and typography. User-approved fictional data remains labeled during development.
- Shared record types in `data/models.ts` unify work metadata, resources and figure arrays. Research and engineering records retain their own scientific/technical fields. Real arrays are named and exported in the domain data files; all fictional background details now live in `data/sample-content.ts`. Real credentials continue to come from profile data. Optional qualifications are displayed only when present.
- Work and publications sort by descending year; background chronology uses an optional ISO start date separate from the display period. Undated records follow dated ones; ties preserve author order. Featured selectors derive Home entries from the same sorted collections. Multiple local figures are supported without duplicating page markup.
- Supersedes Phase 5/6's manual route wrappers: `detail: true` enables a generated explicit static page at the record ID. Derived URLs and generated pages come from the same content model. `scripts/sync-content.cjs` validates typed data, IDs, basic resource URLs, active image/CV assets and dates, then writes only managed route files and removes obsolete managed pages. Existing hand-written routes are protected. `npm run content:sync` is hooked into predev/prebuild; `content:check` checks without writes. During an active dev session, resync after structural content edits. This approach retains static export and works with zero detail records without relying on dynamic parameter handling. Generated files are committed.
- Disabling preview now removes sample routes on sync as well as sample listing entries. The preview diagram remains in `public/` until removed; it is not access-controlled. Remove unused assets and publish a fresh export after verifying real content. README documents the content workflow.
- Next phase: content development (thesis, paper, workshops, projects, education, employment and CV), then performance/accessibility and production validation. Full Next.js runtime and export remain to be verified using the installed project dependencies and their bundled docs.
- Phase 7 validation: strict TypeScript compilation of all data modules and transpilation syntax checks of 40 TS/TSX files passed using available TypeScript. Content sync/check passed; temporary-copy tests verified zero-record export route generation (no routes required), removal of sample routes, addition/removal of real detail routes, stale-route detection, idempotence, collision protection, duplicate/invalid IDs and missing active assets. Sorting, stable ties and URL derivation passed. No new browser/runtime tests or full Next.js build were performed in this phase.

## Phase 7 follow-up — Consistent page widths

- All pages share the same 66rem outer container and responsive gutters as Home, including Research, Projects, Background and detail pages. Remove the page-level reading-width option to prevent drift. Keep the existing 65ch paragraph and section-description constraints for prose readability. The homepage hero and navigation are unchanged.
- The content migration described below supersedes the earlier typed-array authoring approach.

## Phase 7 revision — Unified page width and file-based content

- Adopt one 66rem site container for every page, with the same horizontal gutters and existing Home layout. Keep prose and section descriptions constrained to 65ch for readability. Remove the obsolete page-level reading-width variant. No changes to navigation, portrait, homepage grid or design tokens.
- Replace author-edited TypeScript arrays with `content/`: JSON for profile, pages, background, research interests, publications and work metadata; optional matching Markdown articles for research/project detail pages. Use the filename as the stable slug and derive detail links from the existence of an article. All records use one schema with optional `draft`; no separate sample arrays. Keep draft examples visible in preview and excluded from non-preview generated content and routes.
- `npm run content:sync` validates JSON and local assets, parses articles to safe serializable blocks, produces `data/generated.json`, and synchronizes protected static route files. `npm run content:check` detects stale generated data/routes without writing. No new runtime dependencies. Existing TypeScript data modules act as read-only typed adapters. Use JSON/Markdown as the only editable content source.
- Article template supports responsive images/captions anywhere in the text, basic Markdown formatting, flat lists, headings, links, code, blockquotes and horizontally scrollable tables. Raw HTML is not interpreted. A deliberately bounded dependency-free Markdown subset is used because the package registry cannot be reached; full CommonMark/GFM and math support are not implemented. See README for syntax and migration/publishing workflow.
- Actual local Next.js runtime/build and full responsive visual checks remain pending. Once verified, continue academic and professional content development using the new file structure.

- Validation: `npm run content:test` (Markdown block rendering data, draft filtering, generated-route lifecycle, stale detection, missing image, invalid link and handwritten-route protection) and `npm run content:check` passed; 40 TS/TSX files parsed and strict TypeScript compilation of the data adapters passed. Full runtime, lint and visual verification are pending.
