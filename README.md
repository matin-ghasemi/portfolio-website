# Personal academic portfolio

An evidence-driven academic and engineering portfolio built with Next.js, TypeScript and Tailwind CSS. The site uses static export and one responsive 66rem container across all pages.

The active roadmap is `REDESIGN_PLAN_REVISED.md` (v3). `REDESIGN_PLAN.md` is historical.

Main navigation: Home, Academic, Projects, Experience, and a conditional CV link.

## Development

Use a Node.js version supported by the pinned Next.js release (Node.js 22 is recommended).

```bash
npm ci
npm run dev
```

To validate and export the site:

```bash
npm run content:check
npm run content:test
npm run theme:test
npm run lint
npm run build
```

Next.js generates `next-env.d.ts` and its route types during development or build. After starting the dev server or building, you can also run `npx tsc --noEmit`.

Serve `out/` with a static HTTP server. Do not use `next start` for a static export.

## Appearance

The header appearance button offers System (default), Light and Dark. System follows the browser/OS color preference, including live changes. Manual choices are stored locally in the browser; choosing System removes the saved override. A small inline initialization script restores the override before first paint, and CSS handles the default even without JavaScript. The palette lives in `app/globals.css` and applies to all shared components. The native popover and `light-dark()` color function require a current browser; the site targets modern browsers. Images and the CV retain their original colors. In dark mode, linked entry titles use light ink, ordinary links use cool gray, and topic/publication labels use a subdued teal surface with soft gray-teal text. Teal is reserved primarily for active controls, hover/focus feedback and the shared callout rule; light mode retains its original colors.


### Global typography and navigation

The approved type scale and serif/sans-serif stacks remain in `app/globals.css`. Inter and Source Serif 4 are preferred **only if installed on the visitor's device**; otherwise the browser uses the existing system sans-serif and Georgia/Times fallbacks. No remote font request, bundled font file or build-time font download is required. Identical font rendering across operating systems is not guaranteed.

The desktop header displays navigation followed by the theme control. On mobile, the theme button precedes the menu button in both visual and closed-menu keyboard order. Opening the menu moves focus into the disclosed links; Escape closes it and returns focus to the menu button. The footer reuses the hero's profile icons without repeating the hero's larger presentation. Keep 44px link and control heights, the visible current-page underline, the keyboard skip link and theme-aware focus outlines. Quiet content dividers remain subtle; interactive filter borders have a separate contrast token. Reduced-motion and forced-colors preferences are supported. These measures are not a claim of full accessibility conformance.

## Project structure

```text
app/             Next.js pages, metadata and global CSS
components/      Shared layout, homepage and content components
content/         All editable JSON and Markdown
lib/             Content loading, validation, parsing and TypeScript types
public/          Public images and documents
scripts/         One static route synchronization command
tests/           Automated content and theme tests
```

`content/` is the only source of authored content. The server reads it directly using `lib/read-content.cjs`, which is also used by the route synchronization command. There is no generated JSON copy and no per-collection adapter layer. `lib/content.ts` is the server-only application entry point; client components receive the information they need as props.

The route synchronizer writes small generated `page.tsx` entry points for articles, with no duplicated article text or presentation logic. They call the same detail-page template. Explicit static routes are retained to support static export even when a collection contains no published articles. Do not edit these generated files by hand.

Content changes are loaded when the server starts. Stop and restart `npm run dev` after editing JSON or Markdown; this also synchronizes new/deleted detail pages. `npm run build` synchronizes automatically. `npm run content:sync` is available for a manual synchronization.

## Edit website content

| File | Purpose |
| --- | --- |
| `content/profile.json` | Name, biography, portrait, email, CV and social links |
| `content/pages.json` | Page titles and introductory text |
| `content/background.json` | Education, typed experience, research roles, skill groups, awards, certifications, academic activities |
| `content/research-interests.json` | Research topics and descriptions |
| `content/publications.json` | Structured publication metadata and paper links |
| `content/projects/` | All scientific, thesis, engineering and personal project metadata and Markdown articles |
| `content/settings.json` | Preview setting |
| `public/images/` | Image assets |

