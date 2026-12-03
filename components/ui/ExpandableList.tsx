"use client";

import { useId, useState, type ReactNode } from "react";
import EntryList from "./EntryList";

type Item = { id: string; row: ReactNode };

/** Keep one list, with its disclosure control always after the visible entries. */
export default function ExpandableList({ title, initial, remaining }: { title: string; initial: Item[]; remaining: Item[] }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const visible = expanded ? [...initial, ...remaining] : initial;
  return <div className="content-stack">
    {visible.length > 0 ? <EntryList id={listId}>
      {visible.map((item, index) => <li key={item.id} className={index >= initial.length ? "reveal-entry" : undefined}>{item.row}</li>)}
    </EntryList> : <div id={listId} className="meta-text">No selected {title}.</div>}
    {remaining.length > 0 && <div className="flex justify-center">
      <button type="button" aria-expanded={expanded} aria-controls={listId} onClick={() => setExpanded(value => !value)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-3 text-sm text-accent transition-colors hover:bg-surface-muted">
        {expanded ? `Show fewer ${title}` : `Show more ${title} (${remaining.length})`}
        <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" className={`transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}><path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>}
  </div>;
}
