# Matin Ghasemi — Portfolio

A personal research portfolio covering my background, research interests, publications, and projects at the intersection of AI and biology. It has a homepage and a Projects index, with optional detail pages for individual projects. The site uses Next.js, stores content in JSON and Markdown, and exports as static files. The included sample projects are templates for future project pages.

## Develop and verify

Use a current Node.js 22 LTS patch or later with npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. Restart the development server after editing content files. Next reads them from disk on the server. A build reads them afresh.

```sh
npm run content:check
npm test
npm run lint
npm run typecheck
npm run build
npm run test:export
```

The export tests inspect the last build in `out/`. Rebuild after editing. For a local check on a plain directory-index host, run `python -m http.server 8000 --bind 127.0.0.1 --directory out` if Python is available. Visit `http://localhost:8000/`.

## Edit content

| Location | Contents |
| --- | --- |
| `content/profile.json` | Name, biography, research interests, email, optional portrait, social profiles and CV |
| `content/pages.json` | Projects page title and introduction |
| `content/background.json` | Education, teaching, professional experience and other activities |
| `content/publications.json` | Citations and paper links |
| `content/projects/` | One JSON file per project and an optional Markdown file with the same stem |
| `public/images/` | Public figures and project images. Reference them with root-relative URLs |
| `app/`, `components/`, `lib/`, `tests/` | Routes and CSS, UI, content and theme logic, regression checks |

### Projects and articles

Create `content/projects/my-project.json`. Use lowercase letters, digits and hyphens in the filename. Its stem is the project ID.

```json
{
  "title": "Project title",
  "summary": "What the project investigates or delivers.",
  "tags": ["Research"],
  "stack": ["Python"],
  "selected": true
}
```

Only title and summary are required. `selected` includes the card on the homepage. Projects lists every record. Topic tags drive filters. Optional fields include `year`, `startDate`, `contribution`, `links` (label and href), and `cover` (src, alt and optional caption).

Add `content/projects/my-project.md` for a detail page at `/projects/my-project/`. Without Markdown the project has a listing anchor at `/projects/#projects-my-project`. Adding, removing or renaming an article takes effect on the next build. Update references when changing IDs. The Projects index also exports with an empty collection.

Start article sections with `##`. Supported Markdown includes paragraphs, subheadings, emphasis, links, lists, quotes, fenced code, pipe tables and standalone local images with alt text and optional quoted captions. Raw HTML displays as text. The detail page adds a contents list for four or more second-level headings.

### Publications and background

Add a publication with a unique `id`, `title`, `venue`, `authors` array, numeric `year`, and `href` for the article or PDF.

Background entries use an ID and title. Use `startDate` (YYYY-MM-DD) for sorting, `year` as fallback and `period` for a display label. Education and experience entries support organization, location, period and description. Use Markdown links inside descriptions when needed.

Use Markdown links such as `[Workshop materials](https://example.com)` inside background descriptions and other activity titles. The optional `cvUrl` profile field controls the CV link.

### Design conventions

`app/globals.css` defines the palettes, type scale, focus styles, spacing and responsive layouts. System follows the OS appearance. Light and Dark persist locally. Fonts use local/system fallbacks. The portrait ring, three-column desktop project grid, stacked mobile cards and timeline dates are shared design conventions. Figures retain their proportions. Use descriptive alt text and appropriately compressed assets because static hosting serves the original files.

## Static deployment

Build from a clean install and upload the **contents of `out/`** at the root of a static host. Keep `_next/`, directory indexes, the CV, images, favicon, robots and sitemap. Enable directory indexes and use `404.html` for missing pages. Navigation loads ordinary HTML documents. No Node server is required on the host.

Set the build environment variable `SITE_URL` to your real HTTP(S) origin when ready for indexing. Rebuild and run `npm run test:export`. The build generates absolute canonicals, social metadata and sitemap entries for the actual pages. With the variable unset, pages request no indexing, robots disallows crawling, and no URLs are advertised in the sitemap. All files in `public/` remain accessible to anyone with their URL.

## Before publishing

- [ ] Verify the profile, biography, portrait, contact email, GitHub, LinkedIn and Scholar URLs. Confirm the favicon is the intended public identity.
- [ ] Review every background record, including education, experience, teaching and other activities.
- [ ] Review the sample project descriptions, links and figures before release; replace fictional examples with verified project material when ready.
- [ ] Confirm that only approved public images and downloadable files are hosted.
- [ ] Verify selection flags after replacing project IDs. Confirm the department, employer or publisher permits each asset to be hosted.
- [ ] Set the real `SITE_URL`, complete the validation commands above and check the deployed host’s project deep links, CV PDF viewing, 404 behavior and canonical URLs.
