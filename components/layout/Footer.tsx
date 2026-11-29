
import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiGooglescholar, SiOrcid } from "react-icons/si";

import Container from "./Container";
import { profile } from "@/data/profile";

const footerNavigation = [
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: profile.social.github,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: profile.social.linkedin,
    icon: FaLinkedin,
  },
  {
    label: "Google Scholar",
    href: profile.social.googleScholar,
    icon: SiGooglescholar,
  },
  {
    label: "ORCID",
    href: profile.social.orcid,
    icon: SiOrcid,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12">

        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* Personal identity */}
          <div>
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              {profile.name}
              <span className="text-accent">.</span>
            </Link>

            <p className="mt-3 text-sm font-medium text-foreground">
              {profile.title}
            </p>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {profile.description}
            </p>
          </div>

          {/* Quick navigation */}
          <div>
            <h2 className="font-semibold text-foreground">
              Explore
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-4"
            >
              <ul className="space-y-3">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Professional and academic links */}
          <div>
            <h2 className="font-semibold text-foreground">
              Connect
            </h2>

            <ul className="mt-4 space-y-3">
              {socialLinks
                .filter((item) => Boolean(item.href))
                .map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                      >
                        <Icon
                          size={18}
                          className="shrink-0 text-accent"
                          aria-hidden="true"
                        />

                        {item.label}
                      </a>
                    </li>
                  );
                })}

              {/* Email */}
              {profile.email && (
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <Mail
                      size={18}
                      className="shrink-0 text-accent"
                      aria-hidden="true"
                    />

                    Email
                  </a>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}.
            All rights reserved.
          </p>

        </div>

      </Container>
    </footer>
  );
}
