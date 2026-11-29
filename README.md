# Personal academic portfolio

Research-first personal website built with Next.js, TypeScript and Tailwind CSS, configured for static export.

## Development

```bash
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

Serve the generated `out/` directory with a static HTTP server to verify the production export. See `REDESIGN_PLAN.md` for the sitemap and validation checklist.

## Content and routes

- Home: `/`; Research: `/research`; Projects: `/projects`; Background: `/background`.
- About, Contact and Experience are legacy compatibility pages.
- Add a real CV PDF to `public/` (for example `public/cv.pdf`) and set `profile.cvUrl` in `data/profile.ts` to `/cv.pdf`. This enables the document link in the navigation, homepage and footer.
- Add scientific records to `data/research.ts`, technical projects to `data/projects.ts`, verified citations to `data/publications.ts`. Set `selected: true` on entries to feature them on Home.
- Do not add fabricated records or publish empty detail pages.

## Individual detail pages

For a real research record, choose a unique URL-safe slug, add the record with that ID in `researchWork`, create `app/research/<slug>/page.tsx` and use the following wrapper (replace `REAL_ID` with the record ID):

```tsx
import { notFound } from "next/navigation";
import { researchWork } from "@/data/research";
import { ResearchDetail } from "@/components/ui/WorkDetail";

const entry = researchWork.find((item) => item.id === "REAL_ID");

export const metadata = { title: entry?.title ?? "Research" };

export default function Page() {
  if (!entry) notFound();
  return <ResearchDetail entry={entry} />;
}
```

Once this page exists, set the record's `detailHref` to `/research/<slug>`. For a technical project, use `app/projects/<slug>/page.tsx`, import `projects` from `@/data/projects`, and render `ProjectDetail` instead. Its `detailHref` must match `/projects/<slug>`. The templates hide absent fields. Keep full descriptions in the data record and link to them from summary listings. Run the static build and verify the exported URL before publishing.