### Profile and background

In `profile.json`, `educationId` and `professionalExperienceId` reference the relevant entries in `background.json`. Their titles are used for the credentials in the hero. Edit the actual degree or role once, in `background.json`. Both IDs must reference visible records; the professional role must have type `Professional` (case-insensitive). Update these references if you change or remove an entry. The `introduction` remains an independently editable personal biography.

The shared `background.json` is intentionally retained as the single source for academic and professional records. Academic displays `education`, `researchExperience`, `teachingExperience`, `presentations`, `academicActivities` (conferences and workshops), `otherAcademicActivities`, and awards/certifications marked `"scope": "academic"`. Experience displays `experience`, `skills`, and other awards/certifications (including those with no scope yet). Use `"scope": "professional"` for explicitly professional awards/certificates. An academic activity has the same entry fields as an education/experience record; record the actual role in `type` or `description` (e.g. attendee, presenter, organizer) only when known. Experience entries use `type` such as Professional, Teaching or Volunteer. Professional entries appear separately from other experience.

Use `startDate` (YYYY-MM-DD) for sorting, `year` as fallback, and `period` as an optional display label. Undated records sort after dated ones. `selected: true` highlights awards and certifications on Experience; where none are selected, the latest three show initially. Experience sections initially show the latest three entries and can expand. Empty sections are omitted. Research roles accept `relatedWork` references to the unified Projects collection.

The included `public/cv.pdf` is a clearly marked, generic CV template. `profile.json` sets `"cvUrl": "/cv.pdf"` and `"cvDraft": true`; the sample links appear only in preview mode. Replace the PDF with a verified CV, then set `cvDraft` to false or remove the flag. Remove the sample PDF if you choose another URL. A local CV link downloads the PDF from Home, Experience and the footer; the navigation opens it. An external HTTP(S) CV URL is also accepted, though downloading depends on that host. Static export includes every public asset, so disabling preview hides the sample links but does not remove the PDF file. Academic profile links appear on Academic only.

### Research experience and related work

A lab role describes your appointment and responsibilities, not a duplicate project article. In `background.json`, a `researchExperience` entry can reference a project by filename ID using the `projects` collection:

```json
{
  "id": "example-research-role",
  "title": "Graduate researcher",
  "organization": "Example lab",
  "period": "2024–2025",
  "startDate": "2024-01-01",
  "description": "Research responsibilities and contributions.",
  "relatedWork": [
    { "collection": "projects", "id": "example-thesis" },
    { "collection": "projects", "id": "example-pipeline" }
  ],
  "draft": true
}
```

Related links automatically use the work title and its article route (or the listing anchor when there is no Markdown article). A published role cannot reference unpublished work in a non-preview build. Selected academic projects are pulled from the same Projects collection, not a second authored list.

### Unified projects

Create `content/projects/my-project.json`:

```json
{
  "title": "My project",
  "kind": "engineering",
  "summary": "A short description of the problem and approach.",
  "year": 2025,
  "tags": ["Bioinformatics", "Software"],
  "stack": ["Python", "pandas"],
  "selected": true,
  "draft": true,
  "links": [{ "label": "Repository", "href": "https://example.org" }]
}
```

The filename is the URL slug, using lowercase letters, numbers and hyphens. `title` and `summary` are required; `year`, `selected`, `draft`, `tags`, `stack` and `links` are optional. Each tag becomes a card topic label. Topic filters appear whenever at least two visible projects exist and a tag can narrow the collection; filters compare tags case-insensitively and deduplicate repeated labels. Use consistent spelling for display. The shared `EntryMeta.tsx` component renders project category tags, draft labels and right-aligned dates above titles in project listings and detail pages. Stack tags list tools or methods; resource links use the same understated text-link style as profile links (for example GitHub, Paper, or Demo). Home and Academic use the same responsive visual card grid (two columns from 48rem, one below); Projects uses a horizontal editorial list from 48rem and stacked visual cards below. The Projects page shows every visible project once, newest first; entries without Markdown keep their listing anchor but have no self-link on their title. Optional `kind` is `thesis`, `research`, `engineering`, or `personal`; if omitted the generic label Project is used. Use `selected: true` for Home and `academicSelected: true` for Academic. Both selections are independent. `legacyResearchRoute: true` is reserved for migrated old research entries; the generator keeps an old detail URL with a destination link while the article is visible. Use an optional `period` for a date range and `startDate` for chronological ordering; `year` is the fallback. Dated entries sort newest first by start date, with year as the fallback; selected work on Home uses the same ordering.

