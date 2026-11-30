import type { Publication } from "@/lib/types";
import EntryList from "./EntryList";

const normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

export default function PublicationList({ publications, ownName }: { publications: Publication[]; ownName: string }) {
  return <EntryList>
    {publications.map(({ id, type, title, venue, authors, year, href, draft }) => (
      <li key={id}>
        <article className="min-w-0 space-y-2 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-sm bg-tag-background px-1.5 py-0.5 text-tag-foreground">{type}</span>
              {draft && <span className="text-muted">Draft</span>}
            </div>
            <span className="meta-text ml-auto tabular-nums">{year}</span>
          </div>
          <h3 className="entry-title"><a href={href} className="text-link">{title}</a></h3>
          <p className="text-sm">{authors.map((author, index) => <span key={index}>{index > 0 && ", "}{normalizeName(author) === normalizeName(ownName) ? <strong className="font-semibold">{author}</strong> : author}</span>)}</p>
          <p className="meta-text italic">{venue}</p>
        </article>
      </li>
    ))}
  </EntryList>;
}
