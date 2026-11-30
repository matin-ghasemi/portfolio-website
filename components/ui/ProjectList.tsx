import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectList({ entries, heading: Heading, summaryOnly = false }: {
  entries: Project[];
  heading: "h2" | "h3";
  summaryOnly?: boolean;
}) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {entries.map(({ id, title, year, summary, links, detailHref, draft }) => (
        <li key={id} className="min-w-0 space-y-2 py-5">
          <Heading className="entry-title">{detailHref ? <Link href={detailHref} className="text-link">{title}</Link> : title}</Heading>
          {(year || draft) && <p className="meta-text">{[year, draft ? "Draft" : null].filter(Boolean).join(" · ")}</p>}
          <p>{summary}</p>
          {!summaryOnly && !detailHref && links?.length ? (
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {links.map(({ href, label }) => <li key={href} className="min-w-0"><a href={href} className="text-link">{label}</a></li>)}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
