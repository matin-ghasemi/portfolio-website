import type { BackgroundEntry } from "@/data/background";

export default function BackgroundList({ entries }: { entries: BackgroundEntry[] }) {
  return (
    <ul className="mt-5 divide-y divide-border border-y border-border">
      {entries.map(({ id, title, organization, period, description, draft }) => (
        <li key={id} className="grid min-w-0 gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-5">
          <div className="min-w-0">
            <h3 className="entry-title">{title}</h3>
            {organization && <p className="meta-text mt-1">{organization}</p>}
          </div>
          {period && <p className="meta-text sm:text-right">{period}</p>}
          {description && <p className="sm:col-span-2">{description}</p>}
          {draft && <p className="meta-text sm:col-span-2">Draft entry</p>}
        </li>
      ))}
    </ul>
  );
}
