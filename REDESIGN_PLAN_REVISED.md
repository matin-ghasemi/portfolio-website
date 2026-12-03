# Personal scientific portfolio — redesign roadmap v3

**Active plan.** Supersedes `REDESIGN_PLAN.md` and earlier revised plans. Steps 0–7 are approved; Step 8 is implemented and awaits local review.

## Purpose and decisions

A personal, evidence-driven portfolio connecting AI engineering and bioinformatics. Make scientific motivation, individual contributions and technical abilities clear to prospective PhD supervisors, collaborators and employers. Keep the approved scientific-editorial aesthetic; do not design around publication count or invent achievements.

Navigation: **Home · Academic · Projects · Experience · CV** (CV conditional on a visible CV URL). Academic is the owner's academic journey; Projects is the single home for scientific, technical and personal work; Experience is professional history and capabilities. One canonical project record, with optional excerpts or links on other pages. No standalone research-project collection or dedicated Home publication section. The owner's one reported publication is valuable but belongs on Academic; no implication that the included fictional publication records are verified. No new blog, News, or Now page unless substantial content warrants it.

References retained from the earlier planning discussion: [Scilio portfolio examples](https://www.scilio.app/examples), [YRI research portfolio guidance](https://www.yriscience.com/blog/top-internships-career-boost), [Lauren DeLong](https://laurendelong21.github.io/), [Nicole Paul](https://nicolepaul.io/), and [Mayank Mittal](https://mayankm96.github.io/). Borrow clear questions, selected evidence, real figures, context, individual contributions and accessible research resources; do not copy a template or imply that illustrative visuals are actual findings.

## Step 0 — Audit and planning (approved)

Reviewed existing static export, content validation, generated detail routes, draft handling, shared design tokens and theme implementation.

## Step 1 — Homepage hero and personal identity (approved)

Approved portrait, theme-adaptive circular fill and upper stroke behind portrait, lower stroke in front, centered mobile identity and readable left-aligned prose, compact icon links and narrow-screen wrapping. Preserve `Hero.tsx`, `ProfileLinks.tsx`, portrait image, hero CSS, theme behavior and existing tag styling. Baseline: `portfolio-website-hero-step1-ring-corrected.zip`.

## Step 2 — Information and content architecture (approved)

- Replace Research in navigation with Academic (`/academic`); replace Background with Experience (`/experience`). Preserve old page URLs as noindex compatibility pages with destination links, suitable for static export. Preserve old migrated article URL as a generated compatibility page only while its article is visible; no server-dependent redirects.
- Move all research/thesis JSON and Markdown into `content/projects/`; do not duplicate article bodies. Project `kind` can be thesis, research, engineering or personal; tags and stack remain independent. Existing work without kind may remain generically labelled Project. Existing draft status, dates and content preserved.
- `selected` controls Home; `academicSelected` independently controls the Academic project's selection. The thesis example is selected for both. Keep project links under `/projects/<slug>` (or a listing anchor if no Markdown). Related-work references now point to the projects collection. Publications may optionally reference an existing project using `relatedProjectId`; derive links in both directions without duplicating the citation. Do not invent relationships between draft publications and projects.
- Academic: interests, education, publications, research experience, selected academic projects, conferences/workshops, academic awards and certifications when available. Shared `background.json` remains the source for education and experience, preserving derived hero credentials. Add `academicActivities` and optional academic/professional `scope` on awards and certificates. Unclassified awards/certificates remain under Experience until verified. Move the existing draft workshop certificate into academic activities, without asserting an attendance/presenter role.
- Experience: professional experience, technical skills, certifications, teaching/volunteering/other experience, and non-academic or unclassified awards. No duplicated education or research-role entries.
- Home structure now: approved Hero, Research interests, Selected projects (hide empty sections). Remove repeated credentials, no publication showcase. Reuse current list components for this migration; image-led visual redesign comes next.
- Update validation, route synchronization, tests and content-authoring README. Verify migrated content, links, legacy paths, generated route lifecycle, preview on/off, and unchanged hero files.

Commit: `refactor: unify projects and separate academic and professional experience`

## Step 3 — Homepage content hierarchy and design (approved)

Keep the hero unchanged. Use a compact editorial research-interests layout (three columns when space permits, stacked on mobile), using existing text until the owner approves refined scientific questions. Link to Academic. Make selected projects the visual centerpiece, with optional authentic cover images, descriptive alt text/captions, problem/approach/contribution and relevant links. Use two columns when there are two suitable entries, the same card width for a single visual entry (full width for text-only work), and stack on mobile. Extend the project schema with optional validated cover metadata when implementing the visual layout. Do not create filler images; no image should yield an intentional text-only layout. Keep drafts clearly labelled; omit empty sections. No dedicated publication block. Review sparse and populated states, long titles, both themes and viewport widths.

Implemented with homepage-specific interest and selected-project components, reusable optional `ProjectCover`, optional `contribution` text, asset/alt validation, and the existing labelled draft thesis figure. Owner refinement: covers appear first, in equal 16:10 frames; homepage captions and the Stack label are hidden, and titles are smaller. The pipeline draft uses a clearly labelled conceptual workflow based on its existing article. Both images remain contained without cropping. Research interests and the hero are unchanged. Metadata and resource links reuse shared components; the approved hero and other pages are unchanged. A development preview notice appears when selected draft projects are visible. Compact-card refinement: the title is the primary project link with a small arrow, duplicate View project links are removed, vertical spacing and summary typography are tightened, and technology tags share a wrapping footer with compact icon-led resource links. Original resource labels and 44px touch targets are preserved. Other pages retain the default resource link style.

Commit: `feat: redesign homepage interests and selected projects`

### Final Step 3 spacing refinement

Adopt a shared 4px-based rem spacing scale: 4/8/12/16/24/32px, 40px mobile and 48px desktop section/page rhythm, and a 20px minimum site gutter. Use 12px between project cover and metadata, 8px between adjacent information groups, and 16px between shared list entries' boundaries and their content. Remove the redundant rule/padding above visual covers. Keep the approved portrait, hero typography and internal spacing unchanged. Share the open interest grid and compact WorkCard with Academic/Projects; list pages retain their list composition until Steps 4–5. Shared headings, list rows, article flow and page introductions follow the same scale; retain 44px link targets and readable line heights. Use these spacing roles for all future page redesigns.

### Final responsive refinements

Move the Academic link into the Home research-interests heading, using the full label on desktop and “More” on mobile (accessible name remains descriptive). On mobile, place the theme control left of the menu and align its popover accordingly; desktop navigation remains unchanged. In Home project footers, preserve left-aligned resources and right-aligned tools on one line, but show tools first if the mobile groups wrap. Retain the approved spacing, hero and shared components.

## Step 4 — Academic page (approved)

Improve research interests and personal motivation, education (with thesis links where verified), publications (accurate citation, own-name emphasis, concise summary, contribution and supporting resources), selected academic projects drawn from canonical project records, research experience and workshops. Classify workshop involvement accurately. Academic awards/certificates only where relevant. Keep academic profile links. Do not invent actual content; omit empty sections. The page should remain credible with one publication.

Implemented: compact academic history with dates and institutions, shared research interests and visual project cards, a single preview notice for visible drafts, inline academic profile links, and compact citations with optional summary, individual contribution and supporting links. Education, research roles and academic activities can reference canonical projects through `relatedWork`. No new verified achievements, dates, roles or publication relationships asserted; the refinement adds labelled fictional examples only. All empty sections remain conditional.

Commit: `feat: refine academic background and scholarly contributions`

**Refinement:** recognizable Scholar/ORCID and institution icons; structured GPA, thesis, coursework and notes; compact inline publication citations; teaching, presentations and other activities; draft-only education examples and sample PDF/PPTX resources. Remove public sample assets before release.

## Step 5 — Projects page (approved)

Present scientific, engineering and personal projects in one collection, visually curated with optional cover images (real research figures, application screenshots, diagrams, demonstrations). Preserve tag/date styling above title; retain project kind separately from topic tags and tools. Make contributions, constraints and outcomes clear. Scientific visuals should not crop important information. Use tag filters whenever a topic can narrow the visible collection; defer unnecessary complexity. Confidential projects may omit code and data, with shareable summaries. Reuse the homepage cover schema/components where possible.

Implemented: one chronological project list using the approved Home WorkCard, cover dimensions and compact footer. All four drafts have labelled conceptual covers; covers remain optional. Following owner feedback, topic filters are available for any collection with meaningful categories, and desktop entries have a cover on the left and information on the right. Preserve listing anchors and link only to actual detail articles on the Projects page. Keep dates top-right, technology-first wrapping at all viewport widths, and no redundant View project links. GitHub is a compact profile resource and the draft notice appears above the collection. No changes to the approved Home or Academic layouts.

Commit: `feat: showcase unified projects with visual evidence`

## Step 6 — Experience page (implemented; review pending)

Refine professional experience, role context and related project links; technical skills grouped by useful capabilities, certifications/professional development, teaching and volunteering as appropriate. No skill percentages, fabricated achievements or duplicated academic history. Keep the verified CV accessible. Review chronology, conditional sections and responsive layout.

Implemented: shared timeline for employment and other experience, organization icons and top-right dates; compact profile/CV links and conditional preview notice; two-column skill groups with neutral tags, descriptions and optional project references; compact certificate and award lists with no trailing divider. All visible records are shown without the old expandable lists. Existing academic content remains unchanged. The confirmed AI Engineer title is preserved with fictional preview-only employer and role details; other examples remain drafts. No dependencies or assets added.

Validation: content check, 11 content tests, four theme tests and 48 isolated browser state checks passed across six widths, both themes, and normal, long-content, preview-disabled and empty states. Full pinned Next.js build, lint, type checking and hydration remain unverified.

Refinement: skill groups reuse the research-interest accent and heading style, with the shared project Stack component for neutral technology tags. Responsive utility classes provide a layout fallback; content and preview behavior are unchanged.

Commit: `feat: refine professional experience and demonstrated skills`

## Step 7 — Project detail pages (approved)

Keep one shared renderer and canonical project URLs. Scientific articles: question, data, methods, findings, individual role and limitations. Engineering case studies: problem, constraints, architecture, decisions, implementation, outcome and role. Use flexible headings, supporting resources near the top where useful, readable code/tables and conditional contents navigation. Distinguish conceptual figures from results and link to related publications without duplication.

Implemented: shared project detail header with metadata above the title, right-aligned date, summary and optional contribution; technology tags on the left and icon-based resources on the right, with technologies preceding resources on wrapping. Resources appear once near the top. Cover images retain natural proportions and are omitted from the header when the same image already occurs in the article. The contents panel appears for four or more level-two headings, alongside the article at wide widths and above it on smaller screens. Reading-column width, section spacing, image captions, accessible scrolling code blocks with optional language labels, and editorial tables with internal separators are refined. No content records, article Markdown, project routes, or dependencies changed.

Validation: content check, 11 content tests, four theme tests and 48 isolated Chromium layout checks passed across six widths, both themes, and four article states (thesis, pipeline, long content, short text-only). Checked top-right dates, footer wrapping, heading anchors, contents placement, figures without duplication, local code overflow, keyboard-focusable scrolling regions and no page-level horizontal overflow. Browser preview used transpiled component markup, Tailwind 4.1.10 and mocked client hooks, not a running Next.js application. Full pinned build, typecheck, lint and hydration remain unverified.

Commit: `feat: improve scientific and engineering project case studies`

## Step 8 — Global design refinement (implemented; awaiting review)

Verify font loading, typography, spacing, consistent metadata, nav/footer, keyboard accessibility, focus, reduced motion, mobile overflow, zoom and neutral dark mode. Preserve approved hero. Check both themes and narrow/mobile/tablet/desktop widths; target WCAG 2.2 AA without claiming conformance without testing. No decorative filler or unnecessary new dependencies.


Implementation: preserved the approved page layouts, hero component, design tokens and content records. Footer profile links reuse the hero's SVG icons; mobile header controls follow visual order in the DOM, with focus entering the disclosed menu and Escape returning focus. Current-page navigation uses neutral text and an accent underline; interactive borders, focus visibility and forced-colors styles are strengthened. Existing local font preferences and fallbacks are retained rather than adding remote fonts or dependencies. Removed unused project title-arrow CSS.

Validation: content check, 11 content tests, four theme tests and 74 isolated Chromium browser states passed (five page types, six widths, both themes, open-menu states, 200% root text resizing at 640px, and a forced-colors/reduced-motion state). Checked page overflow, visible text contrast against the page background for selected roles, header tab order, native popover open/dismiss, footer targets and image loading. The mobile menu's expanded state is simulated, not hydrated; browser zoom, screen-reader behavior, full Next.js build, lint and application typecheck still require local verification.

Commit: `refactor: polish portfolio design and accessibility`

## Step 9 — Production readiness

Prepare real content incrementally throughout steps: actual paper metadata and links, two reported conference workshops (role to be confirmed), education, thesis, projects, professional experience, CV and profiles. Verify dates, authorship, contribution, permissions, assets and external links. Remove sample assets and replace/remove sample CV; turn preview off; inspect export. Preview/noindex is not access control; public assets are still public. Verify actual domain before metadata/sitemap/canonical configuration. Run full dependency-installed build, typecheck, lint, accessibility and performance checks. Maintain content after real milestones, not artificial update timestamps.

Commit: `chore: verify content and prepare portfolio for deployment`

## Review workflow

Implement only the agreed scope. Provide the complete project, changes, limitations and Git commit after every step. Review locally in both themes and on desktop/mobile before approving. Run `npm run content:check`, `npm run content:test`, `npm run theme:test`, `npm run lint`, `npx tsc --noEmit` and `npm run build` where dependencies are available. Never claim a full app render from an isolated preview. No automatic promotion of draft data.

Step 2 validation: content sync/check and six content tests pass; four theme tests pass with available TypeScript. Full Next.js dependency-installed build, lint, application typecheck and browser rendering still need local verification. No new dependency added.

Step 3 validation: seven content tests and four theme tests passed; 60 isolated Chromium layout checks (five widths, two themes, six content states) passed using rendered TSX markup and available Tailwind 4.1.10. The actual Next.js application, its pinned Tailwind version, full typecheck, lint and build were not available for verification. Header/footer are omitted from the isolated previews. Hero markup/assets and pre-existing CSS verified unchanged.

Compact-card refinement validation: all 11 existing tests and 60 isolated Chromium layout checks passed. Verified title links, absence of duplicate project actions, icon labels, 44px resource link targets, unchanged cover dimensions and no horizontal overflow. Full Next.js build and lint remain unverified.

Footer refinement: compact homepage resource links are left-aligned and technology tags right-aligned, with independent wrapping and inline icon/label pairs. The shared text-link variant and all other pages remain unchanged.

Spacing refinement validation: all seven content and four theme tests passed; 110 isolated Chromium layout checks passed (five widths, two themes, six Home content states and five existing page/detail compositions). Checked actual cover-to-metadata, metadata-to-title and title-to-summary gaps, matching site gutters, footer alignment, inline resource icons, touch targets and overflow. Page/section spacing is intentionally reduced globally; Hero.tsx and internal portrait styles are unchanged. Static component previews omit header/footer and mock client hooks; full Next.js build, interactive hydration, lint and application typecheck remain unverified.

Final responsive refinement validation: all 11 existing content/theme tests and 120 isolated Chromium layout checks passed across six homepage content states, ten viewport widths and both themes. Verified header control order, responsive Academic link label, inline and wrapped project footers, and native theme popover positioning. Preview uses mocked React client hooks and menu icon; full Next.js build, lint, typecheck and interactive hydration are not verified.

Education refinement: replace horizontal entry dividers with a theme-aware chronological timeline; stack GPA beneath the period on desktop and mobile; retain university icon, thesis, coursework, description, draft markers and resources. Education notes are no longer rendered; existing content is preserved. Other academic sections remain unchanged.

Education timeline validation: content sync check and all 13 content/theme tests passed. 60 isolated Chromium layout checks across six viewport widths, two themes and five content states passed; verified stacked GPA, note removal, single-entry rail behavior and no education-section horizontal overflow. Full Next.js build, lint, typecheck and hydration remain unverified.

Academic history refinement: reuse the education timeline for research and teaching experience. Use shared top-right date alignment across academic records, publications, project metadata and professional records at all widths; preserve GPA below dates. Shared editorial lists and the skills table omit trailing borders while retaining internal dividers. No content changes.

Validation: content check and all 13 existing tests passed. 108 isolated Chromium layout checks (six widths, two themes, nine content/page states) verified top-right date placement, GPA alignment, trailing divider removal, timeline visibility and no horizontal overflow. Full Next.js build, lint, typecheck and hydration remain unverified.

Step 5 validation: content check, ten content/filter tests and four theme tests passed. 96 isolated Chromium layout checks across six widths, two themes and eight project collection states (normal, single, text-only, mixed, empty, large, filtered, long metadata) passed. Verified 16:10 covers, date placement, mobile footer wrapping, no self-links and no horizontal overflow. Filter logic is unit-tested; filtered browser snapshots use a mocked React state, not actual hydrated interaction. Full Next.js build, application typecheck, lint and hydration remain unverified. No new dependencies.

### Step 5 refinement — project list and tag filters

Restore tag filters whenever a topic can narrow the visible collection, including small collections. Projects uses a horizontal image-left/text-right editorial list on desktop with dividers above and between entries, never below the last entry. Mobile retains image-first cards. Home and Academic retain their visual grids. Shared project footers put resources left and technologies right on one row; when groups wrap, technologies precede resources at every viewport width. No content or dependencies changed.

Validation of refinement: content check, 10 content/filter tests and four theme tests passed. 168 isolated Chromium layout checks passed across six widths, both themes and 14 content/page states, including forced wrapping on Home, Academic and Projects. Full application build, lint, type checking and hydrated filter interactions still require the installed pinned dependencies.

### Step 5 final refinement — shared project collection

Use one `ProjectCollection` and `ProjectList` across Home, Academic and Projects, with shared `WorkCard` content. Desktop grids remain two columns; the Projects desktop list is horizontal. Every mobile collection uses the same stacked card layout and separators above and between entries, never below the last. Technology tags are left-aligned and precede right-aligned resource links on wrapping. Remove project title arrows, retaining title navigation. Reuse the Home GitHub brand icon for the Projects profile link.

Validation: content check, 10 content/filter tests and four theme tests passed. 168 isolated Chromium layout checks passed across six widths, both themes and 14 states. Verified image placement, date alignment, absence of title arrows, mobile dividers, desktop list dividers, mirrored footer alignment, forced wrapping and no horizontal overflow. Identical GitHub SVG markup verified on Home and Projects. Full application build, lint, type checking and hydrated filter interactions remain unverified.

### Step 8 refinement — Projects introduction spacing

Group the Projects introduction, optional preview notice and filter/list within the existing compact collection rhythm (16px) instead of separating the introduction with the global page-section gap. Preserve 44px resource link targets, project layout and filtering. To remove the development notice and all draft records/routes, set `preview: false` in `content/settings.json` and restart or rebuild. Keep preview enabled while editing fictional examples; disabling preview does not remove public sample assets.

Validation: content check and all 15 automated content/theme tests passed. Twelve paired isolated Chromium checks (six widths, both themes) confirmed the reduced gap, retained GitHub touch target, visible filters and no horizontal overflow. Full Next.js build and hydrated interaction remain unverified.
