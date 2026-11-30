import { content } from "@/lib/content";
import { ResourceLinks } from "./ResourceLinks";

export default function ProfileLinks({ scope = "contact" }: { scope?: "contact" | "academic" | "cv" }) {
  const { profile } = content;
  const cv = {
    label: profile.cvDraft ? "Download CV (sample)" : "Download CV",
    href: profile.cvUrl,
    download: profile.cvUrl?.startsWith("/"),
  };
  const groups = {
    academic: {
      label: "Academic profiles",
      links: [
        { label: "Google Scholar", href: profile.social.googleScholar },
        { label: "ORCID", href: profile.social.orcid },
      ],
    },
    contact: {
      label: "Contact and profiles",
      links: [
        { label: "Email", href: `mailto:${profile.email}` },
        { label: "GitHub", href: profile.social.github },
        { label: "LinkedIn", href: profile.social.linkedin },
        cv,
      ],
    },
    cv: { label: "Curriculum vitae", links: [cv] },
  };
  const { label, links: candidates } = groups[scope];
  const links = candidates.flatMap(({ href, ...link }) => href ? [{ ...link, href }] : []);
  return <ResourceLinks links={links} label={label} />;
}
