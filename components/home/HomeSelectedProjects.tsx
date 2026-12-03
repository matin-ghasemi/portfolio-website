import Link from "next/link";
import { content, compareNewest, displayPeriod, projectReferenceHref, projectResources } from "@/lib/content";
import type { WorkRecord } from "@/lib/types";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { EntryMeta, Stack, workKind } from "@/components/ui/EntryMeta";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import ProjectCover from "@/components/ui/ProjectCover";
import PreviewNotice from "@/components/ui/PreviewNotice";

function SelectedProject({ entry }: { entry: WorkRecord }) {
  const href = projectReferenceHref(entry);
  const resources = projectResources(entry);
  return (
    <article className={`home-project${entry.cover ? " home-project--visual" : ""}`}>
      {entry.cover && <ProjectCover cover={entry.cover} showCaption={false} />}
      <header className="home-project__heading">
        <EntryMeta tags={entry.tags} kind={workKind(entry)} draft={entry.draft} period={displayPeriod(entry)} />
        <h3 className="entry-title"><Link href={href} className="home-project__title-link no-underline hover:underline focus-visible:underline">{entry.title} <span className="home-project__title-arrow" aria-hidden="true">→</span></Link></h3>
      </header>
      <div className="home-project__body">
        <p className="home-project__summary">{entry.summary}</p>
        {entry.contribution && <p className="home-project__contribution"><strong>My contribution:</strong> {entry.contribution}</p>}
        {!!(entry.stack?.length || resources.length) && (
          <div className="home-project__footer flex min-w-0 flex-wrap items-center justify-between gap-x-3">
            <ResourceLinks links={resources} variant="compact" />
            <Stack tags={entry.stack} showLabel={false} className="home-project__stack ml-auto justify-end" />
          </div>
        )}
      </div>
    </article>
  );
}

export default function HomeSelectedProjects() {
  const selected = content.projects.filter(entry => entry.selected).sort(compareNewest);
  if (!selected.length) return null;

  return (
    <Section labelledBy="selected-work" className="home-editorial-section">
      <div className="home-section-heading">
        <SectionHeading id="selected-work" title="Selected projects" />
        <Link href="/projects" className="home-section-link text-link">All projects <span aria-hidden="true">→</span></Link>
      </div>
      {selected.some(entry => entry.draft) && <PreviewNotice />}
      <ul className={`home-project-grid${selected.length === 1 ? " home-project-grid--single" : ""}`}>
        {selected.map(entry => <li key={entry.id}><SelectedProject entry={entry} /></li>)}
      </ul>
    </Section>
  );
}
