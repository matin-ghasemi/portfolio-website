import { content } from "@/lib/content";
import GitHubIcon from "./GitHubIcon";
import LinkedInIcon from "./LinkedInIcon";
import { ResourceLinks } from "./ResourceLinks";

// Brand marks are inline SVGs rather than imports from an icon library.
// This also keeps the hero free of extra client-side dependencies.
function ProfileIcon({ label }: { label: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": true as const, focusable: "false" as const };
  if (label === "GitHub") {
    return <GitHubIcon />;
  }
  if (label === "LinkedIn") {
    return <LinkedInIcon />;
  }
  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {label === "Email" ? <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></> :
        label.startsWith("Download CV") ? <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M12 12v6m-3-3 3 3 3-3" /></> :
          <><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2" /></>}
    </svg>
  );
}

export default function ProfileLinks({ scope = "contact", variant = "text" }: { scope?: "contact" | "academic" | "cv"; variant?: "text" | "icons" | "footer" }) {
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
  if (variant === "icons" || variant === "footer") {
    return (
      <ul aria-label={label} className={variant === "footer" ? "footer-profile-links" : "hero-profile-links"}>
        {links.map(({ label, href, ...link }) => (
          <li key={`${label}:${href}`}>
            <a href={href} download={"download" in link && link.download ? true : undefined}>
              <ProfileIcon label={label} />
              <span>{label === "Download CV" ? "CV" : label === "Download CV (sample)" ? "CV (sample)" : label}</span>
              {label.startsWith("Download CV") && <span className="sr-only"> — download</span>}
            </a>
          </li>
        ))}
      </ul>
    );
  }
  return <ResourceLinks links={links} label={label} />;
}
