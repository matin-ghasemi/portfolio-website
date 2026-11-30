# Personal academic portfolio

A research-first personal website built with Next.js, TypeScript and Tailwind CSS. The site uses static export and one responsive 66rem container across all pages.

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
| `content/background.json` | Education, typed experience, research roles, skill groups, awards, certifications |
| `content/research-interests.json` | Research topics and descriptions |
| `content/publications.json` | Structured publication metadata and paper links |
| `content/research/` | Research and thesis metadata and Markdown articles |
| `content/projects/` | Technical project metadata and Markdown articles |
| `content/settings.json` | Preview setting |
| `public/images/` | Image assets |

### Profile and background

In `profile.json`, `educationId` and `professionalExperienceId` reference the relevant entries in `background.json`. Their titles are used for the credentials in the hero and homepage background summary. Edit the actual degree or role once, in `background.json`. Both IDs must reference visible records; the professional role must have type `Professional` (case-insensitive). Update these references if you change or remove an entry. The `introduction` remains an independently editable personal biography.

Background uses `skills` (group title and an `items` array), `education`, `experience`, `researchExperience`, `awards`, and `certifications`. Experience records have a free-text `type`, such as Professional, Teaching, or Volunteer. Use `startDate` (YYYY-MM-DD) for sorting, or `year` if only a year is known. A year-only record sorts at January 1 of that year. Use `period` for an optional display label (e.g. `2024–Present`); it does not affect sorting. The display falls back to `year` or `startDate`. Undated entries follow dated entries; equal dates preserve source order. Background initially shows the newest three experiences and records marked `selected: true` for awards and certifications. Research roles appear only in Research experience, separate from individual research outputs. They accept `links` for lab or institutional resources and `relatedWork` references (see below). Experience, awards and certifications expand in place in one list with the disclosure button always below the visible entries. Set `selected: true` to feature an award or certificate.

The included `public/cv.pdf` is a clearly marked, generic CV template. `profile.json` sets `"cvUrl": "/cv.pdf"` and `"cvDraft": true`; the sample links appear only in preview mode. Replace the PDF with a verified CV, then set `cvDraft` to false or remove the flag. Remove the sample PDF if you choose another URL. A local CV link downloads the PDF from Home, Background and the footer; the navigation opens it. An external HTTP(S) CV URL is also accepted, though downloading depends on that host. Static export includes every public asset, so disabling preview hides the sample links but does not remove the PDF file. Academic profile links appear on Research only.

### Research experience and related work

A lab role describes your appointment and responsibilities, not a duplicate project article. In `background.json`, a `researchExperience` entry can reference work by collection and filename ID:

```json
{
  "id": "example-research-role",
  "title": "Graduate researcher",
  "organization": "Example lab",
  "period": "2024–2025",
  "startDate": "2024-01-01",
  "description": "Research responsibilities and contributions.",
  "relatedWork": [
    { "collection": "research", "id": "example-thesis" },
    { "collection": "projects", "id": "example-pipeline" }
  ],
  "draft": true
}
```

Related links automatically use the work title and its article route (or the listing anchor when there is no Markdown article). A published role cannot reference unpublished work in a non-preview build. Research work is listed separately below the experience section. Technical projects remain on Projects.

### Projects and research

Create `content/projects/my-project.json`:

```json
{
  "title": "My project",
  "summary": "A short description of the problem and approach.",
  "year": 2025,
  "tags": ["Bioinformatics", "Software"],
  "stack": ["Python", "pandas"],
  "selected": true,
  "draft": true,
  "links": [{ "label": "Repository", "href": "https://example.org" }]
}
```

The filename is the URL slug, using lowercase letters, numbers and hyphens. `title` and `summary` are required; `year`, `selected`, `draft`, `tags`, `stack` and `links` are optional. Each tag becomes a card topic label and, for visible projects, a filter option. Filters compare tags case-insensitively and remove duplicate tags within a record. Use consistent spelling for display. The shared `EntryMeta.tsx` component renders category and publication type tags, draft labels and right-aligned dates above titles in listings and detail pages. Stack tags list tools or methods; resource links use the same understated text-link style as profile links (for example GitHub, Paper, or Demo). All project listings use one full-width entry per row. Research records also need `kind`, either `thesis` or `research`. Featured entries appear on Home when `selected` is true. Use an optional `period` for a date range and `startDate` for chronological ordering; `year` is the fallback. Dated entries sort newest first by start date, with year as the fallback; selected work on Home uses the same ordering across both collections.

Edit `contactText` and `email` in `content/profile.json` to update the invitation in the Hero’s border-left note, above the contact links. Background uses the same note style for the CV download.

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

The built-in Markdown renderer is intentionally limited: paragraphs, headings, basic inline emphasis, links, code, flat lists, quotes, standalone local images with optional captions, and simple pipe tables. It does not implement full CommonMark/GFM, math, footnotes, nested lists, or raw HTML. Text is rendered through React without injecting HTML. If richer academic formatting is needed, replace the parser/renderer with a maintained library rather than expanding the custom dialect indefinitely.

### Publications and interests

Publication records require `id`, `type` (e.g. Journal article or Conference paper), `title`, `venue`, `authors` (ordered array of names), `year`, and `href` (HTTP(S) or a local document in public/); `draft` is optional. The title links directly to the paper, and the year is shown separately. Authors matching `profile.name` (ignoring capitalization and repeated whitespace) are emphasized. Use the same full-name spelling in the author array. The example.org links in the included draft records demonstrate layout only; replace them with actual destinations. Interest records have `id`, `title`, `description`, optional `question`, `link` (label and href), and `draft`.

### Drafts and publishing

The example entries use the same content structure as real entries and have `"draft": true`. Replace their content or add your own records; remove draft flags only when the information is verified. To exclude all draft records and their detail routes, set `"preview": false` in `content/settings.json` and build again. Preview mode adds noindex metadata, draft labels and notices on draft articles; it is not access control. Public assets are still exported, even when no published article references them. Never put confidential information in the repository.

## Validation commands

- `npm run content:sync`: validate all authored files and synchronize article routes.
- `npm run content:check`: validate files and detect stale generated routes without writing files.
- `npm run content:test`: run the dependency-free content tests.
- `npm run lint` and `npm run build`: check the complete application with installed dependencies.

The validator checks required fields, record IDs, years/dates, linked credentials, local assets, article syntax and link schemes. Visible resource and Markdown links to missing or unpublished research/project detail pages fail validation rather than silently produce broken links. Other root-relative links must point to a known top-level route or an existing public asset. External destinations are not checked over the network. The route generator refuses to overwrite hand-written route files.

## Updating an existing checkout

Extract the current ZIP into a fresh directory or apply the matching patch to your existing checkout. Extracting over an old tree may leave deleted modules behind. Preserve your Git history and back up local content edits first. The legacy `/about`, `/contact` and `/experience` routes are intentionally retained for compatibility. `next-env.d.ts` and build outputs are generated locally and are not shipped.

## Current validation status

The dependency-free content checks and regression tests pass for the revised schema and route lifecycle. Full Next.js build, application type checking, ESLint and live browser verification require the pinned dependencies. Run the development and validation commands above before deployment.
