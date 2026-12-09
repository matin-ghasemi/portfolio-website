import type { BackgroundEntry } from "@/lib/types";
import { content, displayPeriod, projectReferenceHref } from "@/lib/content";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import EntryList from "@/components/ui/EntryList";

function UniversityIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m3 8 9-5 9 5H3Zm2 3v7m5-7v7m4-7v7m5-7v7M3 21h18M3 18h18"/></svg>;
}

function CompanyIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2"/></svg>;
}

/** A shared dated record, with optional structured education details. */
export default function HistoryList({ entries, education = false, timeline = false, professional = false }: { entries: BackgroundEntry[]; education?: boolean; timeline?: boolean; professional?: boolean }) {
  const records = entries.map(entry => {
    const period = displayPeriod(entry);
    const projects = (entry.relatedProjectIds ?? []).flatMap(id => content.projects.filter(item => item.id === id));
    const thesis = education && entry.thesisTitle ? projects.find(project => project.kind === "thesis") : undefined;
    const related = projects.filter(project => project.id !== thesis?.id).map(project => ({ label: project.kind === "thesis" ? `Thesis: ${project.title}` : project.title, href: projectReferenceHref(project) }));
    const links = [...(entry.links ?? []), ...related];
    return <li key={entry.id}>
      <article className="academic-record compact-entry">
        <header className={`academic-record__header dated-entry-header${education ? " academic-record__header--education" : ""}`}>
          <div className="academic-record__identity">
            {entry.type && (!timeline || education) && <p className="meta-text">{entry.type}</p>}
            <h3 className="entry-title">{entry.title}</h3>
            {education && (entry.organization || entry.location) && <p className="academic-record__organization academic-organization-line">{entry.organization && <UniversityIcon />}<span>{[entry.organization, entry.location].filter(Boolean).join(" · ")}</span></p>}
          </div>
          {period !== undefined && <div className="academic-record__facts dated-entry-header__date">
            {period !== undefined && <p className="academic-record__date meta-text tabular-nums">{period}</p>}
          </div>}
          {!education && (entry.organization || entry.location) && <p className="academic-record__organization academic-organization-line">{entry.organization && (entry.isEducation ? <UniversityIcon /> : (timeline || professional) && <CompanyIcon />)}<span>{[entry.organization, entry.location].filter(Boolean).join(" · ")}</span></p>}
        </header>
        {education && (entry.thesisTitle || !!entry.coursework?.length || entry.gpa) && <dl className="education-details">
          {entry.gpa && <div><dt>GPA</dt><dd>{entry.gpa}</dd></div>}
          {entry.thesisTitle && <div><dt>Thesis</dt><dd>{thesis ? <a href={projectReferenceHref(thesis)} className="text-link">{entry.thesisTitle}</a> : entry.thesisTitle}</dd></div>}
          {!!entry.coursework?.length && <div><dt>Relevant coursework</dt><dd>{entry.coursework.join(" · ")}</dd></div>}
        </dl>}
        {entry.description && <p className="academic-record__description">{entry.description}</p>}
        {entry.note && <p className="academic-record__note"><strong>Note:</strong> {entry.note}</p>}
        <ResourceLinks links={links} />
      </article>
    </li>;
  });

  // Chronological histories share a timeline; standalone activities remain editorial lists.
  return education || timeline
    ? <ol className={`timeline-list academic-timeline${education ? " education-timeline" : ""}`} role="list">{records}</ol>
    : <EntryList>{records}</EntryList>;
}
