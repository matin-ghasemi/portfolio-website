import { content } from "@/lib/content";
import { ResourceLinks } from "./ResourceLinks";

// Brand marks are inline SVGs rather than imports from an icon library.
// This also keeps the hero free of extra client-side dependencies.
function ProfileIcon({ label }: { label: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": true as const, focusable: "false" as const };
  if (label === "GitHub") {
    return <svg {...common} fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.95.1-.73.39-1.24.71-1.52-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.7 10.7 0 0 1 5.65 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" /></svg>;
  }
  if (label === "LinkedIn") {
    return <svg {...common} fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.3c0-1.2-.4-2-1.5-2-1.3 0-1.9.9-1.9 2V19h-3V9h2.9v1.4A3.5 3.5 0 0 1 15.6 9c2.3 0 3.4 1.5 3.4 4.1V19Z" /></svg>;
  }
  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {label === "Email" ? <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></> :
        label.startsWith("Download CV") ? <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M12 12v6m-3-3 3 3 3-3" /></> :
          <><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2" /></>}
    </svg>
  );
}

export default function ProfileLinks({ scope = "contact", variant = "text" }: { scope?: "contact" | "academic" | "cv"; variant?: "text" | "icons" }) {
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
  if (variant === "icons") {
    return (
      <ul aria-label={label} className="hero-profile-links">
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
