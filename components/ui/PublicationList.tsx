import type { Publication } from "@/lib/types";
import EntryList from "./EntryList";
import { EntryMeta } from "./EntryMeta";

const normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

export default function PublicationList({ publications, ownName }: { publications: Publication[]; ownName: string }) {
  return <EntryList>
    {publications.map(({ id, type, title, venue, authors, year, href, draft }) => (
      <li key={id}>
        <article className="min-w-0 space-y-2 py-5">
          <EntryMeta tags={[type]} period={year} draft={draft} />
          <h3 className="entry-title"><a href={href} className="text-link">{title}</a></h3>
          <p className="text-sm">{authors.map((author, index) => <span key={index}>{index > 0 && ", "}{normalizeName(author) === normalizeName(ownName) ? <strong className="font-semibold">{author}</strong> : author}</span>)}</p>
          <p className="meta-text italic">{venue}</p>
        </article>
      </li>
    ))}
  </EntryList>;
}
