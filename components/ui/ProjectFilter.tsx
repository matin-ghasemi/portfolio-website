"use client";

import { useState } from "react";
import { filterProjects, projectTagOptions } from "@/lib/project-filters";

import ProjectList, { type ProjectItem } from "./ProjectList";

export default function ProjectFilter({ cards, layout = "horizontal" }: { cards: ProjectItem[]; layout?: "grid" | "horizontal" | "home" }) {
  const [selected, setSelected] = useState<string | null>(null);
  const tags = projectTagOptions(cards);
  const active = tags.some(tag => tag.key === selected) ? selected : null;
  const visible = filterProjects(cards, active);
  return <div className="projects-filter">
    {!!tags.length && <div className="projects-filter__controls">
      <fieldset className="min-w-0">
        <legend className="meta-text mb-2 font-medium">Filter by topic</legend>
        <div className="projects-filter__options">
          <button type="button" aria-pressed={active === null} onClick={() => setSelected(null)}>All projects</button>
          {tags.map(tag => <button type="button" key={tag.key} aria-pressed={active === tag.key} onClick={() => setSelected(tag.key)}>{tag.label}</button>)}
        </div>
      </fieldset>
      <p role="status" className="meta-text">{visible.length} of {cards.length} projects</p>
    </div>}
    <ProjectList cards={visible} layout={layout} />
  </div>;
}
