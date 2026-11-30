import type { ResourceLink } from "@/lib/types";

/** The same understated link treatment used for profile and work resources. */
export function ResourceLinks({ links, label = "Resources", className = "" }: {
  links?: (ResourceLink & { download?: boolean })[]; label?: string; className?: string;
}) {
  if (!links?.length) return null;
  return <ul aria-label={label} className={`flex min-w-0 flex-wrap gap-x-4 ${className}`.trim()}>
    {links.map(({ label, href, download }) => <li key={`${label}:${href}`} className="min-w-0"><a href={href} download={download || undefined} className="text-link inline-flex min-h-11 max-w-full items-center wrap-anywhere">{label}</a></li>)}
  </ul>;
}
