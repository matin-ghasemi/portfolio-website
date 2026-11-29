import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { profile } from "@/data/profile";

const links = [
  { label: "Google Scholar", href: profile.social.googleScholar },
  { label: "GitHub", href: profile.social.github },
  { label: "LinkedIn", href: profile.social.linkedin },
  { label: "ORCID", href: profile.social.orcid },
  { label: "Email", href: profile.email && `mailto:${profile.email}` },
];

export default function Hero() {
  return (
    <section aria-labelledby="intro-title">
      <Container className="py-12 md:py-16">
        <div className="grid items-start gap-8 border-b border-border pb-10 md:grid-cols-[1fr_200px] md:gap-12">
          <div>
            <h1 id="intro-title" className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-muted">{profile.title}</p>
            <p className="mt-6 max-w-prose text-lg">{profile.introduction}</p>
            <Link href="/research" className="mt-3 inline-flex min-h-11 items-center text-accent underline underline-offset-4">
              Read about my research
            </Link>
            <ul aria-label="Profiles and contact" className="mt-4 flex flex-wrap gap-x-5 text-sm">
              {links.map(({ label, href }) => href && (
                <li key={label}>
                  <a href={href} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {profile.avatar && (
            <Image src={profile.avatar} alt={`Portrait of ${profile.name}`} width={200} height={200}
              preload className="aspect-square w-36 object-cover md:w-[200px]" />
          )}
        </div>
      </Container>
    </section>
  );
}
