import Link from "next/link";
import { workHref, projectReferenceHref, displayPeriod, projectResources } from "@/lib/content";
import type { WorkRecord } from "@/lib/types";
import { EntryMeta, Stack, workKind } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";
import ProjectCover from "./ProjectCover";

export default function WorkCard({ entry, horizontal }: { entry: WorkRecord; horizontal: boolean }) {
  const Heading = horizontal ? "h2" : "h3";
  const href = horizontal ? workHref(entry) : projectReferenceHref(entry);
  const resources = projectResources(entry);
  const information = (
    <>
      <header className="project-card__heading">
        <EntryMeta tags={entry.tags} kind={workKind(entry)} period={displayPeriod(entry)} />
        <Heading className="entry-title">{href ? <Link href={href} className="project-card__title-link no-underline hover:underline focus-visible:underline">{entry.title}</Link> : entry.title}</Heading>
      </header>
      <div className="project-card__body">
        <p className="project-card__summary">{entry.summary}</p>
        {entry.contribution && <p className="project-card__contribution"><strong>My contribution:</strong> {entry.contribution}</p>}
        {!!(entry.stack?.length || resources.length) && (
          <div className="project-card__footer flex min-w-0 flex-row flex-wrap items-center justify-between gap-x-3">
            <Stack tags={entry.stack} className="project-card__stack mr-auto justify-start" />
            <ResourceLinks links={resources} className="project-card__resources ml-auto justify-end" />
          </div>
        )}
      </div>
    </>
  );
  const visual = !!entry.cover;
  return (
    <article id={`projects-${entry.id}`} className={`project-card min-w-0 scroll-mt-6${visual ? " project-card--visual" : ""}${horizontal && visual ? " project-card--horizontal" : ""}`}>
      {entry.cover && <ProjectCover cover={entry.cover} />}
      <div className="project-card__information">{information}</div>
    </article>
  );
}
