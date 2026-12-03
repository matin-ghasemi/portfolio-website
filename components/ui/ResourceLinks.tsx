import type { ResourceLink } from "@/lib/types";

/** Resource icons are decorative; the original descriptive link label remains visible. */
function ResourceIcon({ label, href }: ResourceLink) {
  const name = label.toLowerCase();
  const code = /^(repository|code|github|source code)\b/.test(name) || /^https?:\/\/(www\.)?github\.com\//i.test(href);
  const paper = /^(paper|publication|doi|article|pdf|preprint|thesis)\b/.test(name);
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="shrink-0 text-muted">
      {code ? <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" /></> :
        paper ? <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8L14 2Z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></> :
          <><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2" /></>}
    </svg>
  );
}

/** The same understated link treatment used for profile and work resources. */
export function ResourceLinks({ links, label = "Resources", className = "", variant = "text" }: {
  links?: (ResourceLink & { download?: boolean })[]; label?: string; className?: string; variant?: "text" | "compact";
}) {
  if (!links?.length) return null;
  if (variant === "compact") {
    return <ul aria-label={label} className={`compact-resource-links m-0 flex min-w-0 max-w-full list-none flex-wrap items-center gap-x-3 p-0 ${className}`.trim()}>
      {links.map(({ label, href, download }) => <li key={`${label}:${href}`} className="min-w-0 max-w-full"><a href={href} download={download || undefined} className="inline-flex min-h-11 max-w-full items-center gap-1.5 text-xs font-medium no-underline hover:underline focus-visible:underline"><ResourceIcon label={label} href={href} /><span>{label}</span></a></li>)}
    </ul>;
  }
  return <ul aria-label={label} className={`flex min-w-0 flex-wrap gap-x-4 ${className}`.trim()}>
    {links.map(({ label, href, download }) => <li key={`${label}:${href}`} className="min-w-0"><a href={href} download={download || undefined} className="text-link inline-flex min-h-11 max-w-full items-center wrap-anywhere">{label}</a></li>)}
  </ul>;
}
