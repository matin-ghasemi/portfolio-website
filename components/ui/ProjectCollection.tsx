import type { WorkRecord } from "@/lib/types";
import WorkCard from "./WorkCard";
import ProjectList from "./ProjectList";
import ProjectFilter from "./ProjectFilter";

/** Shared server-side card construction; the filter receives rendered cards,
 * not the content loader or server-only project records. */
export default function ProjectCollection({ entries, filter = false }: { entries: readonly WorkRecord[]; filter?: boolean }) {
  const cards = entries.map(entry => ({
    id: entry.id,
    tags: entry.tags ?? [],
    card: <WorkCard entry={entry} />,
  }));
  return filter ? <ProjectFilter cards={cards} /> : <ProjectList cards={cards} />;
}
