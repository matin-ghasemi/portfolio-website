import type { Publication } from "@/lib/types";
import EntryList from "./EntryList";

const normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

export default function PublicationList({ publications, ownName }: { publications: Publication[]; ownName: string }) {
  return <EntryList>
    {publications.map(({ id, title, venue, authors, year, href }) => {
      return <li key={id}>
        <article id={`publication-${id}`} className="academic-publication compact-entry scroll-mt-6">
          <header className="academic-publication__header dated-entry-header"><h3 className="entry-title"><a href={href} className="academic-publication__title no-underline hover:underline focus-visible:underline">{title} <span className="project-card__title-arrow" aria-hidden="true">↗</span></a></h3><span className="meta-text tabular-nums academic-publication__year dated-entry-header__date">{year}</span></header>
          <div className="academic-publication__citation">
            <p>{authors.map((author, index) => <span key={index}>{index > 0 && ", "}{normalizeName(author) === normalizeName(ownName) ? <strong className="font-semibold">{author}</strong> : author}</span>)} <span className="academic-citation__venue"> · <em>{venue}</em></span></p>
          </div>
        </article>
      </li>;
    })}
  </EntryList>;
}
