"use client";

import { useState, type ReactNode } from "react";
import EntryList from "./EntryList";

type ProjectItem = { id: string; tags: string[]; card: ReactNode };

export default function ProjectFilter({ cards }: { cards: ProjectItem[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const categories = new Map<string, string>();
  for (const card of cards) for (const tag of card.tags) {
    const key = tag.toLowerCase();
    if (!categories.has(key)) categories.set(key, tag);
  }
  const tags = [...categories.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  const visible = selected === null ? cards : cards.filter(card => card.tags.some(tag => tag.toLowerCase() === selected));
  const options: [string | null, string][] = [[null, "All projects"], ...tags];
  return <div className="content-stack">
    {tags.length > 0 && <fieldset className="min-w-0">
      <legend className="meta-text mb-2 font-medium">Filter by tag</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map(([type, label]) =>
          <button type="button" key={type === null ? "all" : `type:${type}`} aria-pressed={selected === type}
            onClick={() => setSelected(type)}
            className="inline-flex min-h-8 cursor-pointer items-center rounded-sm px-2 py-1 text-xs text-muted hover:bg-surface-muted aria-pressed:bg-accent-subtle aria-pressed:font-medium aria-pressed:text-accent">
            {label}
          </button>)}
      </div>
    </fieldset>}
    <p role="status" className="meta-text">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
    <EntryList>{visible.map(item => <li key={item.id}>{item.card}</li>)}</EntryList>
  </div>;
}
