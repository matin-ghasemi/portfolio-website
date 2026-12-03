import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import { EntryMeta, Stack, workKind } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";
import PreviewNotice from "./PreviewNotice";
import ArticleBody from "./ArticleBody";
import type { WorkRecord } from "@/lib/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content, displayPeriod, projectResources } from "@/lib/content";

function WorkDetail({ entry }: { entry: WorkRecord }) {
  const blocks = entry.article ?? [];
  const headings = blocks.flatMap(block => block.kind === "heading" && block.level === 2 ? [block] : []);
  const resources = projectResources(entry);
  const cover = entry.cover;
  // Keep a figure in its original scientific context instead of showing it twice.
  const showCover = cover && !blocks.some(block => block.kind === "image" && block.src === cover.src);
  const hasContents = headings.length >= 4;
  return (
    <PageLayout spacing="subsections">
      <article className="work-detail min-w-0">
        <header className="work-detail__header grid min-w-0 gap-3">
          <Link href="/projects" className="work-detail__back inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium hover:underline focus-visible:underline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 5-7 7 7 7M5 12h14"/></svg>
            All projects
          </Link>
          <EntryMeta tags={entry.tags} kind={workKind(entry)} draft={entry.draft} period={displayPeriod(entry)} />
          <h1 className="page-title work-detail__title">{entry.title}</h1>
          <p className="lead-text">{entry.summary}</p>
          {entry.contribution && <p className="work-detail__contribution"><strong>My contribution:</strong> {entry.contribution}</p>}
          {!!(entry.stack?.length || resources.length) && <div className="project-card__footer flex min-w-0 flex-wrap items-center justify-between gap-x-3">
            <Stack tags={entry.stack} showLabel={false} className="project-card__stack mr-auto justify-start" />
            <ResourceLinks links={resources} label="Project resources" variant="compact" className="ml-auto justify-end" />
          </div>}
          {entry.draft && <PreviewNotice />}
        </header>
        <div className={`work-detail__layout grid min-w-0${hasContents ? " work-detail__layout--contents" : ""}`}>
          {hasContents && <nav aria-label="On this page" className="work-detail__contents min-w-0">
            <p className="meta-text font-medium">On this page</p>
            <ul className="work-detail__contents-list m-0 list-none p-0">
              {headings.map(heading => <li key={heading.id}><a className="text-link" href={`#${heading.id}`}>{heading.text}</a></li>)}
            </ul>
          </nav>}
          <div className="work-detail__reading min-w-0">
            {showCover && <figure className="article-figure">
              {/* Static local image; preserve its natural proportions in the article. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover.src} alt={cover.alt} decoding="async" />
              {cover.caption && <figcaption className="meta-text">{cover.caption}</figcaption>}
            </figure>}
            <ArticleBody blocks={blocks} />
          </div>
        </div>
      </article>
    </PageLayout>
  );
}
/** A single implementation for every generated detail route. */
export function createWorkPage(id: string) {
  const entry = content.projects.find(item => item.id === id && item.article?.length);
  const metadata: Metadata = entry
    ? { title: entry.title, description: entry.summary }
    : { title: "Projects" };

  function Page() {
    if (!entry) notFound();
    return <WorkDetail entry={entry} />;
  }

  return { metadata, Page };
}
