import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectList({ entries, heading: Heading }: {
  entries: Project[];
  heading: "h2" | "h3";
}) {
  return (
    <ul className="mt-6 divide-y divide-border border-y border-border">
      {entries.map(({ id, title, year, problem, methods, contribution, result, links, figure }) => (
        <li key={id} className="space-y-3 py-6">
          <Heading className="font-serif text-2xl">{title}</Heading>
          {year && <p className="text-sm text-muted">{year}</p>}
          <p>{problem}</p>
          {methods && <p>{methods}</p>}
          {contribution && <p>{contribution}</p>}
          {result && <p>{result}</p>}
          {figure && (
            <figure>
              <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} />
              <figcaption className="mt-2 text-sm text-muted">{figure.caption}</figcaption>
            </figure>
          )}
          {links?.map(({ href, label }) => (
            <a key={href} href={href} className="mr-4 text-accent underline">{label}</a>
          ))}
        </li>
      ))}
    </ul>
  );
}
