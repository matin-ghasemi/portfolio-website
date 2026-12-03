import Link from "next/link";
import { content, compareNewest, displayPeriod, projectReferenceHref, projectResources, workHref } from "@/lib/content";
import type { WorkRecord } from "@/lib/types";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { EntryMeta, Stack, workKind } from "@/components/ui/EntryMeta";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import ProjectCover from "@/components/ui/ProjectCover";
import PreviewNotice from "@/components/ui/PreviewNotice";

function SelectedProject({ entry }: { entry: WorkRecord }) {
  const href = projectReferenceHref(entry);
  return (
    <article className={`home-project${entry.cover ? " home-project--visual" : ""}`}>
      {entry.cover && <ProjectCover cover={entry.cover} showCaption={false} />}
      <header className="home-project__heading">
        <EntryMeta tags={entry.tags} kind={workKind(entry)} draft={entry.draft} period={displayPeriod(entry)} />
        <h3 className="entry-title"><Link href={href} className="text-link">{entry.title}</Link></h3>
      </header>
      <div className="home-project__body">
        <p className="home-project__summary">{entry.summary}</p>
        {entry.contribution && <p className="home-project__contribution"><strong>My contribution:</strong> {entry.contribution}</p>}
        <Stack tags={entry.stack} showLabel={false} />
        <ResourceLinks links={projectResources(entry)} />
        <Link href={href} className="home-section-link text-link" aria-label={`${workHref(entry) ? "View project" : "View project listing"}: ${entry.title}`}>
          {workHref(entry) ? "View project" : "View project listing"} <span aria-hidden="true">→</span>
        </Link>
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
