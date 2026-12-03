import type { WorkRecord } from "@/lib/types";

export function workKind(entry: WorkRecord) {
  return entry.kind ? ({ thesis: "Thesis", research: "Research", engineering: "Engineering", personal: "Personal" } as const)[entry.kind] : "Project";
}

export function EntryMeta({ tags, kind, draft, period }: {
  tags?: string[]; kind?: string; draft?: boolean; period?: number | string;
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        {kind && <span className="font-medium text-work-kind">{kind}</span>}
        {tags?.map(tag => <span key={tag} className="rounded-sm bg-tag-background px-1.5 py-0.5 text-tag-foreground wrap-anywhere">{tag}</span>)}
        {draft && <span className="text-muted">Draft</span>}
      </div>
      {period !== undefined && <span className="meta-text ml-auto text-right tabular-nums">{period}</span>}
    </div>
  );
}

export function Stack({ tags, showLabel = true, className = "" }: { tags?: string[]; showLabel?: boolean; className?: string }) {
  if (!tags?.length) return null;
  return <div className={`flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-sm ${className}`.trim()}>
    {showLabel && <span className="text-muted">Stack</span>}
    {tags.map(tag => <span key={tag} className="rounded-sm bg-surface-muted px-1.5 py-0.5 text-xs wrap-anywhere">{tag}</span>)}
  </div>;
}
