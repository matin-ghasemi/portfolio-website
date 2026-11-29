import { profile } from "@/data/profile";

const links = [
  { label: "CV", href: profile.cvUrl, group: "document" },
  { label: "Email", href: profile.email ? `mailto:${profile.email}` : undefined, group: "contact" },
  { label: "Google Scholar", href: profile.social.googleScholar, group: "academic" },
  { label: "ORCID", href: profile.social.orcid, group: "academic" },
  { label: "GitHub", href: profile.social.github, group: "professional" },
  { label: "LinkedIn", href: profile.social.linkedin, group: "professional" },
] as const;

type ProfileLinksProps = {
  scope?: "all" | "profiles" | "academic";
  variant?: "inline" | "list";
  className?: string;
};

export default function ProfileLinks({ scope = "all", variant = "inline", className = "" }: ProfileLinksProps) {
  const visible = links.filter(({ href, group }) => href && (scope === "all" || (scope === "profiles" ? group !== "contact" && group !== "document" : group === "academic")));
  if (!visible.length) return null;
  return (
    <ul aria-label={scope === "academic" ? "Academic profiles" : "Contact and profiles"}
      className={`min-w-0 ${variant === "inline" ? "flex flex-wrap gap-x-4" : "divide-y divide-border border-y border-border"} ${className}`.trim()}>
      {visible.map(({ label, href }) => (
        <li key={label}><a href={href} className="text-link inline-flex min-h-11 max-w-full items-center wrap-anywhere">{label}</a></li>
      ))}
    </ul>
  );
}
