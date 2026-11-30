# Personal website — current design and development plan

## Purpose and audience

A personal academic website for potential PhD supervisors and researchers, with a separate technical portfolio for engineering opportunities. Prioritize evidence of scientific interests, research ability and personal contributions over generic marketing language.

## Agreed information architecture

| Page | Responsibility |
| --- | --- |
| Home | Hero with contact links, CV and invitation, combined interests/background overview, selected research and projects |
| Research | Introduction and academic profiles, compact research interests, structured publications, lab/role-based research experience with related work links, separate scientific outputs |
| Projects | Filterable single-column technical work, date/kind/tag/stack metadata, resource links and individual Markdown case studies |
| Background | CV download note, grouped skills, education, typed experience (newest three initially), selected awards and selected certifications with expand controls |
| CV | Download link for verified CV; labeled sample in preview mode only |

Keep About and Contact integrated into Home and the footer. Keep `/about`, `/contact`, and `/experience` as compatibility pages with noindex metadata; do not put them in primary navigation. Publications stay inside Research. No blog or extra page is planned without substantive content.

## Visual system

- Warm paper `#F8F7F4`, ink `#20252B`, muted text `#5F6F83`, accent `#254B56`, subtle borders.
- System-aware light/dark palette using semantic tokens in global CSS. Dark mode uses warm charcoal, light ink and muted teal; header appearance control offers System, Light and Dark with persistent local overrides. No new dependency; all shared components use the same palette. Dark-mode content roles use neutral linked headings, cool-gray links and subdued teal topic/publication tags, preserving stronger teal for active controls, callout rules and interactive feedback. Light-mode colors are unchanged.
- Serif headings and sans-serif body; prefer Source Serif 4 and Inter, with offline-safe Georgia/system fallbacks until local webfonts are available.
- One 66rem outer container and responsive gutters on all pages, including detail pages. Restrict long paragraphs to about 65ch, not entire pages.
- Flat editorial lists, subtle dividers, no decorative marketing cards or gradients.
- Homepage portrait on the right on desktop; on mobile portrait beside the name and credentials, biography below across the full width.
- Desktop navigation at 56rem; mobile menu below it. Keep keyboard access, 44px navigation touch targets, outside dismissal and Escape focus return.
- Preserve semantic heading order, focus styles, reduced-motion behavior and responsive figures, tables and code blocks.

## Content architecture (current, supersedes earlier phases)

Use `content/` as the single author-edited source. JSON holds profile, page descriptions, interests, publications, background and metadata for each research/project entry. Optional same-name Markdown holds the full article. Each record uses a stable filename/ID; `selected` controls homepage inclusion and `draft` controls publication. `settings.json` controls preview mode. Fictional examples are drafts in ordinary content files, not special variables or duplicated arrays.

The server-only `lib/content.ts` calls the shared `lib/read-content.cjs` loader. It reads, validates, sorts and filters the source directly, resolving profile credentials through IDs in `background.json`. `lib/types.ts` describes the normalized data. `lib/markdown.cjs` parses the limited article dialect. No generated JSON, legacy `data/` adapters, duplicated research/project list components or unused navigation CSS are retained.

`WorkCard.tsx` renders research and project entries on Home and their respective listings. `EntryMeta.tsx` renders the same compact tag and date row above work and publication titles, including work detail pages; `EntryList.tsx` owns the shared full-width editorial list styling; `ResourceLinks.tsx` gives resource and profile links the same appearance. `ProjectFilter.tsx` filters pre-rendered project entries without importing server content. Research roles and work remain separate; role references resolve to the original research or technical project. Dates, tag arrays, publication metadata, related work and links are validated by the content loader. `WorkDetail.tsx` and `ArticleBody.tsx` provide the shared article presentation. The single route synchronization script creates thin static entry points for articles and deletes obsolete generated routes. Static route generation is deliberately retained to support the existing static-export setup and empty published collections without introducing an unverified routing change. Run sync at startup/build and restart development after editing content. Automated tests live separately in `tests/`.

