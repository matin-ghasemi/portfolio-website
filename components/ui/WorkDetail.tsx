import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import { EntryMeta, Stack, workKind } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";
import PageHeading from "./PageHeading";
import PreviewNotice from "./PreviewNotice";
import ArticleBody from "./ArticleBody";
import type { WorkRecord } from "@/lib/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content, displayPeriod, projectResources } from "@/lib/content";

function WorkDetail({ entry }: { entry: WorkRecord }) {
  const blocks = entry.article ?? [];
  const headings = blocks.filter(block => block.kind === "heading" && block.level === 2);
  return (
    <PageLayout spacing="sections">
      <div className="page-introduction">
        <Link href="/projects" className="text-link inline-flex min-h-11 items-center">← All projects</Link>
        <EntryMeta tags={entry.tags} kind={workKind(entry)} draft={entry.draft} period={displayPeriod(entry)} />
        <PageHeading title={entry.title} description={entry.summary} />
        <Stack tags={entry.stack} showLabel={false} />
        {entry.draft && <PreviewNotice />}
      </div>
      {headings.length >= 4 && (
        <nav aria-label="On this page" className="border-y border-border py-4">
          <p className="meta-text mb-2 font-medium">On this page</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {headings.map(heading => heading.kind === "heading" && <li key={heading.id}><a className="text-link text-sm" href={`#${heading.id}`}>{heading.text}</a></li>)}
          </ul>
        </nav>
      )}
      <ArticleBody blocks={blocks} />
      <ResourceLinks links={projectResources(entry)} variant="compact" />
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
