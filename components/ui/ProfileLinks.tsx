import { content } from "@/lib/content";
import { ResourceLinks } from "./ResourceLinks";

export default function ProfileLinks({ scope = "contact" }: { scope?: "contact" | "academic" }) {
  const { profile } = content;
  const candidates = scope === "academic" ? [
    { label: "Google Scholar", href: profile.social.googleScholar },
    { label: "ORCID", href: profile.social.orcid },
  ] : [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "GitHub", href: profile.social.github },
    { label: "LinkedIn", href: profile.social.linkedin },
    { label: profile.cvDraft ? "Download CV (sample)" : "Download CV", href: profile.cvUrl, download: profile.cvUrl?.startsWith("/") },
  ];
  const links = candidates.flatMap(({ href, ...link }) => href ? [{ ...link, href }] : []);
  return <ResourceLinks links={links} label={scope === "academic" ? "Academic profiles" : "Contact and profiles"} />;
}
