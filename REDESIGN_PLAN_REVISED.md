# Personal website — Revised redesign plan

**Status:** Roadmap agreed; Step 1 implemented, awaiting visual approval. Steps 2–8 remain unchanged.

## Objective

Build a personal, research-led portfolio that shows the connection between AI engineering and bioinformatics. The site should help prospective PhD supervisors, collaborators and technical employers understand the person, the scientific questions, and the work behind the credentials. Use the existing scientific-editorial aesthetic without turning it into a journal, CV replica or marketing landing page.

## Non-negotiables

- Retain Home, Research, Projects, Background and conditional CV navigation.
- Retain static export, validated JSON/Markdown, generated detail routes, and existing theme preference behavior.
- Keep serif headings, sans-serif body, warm light and neutral dark palettes; avoid broad teal recoloring.
- Keep the hero contact message and left-rule SideNote style. Preserve existing project/publication tags and metadata above detail titles using EntryMeta.
- Use real figures and screenshots only; text-only entries must look complete. Never promote fictional examples to verified work.
- Make small, reviewable changes. Do not replace working components or add dependencies without an identified need.

## Audit (completed)

The 66rem container, 65ch reading measure, responsive type tokens, accessible navigation, shared metadata, publication author emphasis, article blocks, conditional table of contents, draft filtering and route generation already exist. The primary visual issue is repeated bordered lists and similar entry compositions across pages. Home mixes research and projects in one chronological list; Background starts with skills; filters appear for two draft projects. WorkMeta appears unused and duplicates EntryMeta. Article resources are only at the end. CSS names Inter and Source Serif 4 but no bundled font files or explicit loader were found; verify actual font use visually before changing fonts. The preview is not access control, and public sample assets can be exported even when preview is off. Root metadata already sets noindex in preview and per-page titles/descriptions exist.

Baseline checks: `npm run content:check` passed (2 synchronized routes); `npm run content:test` passed (5 tests); `npm run theme:test` passed (4 tests). Browser layout, lint, type checking and production build were not verified in the uploaded archive because installed dependencies were absent.

## Step 1 — Homepage introduction and personal identity

**Scope:** Hero.tsx, ProfileLinks.tsx (opt-in icon variant), profile.json (portrait path only), globals.css (hero-scoped rules), and the new transparent portrait asset.

- Give the name and portrait intentional prominence while keeping the current professional identity (AI Engineer · MSc in Bioinformatics).
- Retain the current first-person introduction as the baseline. Explain research motivation rather than inventing a thesis topic or biography.
- Keep the contact invitation and its SideNote rule; present email, GitHub, LinkedIn and conditional CV as separate icon-and-label links. No large CTA block. Footer and other profile links retain their original presentation.
- Use a larger transparent portrait on desktop, with a circular theme-adaptive CSS frame and a silhouette that extends above the circle. On mobile, center the portrait above the name and professional title; keep the introduction and contact content left-aligned. Use a slightly thicker 2–3px theme-adaptive ring at all sizes. Use a mobile-only minimum effective 20px horizontal gutter; keep icon-and-label contact links centered in one row when they fit, with natural wrapping on narrow screens and the sample CV label retained. Do not alter the lower homepage, navigation or tags in this step.

**Review:** Content sync and all nine existing tests passed (theme tests used the environment’s global TypeScript). Isolated Chromium hero preview checked at 320, 360, 390, 414, 768, 1024 and 1440px in both themes (single-row links at 360–414px; natural wrapping at 320px; no horizontal overflow); full Next.js application build, lint and type check still require project dependencies. Await user approval before Step 2.
**Commit:** `refactor: refine homepage introduction and personal identity`

## Step 2 — Homepage work hierarchy

**Scope:** app/page.tsx, existing work/interest components, one small featured-work composition if needed.

- Replace the redundant Interests and background summary and mixed selected-work list with selected research, concise research directions, and selected technical projects.
- Reuse the existing selected flag and source entries. Show one leading research entry where suitable, and up to two or three technical entries; do not duplicate them. Allow authentic optional visuals without requiring them. Do not invent results or use the sample workflow as an authentic figure.
- Include links to Research, Projects and Background. Hide sections when no visible content exists. Keep clear draft labels in preview.
- Give research priority through order, not through marketing cards or excessive size. Preserve balanced engineering visibility.

**Review:** Text-only and visual variants, empty state, one and several entries, mobile and both themes.
**Commit:** `feat: separate selected research and engineering work on home`

## Step 3 — Research page

**Scope:** app/research/page.tsx, ResearchInterestList, PublicationList, existing work components and content records as needed.

- Use a focused research statement; avoid repeating Home verbatim. Specific scientific questions require the owner's approval.
- Present research directions as readable short paragraphs or a compact grid, not a bordered table for every interest.
- Show Publications and research work prominently, with research experience after the substantive work. Proposed order: statement, interests, publications, thesis/research work, research experience, workshops/talks if relevant and verified. Adjust order based on actual evidence.
- Keep academic citation formatting, owner-name emphasis and EntryMeta tags. Distinguish workshops from publications; decide classification based on whether the owner presented, organized, taught, attended or published something.
- Retain Google Scholar and ORCID links; avoid repeated filler.

