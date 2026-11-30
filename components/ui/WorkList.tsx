import Link from "next/link";
import { workHref } from "@/lib/content";
import type { ProjectRecord, ResearchRecord } from "@/lib/types";

type Props = {
  heading?: "h2" | "h3";
  summaryOnly?: boolean;
} & (
  | { collection: "research"; entries: ResearchRecord[] }
  | { collection: "projects"; entries: ProjectRecord[] }
);

export default function WorkList({ collection, entries, heading: Heading = "h3", summaryOnly = false }: Props) {
  const isResearch = collection === "research";
  return (
    <ul className={`${isResearch ? "mt-6 " : ""}divide-y divide-border border-y border-border`}>
      {entries.map(entry => {
        const href = workHref(entry, collection);
        const category = "kind" in entry ? (entry.kind === "thesis" ? "Thesis" : "Research") : null;
        const metadata = [category, entry.year, entry.draft ? "Draft" : null].filter(Boolean).join(" · ");
        return (
          <li key={entry.id} className="min-w-0 space-y-2 py-5">
            <Heading className="entry-title">{href ? <Link href={href} className="text-link">{entry.title}</Link> : entry.title}</Heading>
            {metadata && <p className="meta-text">{metadata}</p>}
            <p>{entry.summary}</p>
            {!summaryOnly && !href && !!entry.links?.length && (
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {entry.links.map(link => <li key={link.href} className="min-w-0"><a href={link.href} className="text-link">{link.label}</a></li>)}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
