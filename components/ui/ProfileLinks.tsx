import { content } from "@/lib/content";
const links = [
  { label: "CV", href: content.profile.cvUrl, group: "document" },
  { label: "Email", href: content.profile.email ? `mailto:${content.profile.email}` : undefined, group: "contact" },
  { label: "Google Scholar", href: content.profile.social.googleScholar, group: "academic" },
  { label: "ORCID", href: content.profile.social.orcid, group: "academic" },
  { label: "GitHub", href: content.profile.social.github, group: "professional" },
  { label: "LinkedIn", href: content.profile.social.linkedin, group: "professional" },
] as const;

type ProfileLinksProps = {
  scope?: "all" | "academic";
  className?: string;
};

export default function ProfileLinks({ scope = "all", className = "" }: ProfileLinksProps) {
  const visible = links.filter(({ href, group }) => href && (scope === "all" || group === "academic"));
  if (!visible.length) return null;
  return (
    <ul aria-label={scope === "academic" ? "Academic profiles" : "Contact and profiles"}
      className={`min-w-0 flex flex-wrap gap-x-4 ${className}`.trim()}>
      {visible.map(({ label, href }) => (
        <li key={label}><a href={href} className="text-link inline-flex min-h-11 max-w-full items-center wrap-anywhere">{label}</a></li>
      ))}
    </ul>
  );
}
