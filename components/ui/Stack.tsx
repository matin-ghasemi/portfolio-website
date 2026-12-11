export function Stack({ tags, className = "" }: { tags?: string[]; className?: string }) {
  if (!tags?.length) return null;
  return <div className={`flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-sm ${className}`.trim()}>
    {tags.map(tag => <span key={tag} className="rounded-sm bg-surface-muted px-1.5 py-0.5 text-xs wrap-anywhere">{tag}</span>)}
  </div>;
}
