import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import { EntryMeta, Stack, workKind } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";
import PageHeading from "./PageHeading";
import PreviewNotice from "./PreviewNotice";
import ArticleBody from "./ArticleBody";
import type { WorkCollection, WorkRecord, ResearchRecord } from "@/lib/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content, displayPeriod } from "@/lib/content";

function WorkDetail({ entry, backHref, backLabel }: { entry: WorkRecord | ResearchRecord; backHref: "/research" | "/projects"; backLabel: string }) {
  const blocks = entry.article ?? [];
  const headings = blocks.filter(block => block.kind === "heading" && block.level === 2);
  return (
    <PageLayout spacing="sections">
      <div className="min-w-0 space-y-4">
        <Link href={backHref} className="text-link inline-flex min-h-11 items-center">← {backLabel}</Link>
        <EntryMeta tags={entry.tags} kind={workKind(entry, backHref === "/research" ? "research" : "projects")} draft={entry.draft} period={displayPeriod(entry)} />
        <PageHeading title={entry.title} description={entry.summary} />
        <Stack tags={entry.stack} />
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
      <ResourceLinks links={entry.links} />
    </PageLayout>
  );
}
/** A single implementation for every generated detail route. */
export function createWorkPage(collection: WorkCollection, id: string) {
  const entry = content[collection].find(item => item.id === id && item.article?.length);
  const label = collection === "research" ? "research" : "projects";
  const metadata: Metadata = entry
    ? { title: entry.title, description: entry.summary }
    : { title: label === "research" ? "Research" : "Projects" };

  function Page() {
    if (!entry) notFound();
    return <WorkDetail entry={entry} backHref={`/${collection}`} backLabel={`All ${label}`} />;
  }

  return { metadata, Page };
}
