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
npm run lint
npm run build
```

Next.js generates `next-env.d.ts` and its route types during development or build. After starting the dev server or building, you can also run `npx tsc --noEmit`.

Serve `out/` with a static HTTP server. Do not use `next start` for a static export.

## Project structure

```text
app/             Next.js pages, metadata and global CSS
components/      Shared layout, homepage and content components
content/         All editable JSON and Markdown
lib/             Content loading, validation, parsing and TypeScript types
public/          Public images and documents
scripts/         One static route synchronization command
tests/           Automated content tests
```

`content/` is the only source of authored content. The server reads it directly using `lib/read-content.cjs`, which is also used by the route synchronization command. There is no generated JSON copy and no per-collection adapter layer. `lib/content.ts` is the server-only application entry point; client components receive the information they need as props.

The route synchronizer writes small generated `page.tsx` entry points for articles, with no duplicated article text or presentation logic. They call the same detail-page template. Explicit static routes are retained to support static export even when a collection contains no published articles. Do not edit these generated files by hand.

Content changes are loaded when the server starts. Stop and restart `npm run dev` after editing JSON or Markdown; this also synchronizes new/deleted detail pages. `npm run build` synchronizes automatically. `npm run content:sync` is available for a manual synchronization.

## Edit website content

| File | Purpose |
| --- | --- |
| `content/profile.json` | Name, biography, portrait, email, CV and social links |
| `content/pages.json` | Page titles and introductory text |
| `content/background.json` | Education, roles, expertise, qualifications |
| `content/research-interests.json` | Research topics and descriptions |
| `content/publications.json` | Publication citations and links |
| `content/research/` | Research and thesis metadata and Markdown articles |
| `content/projects/` | Technical project metadata and Markdown articles |
| `content/settings.json` | Preview setting |
| `public/images/` | Image assets |

### Profile and background

In `profile.json`, `educationId` and `professionalExperienceId` reference the relevant entries in `background.json`. Their titles are used for the credentials in the hero and homepage background summary. Edit the actual degree or role once, in `background.json`. Both IDs must reference visible records; update them if you change or remove an entry. The `introduction` remains an independently editable personal biography.

Education, research experience, professional experience and qualifications use an `id`, `title`, and optional `organization`, `period`, `startDate` (YYYY-MM-DD), `description`, and `draft`. Dates control ordering; `period` is the displayed text. Expertise entries have `title`, `description` and optional `draft`.

To enable the CV link, put your verified document at `public/cv.pdf` and add `"cvUrl": "/cv.pdf"` to `profile.json`. The link will appear in the navigation and profile links. An external HTTP(S) CV URL is also accepted.

### Projects and research

Create `content/projects/my-project.json`:

```json
{
  "title": "My project",
  "summary": "A short description of the problem and approach.",
  "year": 2025,
  "selected": true,
  "draft": true,
  "links": [{ "label": "Repository", "href": "https://example.org" }]
}
```

The filename is the URL slug, using lowercase letters, numbers and hyphens. `title` and `summary` are required; `year`, `selected`, `draft` and `links` are optional. Research records also need `kind`, either `thesis` or `research`. Featured entries appear on Home when `selected` is true. Dated entries sort newest first.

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

Publication records have `id`, `citation`, optional `year`, `href`, and `draft`. Interest records have `id`, `title`, `description`, optional `question`, `link` (label and href), and `draft`.

### Drafts and publishing

The example entries use the same content structure as real entries and have `"draft": true`. Replace their content or add your own records; remove draft flags only when the information is verified. To exclude all draft records and their detail routes, set `"preview": false` in `content/settings.json` and build again. Preview mode adds noindex metadata and visible notices; it is not access control. Public assets are still exported, even when no published article references them. Never put confidential information in the repository.

## Validation commands

- `npm run content:sync`: validate all authored files and synchronize article routes.
- `npm run content:check`: validate files and detect stale generated routes without writing files.
- `npm run content:test`: run the dependency-free content tests.
- `npm run lint` and `npm run build`: check the complete application with installed dependencies.

The validator checks required fields, record IDs, years/dates, linked credentials, local assets, article syntax and link schemes. The route generator refuses to overwrite hand-written route files.

## Migration from revised Phase 7

Use the cleaned project as a fresh tree or apply the cleanup patch; extracting on top of the previous directory will leave deleted files behind. Keep your `.git` history and back up any local edits before replacing files. There is no `data/` directory anymore. The optimized portrait remains in `public/images/profile.webp`; its original PNG is available in the earlier archive but is no longer shipped as an unused public asset. The old `/about`, `/contact` and `/experience` routes are intentionally retained as small compatibility pages, not as navigation destinations.