**Review:** Single-paper layout, optional thesis, unpublished or ongoing work, draft exclusion, links, both themes.
**Commit:** `feat: refine research page and academic work presentation`

## Step 4 — Projects page

**Scope:** app/projects/page.tsx, WorkCard, ProjectFilter, optional fields in types/loader with tests.

- Let the strongest projects lead, but retain compact text-first entries. Reuse shared metadata above titles and keep technology stack visually secondary.
- Explain problem, individual contribution, technical approach and outcome where confirmed. Show images only when informative.
- Retain filters, hide when they add little value (roughly fewer than six visible projects or no meaningful categories). Ensure a chosen filter covers the full displayed collection, including featured work if filtering is present. Avoid unnecessary result count when filters are hidden.
- Add optional fields only after confirming a concrete need; no redundant featured/selected flags.

**Review:** Filter behavior, keyboard focus, long tags, missing image, confidential project without repository, no duplicated featured entries.
**Commit:** `feat: improve project hierarchy and filtering`

## Step 5 — Background page

**Scope:** app/background/page.tsx, BackgroundList, ExpandableList, background content.

- Proposed order: Education, Professional experience, Teaching/volunteering (if applicable), Technical and research skills, Awards, Certifications. Keep research roles primarily on Research and connect related work without duplication.
- Use simple chronological alignment, not a decorative timeline. Keep substantial roles visible; reserve expansion for secondary entries if warranted.
- Use compact capability-based skill groups only after confirming skills. Keep conditional CV link near the top. Add thesis/project links using existing resource links or structured references when required.

**Review:** Important experience visible, sparse sections still look complete, correct dates, CV visibility, accessible expansion.
**Commit:** `refactor: prioritize education and professional experience`

## Step 6 — Research and project detail pages

**Scope:** WorkDetail, ArticleBody, EntryMeta, types/loader and tests only where needed.

- Keep metadata above the title. Make primary resources available near the top when they exist. Add compact context and optional figure only if content warrants it.
- Keep one shared renderer and let article Markdown tell different stories. Research: question, methods, results, limitations, individual contribution. Engineering: problem, approach, architecture/decisions, contribution, outcome and limitations. No mandatory empty headings.
- Retain existing conditional contents navigation; consider a sticky sidebar only if long real articles and sufficient desktop width justify it. Keep readable prose and allow figures, code and tables to be wider. Do not recolor scientific data.
- Add related links only where useful. Remove unused WorkMeta after confirming references and regression coverage.

**Review:** Both generated routes, short/long articles, mobile overflow confined to tables/code, links and draft behavior, both themes.
**Commit:** `feat: refine research articles and engineering case studies`

## Step 7 — Global consistency and polish

**Scope:** globals.css, shared layouts, Header/Footer/Navigation/ProfileLinks and related primitives only if justified.

- Refine spacing, hierarchy, borders and font delivery based on rendered pages; keep the existing container unless evidence supports widening it. Keep color usage restrained and publication/project tags consistent.
- Preserve accessible keyboard navigation and system/manual theme preference. Keep footer compact; do not add every social link merely to fill space.
- Test all pages at 360, 390, 768, 1024, 1440 and 1920px, both themes, keyboard, reduced motion and zoom. Check contrast and heading semantics; target WCAG 2.2 AA but do not claim compliance without appropriate testing.

**Commit:** `refactor: polish shared layouts and accessibility`

## Step 8 — Verified content and release readiness

Content preparation begins alongside Steps 1–6, rather than waiting until release. Confirm actual biography, paper citation/DOI, thesis, workshops and roles, engineering contributions, approved visuals, CV and profile links. Never mark examples published as a design exercise.

- Keep preview local or explicitly protected if deployed; noindex is not access control. Replace/remove sample CV and unused sample public files before public export. Check static output for draft routes and assets. Never store confidential work in public assets.
- Preserve existing titles/descriptions; add canonical, sitemap, robots and sharing metadata once production domain is known. Include only real public content. Add structured data only where accurate.
- Check performance, link validity, console, accessibility and export. Avoid unrelated framework or dependency migrations.

**Commit:** `chore: verify content and prepare production export`

## Review protocol for every step

1. Agree on scope and design changes before implementation.
2. Provide exact files to replace (or patch), and identify any schema migrations or removed files.
3. Run applicable dependency-free checks and, when dependencies are available, lint, type check and production build. Review at least desktop and mobile in both themes.
4. Explain untested items and request visual feedback. Adjust within the same step until approved; then commit and continue.

Suggested local checks:

```bash
npm run content:check
npm run content:test
npm run theme:test
npm run lint
npx tsc --noEmit
npm run build
```

Use `npm run dev` for visual review. Follow the repository's AGENTS.md and installed Next.js documentation before modifying framework-specific code. Build uses static export; inspect/serve `out/` for production testing.

## First checkpoint

Review Step 1 locally in light and dark modes on desktop and mobile. Approve or refine the hero before starting Step 2. No global redesign, dependency changes or invented personal content.
