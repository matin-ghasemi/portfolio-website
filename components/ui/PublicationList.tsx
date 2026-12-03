import type { Publication } from "@/lib/types";
import { content, projectReferenceHref } from "@/lib/content";
import EntryList from "./EntryList";
import { ResourceLinks } from "./ResourceLinks";

const normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

export default function PublicationList({ publications, ownName }: { publications: Publication[]; ownName: string }) {
  return <EntryList>
    {publications.map(({ id, type, title, venue, authors, year, href, draft, relatedProjectId, summary, contribution, links }) => {
      const related = content.projects.find(project => project.id === relatedProjectId);
      const resources = [...(links ?? []).filter(link => link.href !== href), ...(related ? [{ label: "Related project", href: projectReferenceHref(related) }] : [])];
      return <li key={id}>
        <article id={`publication-${id}`} className="academic-publication compact-entry scroll-mt-6">
          <header className="academic-publication__header dated-entry-header"><h3 className="entry-title"><a href={href} className="academic-publication__title no-underline hover:underline focus-visible:underline">{title} <span className="project-card__title-arrow" aria-hidden="true">↗</span></a></h3><span className="meta-text tabular-nums academic-publication__year dated-entry-header__date">{year}{draft && " · Draft"}</span></header>
          <div className="academic-publication__citation">
            <p>{authors.map((author, index) => <span key={index}>{index > 0 && ", "}{normalizeName(author) === normalizeName(ownName) ? <strong className="font-semibold">{author}</strong> : author}</span>)} <span className="academic-citation__venue"> · <em>{venue}</em> <span className="academic-citation__type">({type})</span></span></p>
          </div>
          {summary && <p className="academic-record__description">{summary}</p>}
          {contribution && <p className="project-card__contribution"><strong>My contribution:</strong> {contribution}</p>}
          <ResourceLinks links={resources} label="Publication resources" variant="compact" />
        </article>
      </li>;
    })}
  </EntryList>;
}
