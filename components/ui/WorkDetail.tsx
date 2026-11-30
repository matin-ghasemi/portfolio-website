import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "./SectionHeading";
import PageHeading from "./PageHeading";
import PreviewNotice from "./PreviewNotice";
import ArticleBody from "./ArticleBody";
import type { Project } from "@/data/projects";
import type { ResearchWork } from "@/data/research";
import type { WorkRecord } from "@/data/models";

function WorkDetail({ entry, backHref, backLabel }: { entry: WorkRecord; backHref: "/research" | "/projects"; backLabel: string }) {
  const blocks = entry.article ?? [];
  const headings = blocks.filter(block => block.kind === "heading" && block.level === 2);
  return (
    <PageLayout spacing="sections">
      <div className="min-w-0 space-y-4">
        <Link href={backHref} className="text-link inline-flex min-h-11 items-center">← {backLabel}</Link>
        <PageHeading title={entry.title} description={entry.summary} />
        {(entry.year || entry.draft) && <p className="meta-text">{[entry.year, entry.draft ? "Draft" : null].filter(Boolean).join(" · ")}</p>}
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
      {entry.links?.length ? (
        <Section labelledBy="resources-title">
          <SectionHeading id="resources-title" title="Resources" />
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {entry.links.map(({ href, label }) => <li key={href} className="min-w-0"><a className="text-link" href={href}>{label}</a></li>)}
          </ul>
        </Section>
      ) : null}
    </PageLayout>
  );
}
export function ResearchDetail({ entry }: { entry: ResearchWork }) {
  return <WorkDetail entry={entry} backHref="/research" backLabel="All research" />;
}
export function ProjectDetail({ entry }: { entry: Project }) {
  return <WorkDetail entry={entry} backHref="/projects" backLabel="All projects" />;
}
