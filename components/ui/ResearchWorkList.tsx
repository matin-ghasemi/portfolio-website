import Link from "next/link";
import type { ResearchWork } from "@/data/research";

export default function ResearchWorkList({ entries, heading: Heading = "h3" }: {
  entries: ResearchWork[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="mt-6 divide-y divide-border border-y border-border">
      {entries.map((entry) => (
        <li key={entry.id} className="min-w-0 space-y-2 py-5">
          <Heading className="entry-title">
            {entry.detailHref ? <Link href={entry.detailHref} className="text-link">{entry.title}</Link> : entry.title}
          </Heading>
          <p className="meta-text">{entry.kind === "thesis" ? "Thesis" : "Research"}{entry.year ? ` · ${entry.year}` : ""}{entry.draft ? " · Draft" : ""}</p>
          <p>{entry.summary}</p>
          {!entry.detailHref && entry.links?.length ? (
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {entry.links.map(({ href, label }) => <li key={href}><a href={href} className="text-link">{label}</a></li>)}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
