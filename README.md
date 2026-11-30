# Personal academic portfolio

A research-first personal website built with Next.js, TypeScript and Tailwind CSS, configured for static export. The entire website shares the same 66rem outer container; paragraphs remain limited to a comfortable reading width.

## Development

```bash
npm ci
npm run dev
npm run content:check
npm run content:test
npm run lint
npx tsc --noEmit
npm run build
```

Serve the generated `out/` directory with a static HTTP server. The content generator runs before development startup and production builds. If the development server is already running, run `npm run content:sync` after editing content (restart dev if new routes are not picked up).

## Edit content, not components

| File or directory | What to edit |
| --- | --- |
| `content/profile.json` | Name, biography, credentials, portrait, CV, email and social profiles |
| `content/pages.json` | Interior page headings and introductory text |
| `content/research-interests.json` | Research topics and descriptions |
| `content/research/` | Research and thesis metadata and optional Markdown articles |
| `content/projects/` | Engineering project metadata and optional Markdown case studies |
| `content/publications.json` | Publication citations and links |
| `content/background.json` | Education, research and professional experience, technical expertise, workshops and other qualifications |
| `content/settings.json` | Preview mode |
| `public/images/` | Portrait and article images |

`data/` contains typed application adapters and generated data, not author-edited content. `scripts/` contains validation, Markdown parsing and static route generation. Don't edit `data/generated.json` or generated `app/research/<slug>/page.tsx` and `app/projects/<slug>/page.tsx` files by hand.

## Add a project

Create `content/projects/my-project.json`:

```json
{
  "title": "My project",
  "summary": "A short description of the problem and approach.",
  "year": 2025,
  "selected": true,
  "draft": true,
  "links": [{ "label": "Repository", "href": "https://github.com/your-account/your-repository" }]
}
```

Replace illustrative text and URLs. The filename is the stable slug; use lowercase letters, numbers and hyphens. `title` and `summary` are required. `year`, `selected`, `draft` and `links` are optional. `selected` features the entry on Home. `draft` keeps the entry out of non-preview builds. Without a Markdown file, the entry appears as a short listing with resource links only.

To add a full case study, create `content/projects/my-project.md` with the same base filename:

````markdown
## Problem

Describe the practical problem and why it matters.

## Approach

Explain the implementation using **bold** or *italic* text, `inline code`, and [links](https://example.org).

- First step
- Second step

![Describe the figure](/images/projects/my-project/architecture.webp "Figure 1. Architecture overview.")

## Evaluation

| Metric | Result |
| --- | --- |
| Metric name | Verified value |

```python
# Your code example
```

## My contribution

Explain your own contribution and limitations.
````

Place the image at `public/images/projects/my-project/architecture.webp`. Use a root-relative image URL beginning with `/images/` (paths must exist under `public/`); no dimensions are required. The optional quoted image title becomes a visible caption. Images are responsive and lazy-loaded. Use compressed images for performance.

Run `npm run content:sync`. The listing now links to `/projects/my-project`, and its article is generated automatically. The title and summary come from JSON, so begin Markdown articles with `##` rather than repeating the title. Four or more level-two headings generate an in-page navigation list. Delete the Markdown file to return to a listing-only record. Delete both files to remove a project. Renaming a file changes its URL.

### Markdown support

This dependency-free renderer intentionally supports a limited Markdown dialect: paragraphs, ATX headings (`##` through `######`, with `#` normalized to `##`), simple bold/italic/inline code/links, flat bullet and numbered lists, blockquotes, fenced code blocks, standalone local images with optional captions, and pipe tables. Raw HTML is treated as text, never executed. Links are validated. Nested lists, reference-style links, nested inline formatting, footnotes, math/LaTeX, inline images, escaped table pipes and full CommonMark/GFM semantics are not supported. A standard Markdown library can replace the parser later if needed; the content file structure stays the same.

## Add research and publications

Research uses the same paired JSON and Markdown files in `content/research/`, with one extra required metadata field: `"kind": "thesis"` or `"kind": "research"`. The Research page groups thesis entries and other research. Start a thesis article with Abstract, Research problem, Methodology, Experiments, Results, Discussion and Resources as appropriate. Include verified figures anywhere in the article. Add citations in `content/publications.json` as objects with `id`, `citation`, optional `year`, `href` and `draft`.

Research, projects and publications are sorted newest-first; undated entries appear last. For equal years, work records use filename order and JSON arrays preserve their order. Background records are sorted by optional `startDate` (YYYY-MM-DD), with a separate human-readable `period`. Education and professional role in the profile supply the short homepage credentials; update the matching entries in background when your credentials change.

## Preview and publishing

The included draft records are fictional examples for layout development, not the site owner's accomplishments. They use the same content format as future verified work. Replace their text, then remove `draft` or set it to `false` only for verified entries. `content/settings.json` contains `"preview": true`, which shows drafts, labels the development preview and requests noindex. Set it to `false` for publishing. Draft records and their generated routes are excluded when preview is off. Preview is not access control; do not include confidential information. Files under `public/` remain public even if a draft is excluded.

Add a real CV at `public/cv.pdf` and set `"cvUrl": "/cv.pdf"` in `content/profile.json`. No dummy CV is provided. Before publishing, disable preview, remove unused placeholder assets, run `npm run content:sync`, `npm run content:check`, `npm run lint`, `npx tsc --noEmit` and `npm run build`; deploy a fresh export. Verify links, actual responsive rendering and accessibility locally. The compatibility routes `/about`, `/contact`, `/experience` remain available but are excluded from search indexing.
npm run content:test
