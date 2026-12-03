import Link from "next/link";
import { workHref, projectReferenceHref, displayPeriod, projectResources } from "@/lib/content";
import type { WorkRecord } from "@/lib/types";
import { EntryMeta, Stack, workKind } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";
import ProjectCover from "./ProjectCover";

export default function WorkCard({ entry, heading: Heading = "h3", variant = "list", linkToListing = true }: {
  entry: WorkRecord; heading?: "h2" | "h3"; variant?: "list" | "visual"; linkToListing?: boolean;
}) {
  const href = variant === "visual" && linkToListing ? projectReferenceHref(entry) : workHref(entry);
  const resources = projectResources(entry);
  return (
    <article id={`projects-${entry.id}`} className={`project-card min-w-0 scroll-mt-6${variant === "list" ? " project-card--list" : entry.cover ? " project-card--visual" : ""}`}>
      {variant === "visual" && entry.cover && <ProjectCover cover={entry.cover} showCaption={false} />}
      <header className="project-card__heading">
        <EntryMeta tags={entry.tags} kind={workKind(entry)} draft={entry.draft} period={displayPeriod(entry)} />
        <Heading className="entry-title">{href ? <Link href={href} className="project-card__title-link no-underline hover:underline focus-visible:underline">{entry.title} <span className="project-card__title-arrow" aria-hidden="true">→</span></Link> : entry.title}</Heading>
      </header>
      <div className="project-card__body">
        <p className="project-card__summary">{entry.summary}</p>
        {entry.contribution && <p className="project-card__contribution"><strong>My contribution:</strong> {entry.contribution}</p>}
        {!!(entry.stack?.length || resources.length) && (
          <div className="project-card__footer flex min-w-0 flex-wrap items-center justify-between gap-x-3">
            <ResourceLinks links={resources} variant="compact" />
            <Stack tags={entry.stack} showLabel={false} className="project-card__stack ml-auto justify-end" />
          </div>
        )}
      </div>
    </article>
  );
}
