import Image from "next/image";
import Section from "@/components/layout/Section";
import { profile } from "@/data/profile";

const links = [
  { label: "Email", href: profile.email && `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.social.linkedin },
  { label: "GitHub", href: profile.social.github },
  { label: "Google Scholar", href: profile.social.googleScholar },

];

export default function Hero() {
  return (
    <Section labelledBy="intro-title">
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_200px] md:gap-12">
        <div>
          <h1 id="intro-title" className="page-title">
            {profile.name}
          </h1>
          <p className="mt-2 text-muted">{profile.title}</p>
          <p className="mt-6 lead-text">{profile.introduction}</p>
          <ul aria-label="Profiles and contact" className="mt-4 flex flex-wrap gap-x-5 text-sm">
            {links.map(({ label, href }) => href && (
              <li key={label}>
                <a href={href} className="inline-flex min-h-11 items-center text-link">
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
    </Section>
  );
}
