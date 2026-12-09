import type { ReactNode } from "react";

export type ProjectItem = { id: string; tags: string[]; card: ReactNode };

/** One list markup for all project collections; layout changes only on desktop. */
export default function ProjectList({ cards, layout = "grid" }: { cards: readonly ProjectItem[]; layout?: "grid" | "horizontal" | "home" }) {
  const layoutClass = layout === "horizontal" ? "project-list--horizontal" : layout === "home" ? "project-list--home" : "project-list--grid";
  return <ul className={`project-list ${layoutClass}${cards.length === 1 ? " project-list--single" : ""}`} aria-label="Projects" role="list">
    {cards.map(item => <li key={item.id}>{item.card}</li>)}
  </ul>;
}
