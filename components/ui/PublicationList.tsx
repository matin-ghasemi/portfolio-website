import type { Publication } from "@/lib/types";
import EntryList from "./EntryList";

const normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

function displayAuthors(authors: string[], ownName: string) {
  if (authors.length <= 4) return { authors, truncated: false };
  const ownIndex = authors.findIndex(author => normalizeName(author) === normalizeName(ownName));
  const count = Math.max(4, ownIndex + 1);
  return { authors: authors.slice(0, count), truncated: true };
}

export default function PublicationList({ publications, ownName }: { publications: Publication[]; ownName: string }) {
  return <div className="publication-year-groups">
    <EntryList>
      {publications.map(({ id, title, venue, authors, year, href }) => {
          const displayed = displayAuthors(authors, ownName);
          return <li key={id}>
            <article id={`publication-${id}`} className="academic-publication compact-entry scroll-mt-6">
              <header className="academic-publication__header">
                <span className="academic-publication__date meta-text tabular-nums">{year}</span>
                <h3 className="academic-publication__title"><a href={href}>{title}</a><span className="academic-publication__venue"><em>, {venue}</em></span></h3>
                <p className="academic-publication__citation">{displayed.authors.map((author, index) => <span key={index}>{index > 0 && ", "}{normalizeName(author) === normalizeName(ownName) ? <strong className="font-semibold">{author}</strong> : author}</span>)}{displayed.truncated && <span> et al.</span>}</p>
              </header>
            </article>
          </li>;
      })}
    </EntryList>
  </div>;
}