## Latest page refinement decisions

- Preserve the desktop/mobile hero composition, remove the research CTA, place the contact invitation and links in a shared border-left note directly below the biography (invitation first). The standalone bottom Contact section is removed; its legacy anchor is retained. Home uses “Current role” in the overview.
- Academic profile links live on Research only. Home and footer offer email, professional profiles and a CV download; Background offers the same CV download in a note below its introduction. The sample CV is visibly labeled and its links are hidden outside preview mode; replace or remove the public PDF before publishing.
- All work entries use the same minimal metadata treatment: kind, compact topic tags, date, title, summary, quieter stack tags and resource links. JSON uses `tags`, not `types`. Filters are compact, wrap on mobile and compare tags case-insensitively.
- Home, Research, Projects and Background reuse SideNote for contact, academic profiles, GitHub and the CV respectively. The general preview notices have been removed from the main pages; draft labels, draft-article notices and preview noindex remain.
- Research presents introduction, academic profiles, research interests, structured publications, research experience and research work. Publications display type, clickable title, ordered authors (own name emphasized), venue and year. Research experience describes roles and lab responsibilities, with automatically resolved `relatedWork` references; individual scientific outputs remain separate.
- Background shows grouped skills, education, the latest three dated experiences, selected awards, and selected certifications. Each expandable section now uses one continuous list, with its toggle below all visible rows, a subtle reduced-motion-aware reveal and a collapse action.
- Keep JSON/Markdown in `content/`, one server loader and one route-sync script. Avoid parallel data copies. No new dependencies.

## Roadmap

| Phase | Status |
| --- | --- |
| 1. Layout foundation | Implemented |
| 2. Typography and design system | Implemented; local preferred fonts pending |
| 3. Header and footer | Implemented, including styling hotfix |
| 4. Homepage refinement | Implemented, optimized WebP portrait |
| 5. Information architecture | Implemented; mobile portrait beside name |
| 6. Interior page consistency | Implemented, draft content for realistic layouts |
| 7. Content architecture | JSON/Markdown migration and whole-project cleanup implemented |
| 8. Academic and professional content | Page structure, cards, filters and expandable sections audited and refined; replace drafts with verified content next |
| 9. Performance and accessibility | Pending comprehensive audit |
| 10. Final testing and deployment | Pending full build and release checks |

## Release checklist

1. Install the pinned dependencies with `npm ci`.
2. Run `npm run content:sync`, `npm run content:check`, `npm run content:test`, `npm run lint`, and `npm run build`. Run `npx tsc --noEmit` after Next.js generates its types.
3. Inspect the actual application and exported site at 320, 360, 390, 640, 768, 895, 896, 1024, 1440 and 1920px, including both sides of navigation breakpoints. Check zoom, landscape and overflow. Test mobile navigation, keyboard focus, all links, images, long content, and back links. Do not treat isolated content tests as full app tests.
4. Replace all fictional examples, set `preview` false, remove unused draft assets, synchronize, and build again. Confirm only verified records are published and CV links are valid. Check metadata, favicon, contrast, accessibility and site performance.
5. Serve and inspect `out/`, then deploy to the chosen static hosting provider.

## Known limitations and outstanding decisions

- Preferred webfonts are not bundled. Use fallbacks until actual font files are available; do not reintroduce remote font downloads during the build.
- The Markdown parser supports a limited dialect, not full CommonMark/GFM or LaTeX. Replace it with a maintained Markdown library if richer scientific content is required.
- No verified CV, thesis text, paper citation, full employment/education history or confirmed project details have been supplied yet; existing drafts are illustrative.
- The current review is based on the newly uploaded archive. Content regression tests pass, including chronology and published-to-draft link protection. The complete Next.js build and visual verification require the pinned dependencies; offline install failed and registry DNS was unavailable. Example links point to example.org only for layout demonstration.
- The prior development hydration warning involving the Paknevis extension is not independently verified. If it recurs, reproduce with the extension disabled before modifying the app.
