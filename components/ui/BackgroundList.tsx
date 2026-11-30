import type { BackgroundEntry, ResourceLink } from "@/lib/types";
import { displayPeriod } from "@/lib/content";
import { ResourceLinks } from "./ResourceLinks";
import EntryList from "./EntryList";

type ListEntry = BackgroundEntry & { relatedLinks?: ResourceLink[] };

export function BackgroundRow({ entry }: { entry: ListEntry }) {
  const { title, organization, description, draft, type, links } = entry;
  const period = displayPeriod(entry);
  return (
    <article className="grid min-w-0 gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-5">
      <div className="min-w-0">
        {(type || draft) && <p className="meta-text mb-1">{[type, draft && "Draft"].filter(Boolean).join(" · ")}</p>}
        <h3 className="entry-title">{title}</h3>
        {organization && <p className="meta-text mt-1">{organization}</p>}
      </div>
      {period !== undefined && <p className="meta-text tabular-nums sm:text-right">{period}</p>}
      {description && <p className="wrap-anywhere sm:col-span-2">{description}</p>}
      {!!links?.length && <div className="sm:col-span-2"><ResourceLinks links={links} /></div>}
      {!!entry.relatedLinks?.length && <div className="sm:col-span-2">
        <p className="meta-text font-medium">Related work</p>
        <ResourceLinks links={entry.relatedLinks} label="Related work" />
      </div>}
    </article>
  );
}

export default function BackgroundList({ entries }: { entries: ListEntry[] }) {
  return <EntryList>{entries.map(entry => <li key={entry.id}><BackgroundRow entry={entry} /></li>)}</EntryList>;
}
