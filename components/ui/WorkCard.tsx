import { projectReferenceHref, projectResources } from "@/lib/content";
import type { WorkRecord } from "@/lib/types";
import { Stack } from "./Stack";
import { ResourceLinks } from "./ResourceLinks";
import ProjectCover from "./ProjectCover";

export default function WorkCard({ entry }: { entry: WorkRecord }) {
  const href = projectReferenceHref(entry);
  const resources = projectResources(entry);
  return (
    <article id={`projects-${entry.id}`} className="project-card project-card--home min-w-0 scroll-mt-6">
      {entry.cover && <ProjectCover cover={entry.cover} />}
      <div className="project-card__information">
        <header className="project-card__heading">
          <h3 className="entry-title"><a href={href} className="project-card__title-link no-underline hover:underline focus-visible:underline">{entry.title}</a></h3>
        </header>
        <div className="project-card__body">
          <p className="project-card__summary">{entry.summary}</p>
          {entry.contribution && <p className="project-card__contribution"><strong>My contribution:</strong> {entry.contribution}</p>}
        </div>
      </div>
      {!!(entry.stack?.length || resources.length) && <div className="project-card__footer">
        <Stack tags={entry.stack} className="project-card__stack" />
        <ResourceLinks links={resources} />
      </div>}
    </article>
  );
}
