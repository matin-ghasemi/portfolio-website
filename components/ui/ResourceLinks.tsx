import GitHubIcon from "./GitHubIcon";
import LinkedInIcon from "./LinkedInIcon";
import type { ResourceLink } from "@/lib/types";

/** Resource icons are decorative; the original descriptive link label remains visible. */
function ResourceIcon({ label, href }: ResourceLink) {
  const name = label.toLowerCase();
  if (name === "github") return <GitHubIcon />;
  if (name === "linkedin") return <LinkedInIcon />;
  const code = /^(repository|code|github|source code)\b/.test(name) || /^https?:\/\/(www\.)?github\.com\//i.test(href);
  if (name === "google scholar") return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className="shrink-0 text-muted"><path d="M12 1 1 9l11 8 11-8L12 1Z"/><circle cx="12" cy="16.5" r="6.4" fill="var(--background)"/><circle cx="12" cy="16.5" r="5.1"/></svg>;
  if (name === "orcid") return <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="shrink-0 text-muted"><circle cx="12" cy="12" r="11" fill="currentColor"/><g fill="var(--background)"><circle cx="7.3" cy="6.2" r="1.25"/><path d="M6.3 8.6h2v9.1h-2zM10.3 8.6h3.8c3.3 0 5.2 1.8 5.2 4.55s-1.9 4.55-5.2 4.55h-3.8zm2 1.8v5.5h1.7c2.1 0 3.2-1 3.2-2.75S16.1 10.4 14 10.4z"/></g></svg>;
  const slides = /\b(?:slides|presentation|powerpoint)\b|\.pptx?(?:$|[?#])/i.test(label + " " + href);
  const paper = /^(paper|publication|doi|article|pdf|preprint|thesis|download cv|certificate)\b/.test(name) || /\.pdf(?:$|[?#])/i.test(href);
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="shrink-0 text-muted">
      {code ? <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" /></> :
        slides ? <><rect x="3" y="3" width="18" height="13" rx="1"/><path d="M12 16v5m-4 0h8M7 12l4-4 3 2 3-4"/></> :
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
