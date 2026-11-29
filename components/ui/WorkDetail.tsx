import Image from "next/image";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "./SectionHeading";
import type { Project } from "@/data/projects";
import type { ResearchWork } from "@/data/research";

type DetailProps = {
  title: string;
  summary: string;
  year?: number;
  backHref: "/research" | "/projects";
  backLabel: string;
  sections: { id: string; title: string; body?: string }[];
  links?: Project["links"];
  figure?: Project["figure"];
};

function WorkDetail({ title, summary, year, backHref, backLabel, sections, links, figure }: DetailProps) {
  return (
    <PageLayout>
      <div className="min-w-0">
        <Link href={backHref} className="text-link inline-flex min-h-11 items-center">{backLabel}</Link>
        <h1 className="page-title mt-3">{title}</h1>
        {year && <p className="meta-text mt-3">{year}</p>}
        <p className="lead-text mt-5">{summary}</p>
      </div>
      {sections.filter(({ body }) => body?.trim()).map(({ id, title, body }) => (
        <Section key={id} labelledBy={id}>
          <SectionHeading id={id} title={title} />
          <p className="mt-4 whitespace-pre-line">{body}</p>
        </Section>
      ))}
      {figure && (
        <figure className="min-w-0">
          <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} className="h-auto max-w-full" />
          <figcaption className="meta-text mt-2">{figure.caption}</figcaption>
        </figure>
      )}
      {links?.length ? (
        <Section labelledBy="resources-title">
          <SectionHeading id="resources-title" title="Resources" />
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {links.map(({ href, label }) => <li key={href} className="min-w-0"><a className="text-link" href={href}>{label}</a></li>)}
          </ul>
        </Section>
      ) : null}
    </PageLayout>
  );
}

export function ResearchDetail({ entry }: { entry: ResearchWork }) {
  return <WorkDetail title={entry.title} summary={entry.summary} year={entry.year} backHref="/research" backLabel="All research" links={entry.links} figure={entry.figure} sections={[
    { id: "abstract", title: "Abstract", body: entry.abstract },
    { id: "problem", title: "Research problem", body: entry.problem },
    { id: "methods", title: "Methodology", body: entry.methods },
    { id: "experiments", title: "Data and experiments", body: entry.experiments },
    { id: "contribution", title: "My contribution", body: entry.contribution },
    { id: "findings", title: "Results", body: entry.findings },
    { id: "discussion", title: "Discussion", body: entry.discussion },
  ]} />;
}

export function ProjectDetail({ entry }: { entry: Project }) {
  return <WorkDetail title={entry.title} summary={entry.problem} year={entry.year} backHref="/projects" backLabel="All projects" links={entry.links} figure={entry.figure} sections={[
    { id: "approach", title: "Technical approach", body: entry.methods },
    { id: "contribution", title: "My contribution", body: entry.contribution },
    { id: "outcomes", title: "Outcomes", body: entry.result },
  ]} />;
}
