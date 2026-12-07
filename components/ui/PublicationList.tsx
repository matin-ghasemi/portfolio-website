import type { Publication } from "@/lib/types";
import EntryList from "./EntryList";
import { Stack } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";

const normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

function displayAuthors(authors: string[], ownName: string) {
  if (authors.length <= 4) return { authors, truncated: false };
  const ownIndex = authors.findIndex(author => normalizeName(author) === normalizeName(ownName));
  const count = Math.max(4, ownIndex + 1);
  return { authors: authors.slice(0, count), truncated: true };
}

export default function PublicationList({ publications, ownName }: { publications: Publication[]; ownName: string }) {
  const groups = publications.reduce<Map<number, Publication[]>>((result, publication) => {
    const group = result.get(publication.year) ?? [];
    group.push(publication);
    result.set(publication.year, group);
    return result;
  }, new Map());

  return <div className="publication-year-groups">
    {[...groups.entries()].map(([year, entries]) => <section key={year} className="publication-year-group" aria-labelledby={`publications-${year}`}>
      <h3 id={`publications-${year}`} className="publication-year-heading meta-text tabular-nums">{year}</h3>
      <EntryList>
        {entries.map(({ id, type, status, title, venue, authors, year, href, links }) => {
          const displayed = displayAuthors(authors, ownName);
          return <li key={id}>
            <article id={`publication-${id}`} className="academic-publication compact-entry scroll-mt-6">
              <header className="academic-publication__header">
                <h3 className="entry-title"><a href={href} className="academic-publication__title no-underline hover:underline focus-visible:underline">{title}</a></h3>
                <Stack tags={[type, status].filter((tag): tag is string => Boolean(tag))} className="academic-publication__tags" />
              </header>
              <p className="academic-publication__citation">{displayed.authors.map((author, index) => <span key={index}>{index > 0 && ", "}{normalizeName(author) === normalizeName(ownName) ? <strong className="font-semibold">{author}</strong> : author}</span>)}{displayed.truncated && <span> et al.</span>}</p>
              <p className="academic-publication__venue"><em>{venue}, {year}</em></p>
              <ResourceLinks links={links} label="Publication links" />
            </article>
          </li>;
        })}
      </EntryList>
    </section>)}
  </div>;
}