#### Optional project visuals and contribution

Add these optional fields to a project JSON record:

```json
"cover": {
  "src": "/images/projects/my-project/architecture.webp",
  "alt": "Describe the architecture or scientific figure",
  "caption": "Optional figure context or credit."
},
"contribution": "Describe your verified individual contribution."
```

Place the image in `public/images/` (a local image path in `public/` is required). Supported cover extensions: AVIF, WebP, PNG, JPG/JPEG, SVG and GIF. Alt text is required for a cover; caption and contribution are optional nonempty text. The visual project grids reserve a 16:10 frame and contains the entire image, without cropping. Omit `cover` for a text-only project. Do not use fabricated experimental results or screenshots; clearly label conceptual or draft illustrations. Visual card covers appear above all metadata and titles, with no visible caption; captions remain available for other presentations. All four draft examples have explicitly labelled conceptual covers, not verified results. Replace or remove these before publishing. As with article images, files in `public/` are not private when preview is disabled.

Edit `contactText` and `email` in `content/profile.json` to update the invitation in the Hero’s border-left note, above the contact links. Experience uses the same note style for the CV download.

For a detailed article, create a Markdown file with the same name, for example `content/projects/my-project.md`:

````markdown
## Problem

Describe the problem and why it matters.

## Approach

Explain the implementation using **bold**, *italic*, `inline code`, and [links](https://example.org).

- First step
- Second step

![Describe the figure](/images/projects/my-project/architecture.webp "Figure 1. Architecture overview.")

## Evaluation

| Metric | Result |
| --- | --- |
| F1 score | TBD |

```python
print("Example code")
```

## My contribution

Describe your actual contribution.
````

Add the referenced image under `public/images/` before starting the application. The synchronizer creates `/projects/my-project` automatically. A JSON entry without Markdown appears in the list only. Removing the Markdown or record removes its generated route at the next synchronization.

Project detail pages share one editorial renderer. The header uses the same tags, date placement and technology-first resource layout as the project cards. Optional contribution text is shown near the summary; resources appear once near the top. A cover is shown at natural proportions when it is not already included in the Markdown article. Four or more level-two headings enable an on-page contents panel (above the article on smaller screens and alongside it on wide screens). Figures retain captions, code retains whitespace and can scroll, and wide tables scroll within the article. Scientific articles should describe the question, methodology, evidence, contribution and limitations; engineering case studies should explain the problem, constraints, implementation, decisions and verified outcomes. These are flexible authoring guidelines rather than required headings.

The built-in Markdown renderer is intentionally limited: paragraphs, headings, basic inline emphasis, links, code, flat lists, quotes, standalone local images with optional captions, and simple pipe tables. It does not implement full CommonMark/GFM, math, footnotes, nested lists, or raw HTML. Text is rendered through React without injecting HTML. If richer academic formatting is needed, replace the parser/renderer with a maintained library rather than expanding the custom dialect indefinitely.

### Publications and interests

Publication records require `id`, `type` (e.g. Journal article or Conference paper), `title`, `venue`, `authors` (ordered array of names), `year`, and `href` (HTTP(S) or a local document in public/); `draft` is optional. An optional `relatedProjectId` references a project filename ID and generates links between the publication on Academic and the canonical project. Only add it for an actual relationship; a visible publication cannot reference hidden or missing work. The title links directly to the paper, and the year is shown separately. Authors matching `profile.name` (ignoring capitalization and repeated whitespace) are emphasized. Use the same full-name spelling in the author array. The example.org links in the included draft records demonstrate layout only; replace them with actual destinations. Interest records have `id`, `title`, `description`, optional `question`, `link` (label and href), and `draft`.

### Drafts and publishing

The example entries use the same content structure as real entries and have `"draft": true`. Replace their content or add your own records; remove draft flags only when the information is verified. To exclude all draft records and their detail routes, set `"preview": false` in `content/settings.json` and build again. Preview mode adds noindex metadata, draft labels and notices on draft articles; it is not access control. Public assets are still exported, even when no published article references them. Never put confidential information in the repository.

## Validation commands

- `npm run content:sync`: validate all authored files and synchronize article routes.
- `npm run content:check`: validate files and detect stale generated routes without writing files.
- `npm run content:test`: run the dependency-free content tests.
- `npm run lint` and `npm run build`: check the complete application with installed dependencies.

The validator checks required fields, record IDs, years/dates, linked credentials, local assets, article syntax and link schemes. Visible resource and Markdown links to missing or unpublished project detail pages (including legacy research URLs) fail validation rather than silently produce broken links. Other root-relative links must point to a known top-level route or an existing public asset. External destinations are not checked over the network. The route generator refuses to overwrite hand-written route files.

## Updating an existing checkout

Extract the current ZIP into a fresh directory or apply the matching patch to your existing checkout. Extracting over an old tree may leave deleted modules behind. Preserve your Git history and back up local content edits first. The legacy `/about`, `/contact`, `/research` and `/background` URLs remain accessible as noindex pages with destination links. The old thesis route is similarly generated only while its canonical project article is visible. These are static compatibility pages, not HTTP redirects. `/experience` is now the professional experience page.

**Migrating from Step 1:** use the supplied Git patch or a fresh extracted tree. The files under `content/research/` have moved to `content/projects/`, and `components/ui/WorkMeta.tsx` has been removed. Do not leave the old research JSON/Markdown in place: validation rejects it. If you edited content locally, merge those changes into the migrated files and update related-work references before synchronizing. The active `pages.json` keys are `academic`, `projects` and `experience`. `next-env.d.ts` and build outputs are generated locally and are not shipped.

## Current validation status

Content synchronization/check, six content tests and four theme tests pass for Step 2. Full Next.js build, application type checking, ESLint and live browser verification require the pinned dependencies. Run the development and validation commands above before deployment.

### Shared editorial spacing

Use the spacing tokens in `app/globals.css` rather than accumulating arbitrary margins: 4/8/12/16/24/32px at the default font size. `PageLayout` owns page and major-section spacing (40px mobile, 48px desktop); `Section` owns its internal content gap (12px mobile, 16px desktop). The shared site gutter is at least 20px. `WorkCard` is shared by Home, Academic and Projects: use `variant="visual"` for an optional 16:10 cover above the metadata, with a 12px gap; use the default list variant for existing editorial lists. Keep adjacent metadata, title, summary and footer groups 8px apart, use 16px list row padding, and preserve technologies on the left and compact resource links on the right. `ResearchInterestList` is shared by Home and Academic. Keep the approved hero's internal portrait and identity styles intact and preserve 44px link targets. New page layouts should reuse these tokens and components before adding exceptions.

### Academic page — optional details

Publication records support optional `summary`, `contribution`, and `links` (an array of `{ "label": "Code", "href": "https://..." }` records). The title links to the required `href`; additional distinct resources can include DOI, code, dataset, presentation or PDF. The optional `relatedProjectId` connects a publication with a canonical project. Do not invent summaries, contributions or authorship; omit unknown fields.

Education, research experience and academic activities can use `relatedWork: [{ "collection": "projects", "id": "project-slug" }]` to link an existing project (e.g. a thesis). A visible record must refer to a visible project. For workshops use `type` for the verified nature of involvement (e.g. Attendee, Presenter or Organizer), and `organization`, `period`, `description` and `links` only when verified. Empty sections are omitted, and draft records retain their draft indicators.

### Expanded academic records (Step 4 refinement)

Edit `content/background.json` for academic history. Education, research experience and teaching experience use a shared vertical timeline. Dates stay at the top-right of all dated entries at every viewport width, with GPA beneath dates in education; notes are not rendered for education (the existing optional field is retained for other activities). Education records support optional
`organization`, `location`, `period`, `startDate`, `gpa` (text, including its grading scale),
`thesisTitle`, `coursework` (array of course titles), `description`, `links`, and
`relatedWork` (project IDs). A thesis title links to a related thesis project when one is present.
Unknown facts should be omitted; no placeholder fields are required.

The confirmed MSc entry (`msc`) supplies the homepage credential. Its fictional details are
stored inside `previewDetails`, an education/experience overlay which cannot change the degree title,
ID, or draft status and is discarded when `preview` is false. Replace the sample overlay with
verified fields at the top level and remove `previewDetails` when editing the actual degree.

The Academic page also supports `teachingExperience`, `presentations`, and `otherAcademicActivities`
arrays. Each record uses the ordinary background fields (`id`, `title`, `organization`, `type`,
`period` or `year`, `description`, `links`, `draft`, and optional `relatedWork`). Keep workshop
participation under `academicActivities` and use `presentations` for talks or posters actually given.
The sample teaching record was moved from `experience` to `teachingExperience` to avoid repetition.

Links may target local PDFs or PPTX files in `public/`, or external public resources. For example,
`{"label":"Slides (PPTX)","href":"/documents/talk.pptx"}`. Local attachments are validated when
visible. Publication titles link to the paper; authors, venue and publication type share an inline
citation. Publication summaries and contributions are optional.

All files under `public/documents/samples/` are fictional demonstrations. Draft entries and sample
education details are hidden when preview is disabled. Public assets are still reachable by direct
URL, so remove sample files and replace sample links before deployment (as well as the older sample
CV and images). Do not publish private transcripts, restricted slides, or personal documents.

Dated entries share the `dated-entry-header` grid, with a capped date column so titles and tags wrap on narrow screens. Editorial lists keep the top border and separators between entries, but omit the bottom border.

### Project layout

The Projects index displays a horizontal editorial list on desktop (16:10 cover on the left, information on the right, dividers above and between entries); on mobile it keeps the image-first composition. Home and Academic retain their visual grids. All three pages use `ProjectCollection` and `ProjectList` for the same `WorkCard` presentation. All mobile project lists and the desktop Projects list have a top border and separators between entries, never a trailing border. Every shared project-card footer places technologies left and resources right when they fit; when the groups wrap, technology tags always appear first, at every viewport width. Project titles retain their links without arrow glyphs. The Home and Projects profile links reuse `GitHubIcon`.


### Professional experience (Step 6)

Experience reuses the academic timeline for professional and other roles. Dates stay top-right on every screen; certificates and awards use editorial lists without a trailing divider. All visible roles are shown in chronological order rather than hidden behind a disclosure button. Academic teaching is maintained on Academic, not duplicated here. The page introduction uses compact profile and CV links and displays a preview warning when sample content is visible.

Edit `experience`, `skills`, `certifications` and `awards` in `content/background.json`. A professional role has `type: "Professional"`, optional `organization`, `location`, `period`, `startDate`, `description`, `links` and `relatedWork`. The existing AI Engineer title is confirmed; its fictional employer, dates and responsibilities are confined to `previewDetails`. When supplying actual employment information, move verified details to the top level and remove `previewDetails`. This overlay can never change the role ID, title, type or draft status.

Skill groups have `title`, `items`, optional `description`, optional `relatedWork`, and `draft`. Related work uses the same canonical project references as academic entries, for example:

```json
{
  "title": "AI & machine learning",
  "items": ["Python", "Model evaluation"],
  "description": "Describe a verified capability.",
  "relatedWork": [{"collection": "projects", "id": "example-thesis"}],
  "draft": true
}
```

This is an illustrative draft, not a verified skill claim. References must resolve to visible projects. Remove fictional examples and use your actual project IDs before publishing. Skills use a two-column editorial layout on desktop and a single column on mobile, with neutral tags and optional project links, never skill percentages. Certificates and awards can use their existing `links` field for credential verification or supporting documents when available. Scope academic certificates/awards as `academic` to keep them on Academic.
