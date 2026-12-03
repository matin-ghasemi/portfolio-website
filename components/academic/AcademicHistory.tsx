import type { BackgroundEntry } from "@/lib/types";
import { content, displayPeriod, projectReferenceHref } from "@/lib/content";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import EntryList from "@/components/ui/EntryList";

/** A compact dated record, with the institution and role kept together. */
export default function AcademicHistory({ entries }: { entries: BackgroundEntry[] }) {
  return <EntryList>{entries.map(entry => {
    const period = displayPeriod(entry);
    const related = (entry.relatedWork ?? []).flatMap(ref => {
      const project = content.projects.find(item => item.id === ref.id);
      return project ? [{ label: project.kind === "thesis" ? `Thesis: ${project.title}` : project.title, href: projectReferenceHref(project) }] : [];
    });
    const links = [...(entry.links ?? []), ...related];
    return <li key={entry.id}>
      <article className="academic-record compact-entry">
        <header className="academic-record__header">
          <div className="academic-record__identity">
            {(entry.type || entry.draft) && <p className="meta-text">{[entry.type, entry.draft && "Draft"].filter(Boolean).join(" · ")}</p>}
            <h3 className="entry-title">{entry.title}</h3>
            {entry.organization && <p className="academic-record__organization">{entry.organization}</p>}
          </div>
          {period !== undefined && <p className="academic-record__date meta-text tabular-nums">{period}</p>}
        </header>
        {entry.description && <p className="academic-record__description">{entry.description}</p>}
        <ResourceLinks links={links} variant="compact" />
      </article>
    </li>;
  })}</EntryList>;
}
