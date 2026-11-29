
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Mail,
  UserRound,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

import {
  SiGooglescholar,
  SiOrcid,
} from "react-icons/si";

import Container from "@/components/layout/Container";
import { profile } from "@/data/profile";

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

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-surface"
    >
      <Container className="py-12 sm:py-16 lg:py-24">

        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">

          {/* Hero content */}
          <div className="order-2 text-center lg:order-1 lg:text-left">

            {/* Professional title */}
            <p className="text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
              {profile.title}
            </p>

            {/* Name */}
            <h1
              id="hero-title"
              className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m {profile.name}
              <span className="text-accent">.</span>
            </h1>

            {/* Research direction */}
            <p className="mt-5 text-xl font-semibold leading-snug text-foreground sm:text-2xl lg:text-3xl">
              {profile.headline}
            </p>

            {/* Introduction */}
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
              {profile.introduction}
            </p>

            {/* Call-to-action buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">

              <Link
                href="/research"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Explore Research

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/projects"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-accent px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                View Projects
              </Link>

            </div>

            {/* Professional and academic profiles */}
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">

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
                        aria-label={item.label}
                        title={item.label}
                        className="inline-flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-accent-subtle hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <Icon
                          size={22}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}

              {profile.email && (
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Send me an email"
                    title="Email"
                    className="inline-flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-accent-subtle hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Mail
                      size={22}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )}

            </ul>

          </div>

          {/* Profile photograph */}
          <div className="order-1 flex justify-center lg:order-2">

            <div className="relative aspect-square w-full max-w-56 overflow-hidden rounded-3xl border border-border bg-accent-subtle shadow-sm sm:max-w-72 lg:max-w-96">

              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  preload
                  sizes="(max-width: 639px) 224px, (max-width: 1023px) 288px, 384px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-accent/40">
                  <UserRound
                    size={96}
                    strokeWidth={1}
                    aria-hidden="true"
                  />
                </div>
              )}

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
