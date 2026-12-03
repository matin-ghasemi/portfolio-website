import type { Publication } from "@/lib/types";
import Link from "next/link";
import { content, projectReferenceHref } from "@/lib/content";
import EntryList from "./EntryList";
import { EntryMeta } from "./EntryMeta";

const normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

export default function PublicationList({ publications, ownName }: { publications: Publication[]; ownName: string }) {
  return <EntryList>
    {publications.map(({ id, type, title, venue, authors, year, href, draft, relatedProjectId }) => (
      <li key={id}>
        <article id={`publication-${id}`} className="min-w-0 scroll-mt-6 space-y-2 py-5">
          <EntryMeta tags={[type]} period={year} draft={draft} />
          <h3 className="entry-title"><a href={href} className="text-link">{title}</a></h3>
          <p className="text-sm">{authors.map((author, index) => <span key={index}>{index > 0 && ", "}{normalizeName(author) === normalizeName(ownName) ? <strong className="font-semibold">{author}</strong> : author}</span>)}</p>
          <p className="meta-text italic">{venue}</p>
          {relatedProjectId && content.projects.filter(project => project.id === relatedProjectId).map(project => <p key={project.id} className="text-sm"><Link href={projectReferenceHref(project)} className="text-link">Related project: {project.title}</Link></p>)}
        </article>
      </li>
    ))}
  </EntryList>;
}
