import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectList({ entries, heading: Heading, summaryOnly = false }: {
  entries: Project[];
  heading: "h2" | "h3";
  summaryOnly?: boolean;
}) {
  return (
    <ul className="mt-6 divide-y divide-border border-y border-border">
      {entries.map(({ id, title, year, problem, methods, contribution, result, links, figure, detailHref }) => (
        <li key={id} className="space-y-3 py-6">
          <Heading className="entry-title">{detailHref ? <Link href={detailHref} className="text-link">{title}</Link> : title}</Heading>
          {year && <p className="meta-text">{year}</p>}
          <p>{problem}</p>
          {!summaryOnly && !detailHref && methods && <p>{methods}</p>}
          {!summaryOnly && !detailHref && contribution && <p>{contribution}</p>}
          {!summaryOnly && !detailHref && result && <p>{result}</p>}
          {!summaryOnly && !detailHref && figure && (
            <figure>
              <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} />
              <figcaption className="mt-2 meta-text">{figure.caption}</figcaption>
            </figure>
          )}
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
