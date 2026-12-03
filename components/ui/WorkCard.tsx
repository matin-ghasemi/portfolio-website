import Link from "next/link";
import { workHref, projectReferenceHref, displayPeriod, projectResources } from "@/lib/content";
import type { WorkRecord } from "@/lib/types";
import { EntryMeta, Stack, workKind } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";
import ProjectCover from "./ProjectCover";

export default function WorkCard({ entry, heading: Heading = "h3", variant = "list", linkToListing = true }: {
  entry: WorkRecord; heading?: "h2" | "h3"; variant?: "list" | "visual" | "horizontal"; linkToListing?: boolean;
}) {
  const href = variant !== "list" && linkToListing ? projectReferenceHref(entry) : workHref(entry);
  const resources = projectResources(entry);
  const information = (
    <>
      <header className="project-card__heading">
        <EntryMeta tags={entry.tags} kind={workKind(entry)} draft={entry.draft} period={displayPeriod(entry)} />
        <Heading className="entry-title">{href ? <Link href={href} className="project-card__title-link no-underline hover:underline focus-visible:underline">{entry.title} <span className="project-card__title-arrow" aria-hidden="true">→</span></Link> : entry.title}</Heading>
      </header>
      <div className="project-card__body">
        <p className="project-card__summary">{entry.summary}</p>
        {entry.contribution && <p className="project-card__contribution"><strong>My contribution:</strong> {entry.contribution}</p>}
        {!!(entry.stack?.length || resources.length) && (
          <div className="project-card__footer flex min-w-0 flex-row-reverse flex-wrap items-center justify-between gap-x-3">
            <Stack tags={entry.stack} showLabel={false} className="project-card__stack ml-auto justify-end" />
            <ResourceLinks links={resources} variant="compact" />
          </div>
        )}
      </div>
    </>
  );
  const visual = variant !== "list" && !!entry.cover;
  return (
    <article id={`projects-${entry.id}`} className={`project-card min-w-0 scroll-mt-6${variant === "list" ? " project-card--list" : visual ? " project-card--visual" : ""}${variant === "horizontal" && visual ? " project-card--horizontal" : ""}`}>
      {variant !== "list" && entry.cover && <ProjectCover cover={entry.cover} showCaption={false} />}
      {variant === "horizontal" ? <div className="project-card__information">{information}</div> : information}
    </article>
  );
}
