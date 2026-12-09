import type { WorkRecord } from "@/lib/types";
import WorkCard from "./WorkCard";
import ProjectList from "./ProjectList";
import ProjectFilter from "./ProjectFilter";

/** Shared server-side card construction; the filter receives rendered cards,
 * not the content loader or server-only project records. */
export default function ProjectCollection({ entries, layout = "grid", filter = false }: { entries: readonly WorkRecord[]; layout?: "grid" | "horizontal" | "home"; filter?: boolean }) {
  const cards = entries.map(entry => ({
    id: entry.id,
    tags: entry.tags ?? [],
    card: <WorkCard entry={entry} horizontal={layout === "horizontal"} home={layout === "home"} />,
  }));
  return filter ? <ProjectFilter cards={cards} layout={layout === "home" ? "grid" : layout} /> : <ProjectList cards={cards} layout={layout} />;
}
