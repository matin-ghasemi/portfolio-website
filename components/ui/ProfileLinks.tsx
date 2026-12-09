import { content } from "@/lib/content";
import GitHubIcon from "./GitHubIcon";
import LinkedInIcon from "./LinkedInIcon";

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
  if (label === "Google Scholar") {
    return <svg {...common} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 9l10 7 10-7-10-7Z" /><path d="M6 12.5V16c0 2.8 2.7 5 6 5s6-2.2 6-5v-3.5l-6 4.2-6-4.2Z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
  }
  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {label === "Email" ? <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></> :
        label === "CV" ? <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M12 12v6m-3-3 3 3 3-3" /></> :
          <><path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2" /></>}
    </svg>
  );
}

export default function ProfileLinks({ variant }: { variant: "icons" | "footer" }) {
  const { profile } = content;
  const candidates = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "GitHub", href: profile.social.github },
    { label: "LinkedIn", href: profile.social.linkedin },
    { label: "Google Scholar", href: profile.social.googleScholar },
    { label: "CV", href: profile.cvUrl, download: profile.cvUrl?.startsWith("/") },
  ];
  const links = candidates.flatMap(link => link.href ? [{ ...link, href: link.href }] : []);
  return (
    <ul aria-label="Contact and profiles" className={variant === "footer" ? "footer-profile-links" : "hero-profile-links"}>
      {links.map(({ label, href, download }) => (
        <li key={label}>
          <a href={href} download={download || undefined}>
            <ProfileIcon label={label} />
            <span>{label}</span>
            {download && <span className="sr-only"> — download</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
