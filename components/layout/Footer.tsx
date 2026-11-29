import Link from "next/link";
import { profile } from "@/data/profile";
import Container from "./Container";

const links = [
  { label: "Email", href: profile.email && `mailto:${profile.email}` },
  { label: "Google Scholar", href: profile.social.googleScholar },
  { label: "ORCID", href: profile.social.orcid },
  { label: "GitHub", href: profile.social.github },
  { label: "LinkedIn", href: profile.social.linkedin },
];

export default function Footer() {
  return (
    <footer className="border-t border-border text-sm text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4">
        <p>
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="inline-flex min-h-11 items-center hover:underline">
            {profile.name}
          </Link>
        </p>
        <ul aria-label="Contact and profiles" className="flex flex-wrap gap-x-4">
          {links.map(({ label, href }) => href && (
            <li key={label}>
              <a
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                className="inline-flex min-h-11 items-center text-accent underline underline-offset-4"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
