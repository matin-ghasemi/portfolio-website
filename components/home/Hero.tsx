import { content } from "@/lib/content";
import Image from "next/image";
import ProfileLinks from "@/components/ui/ProfileLinks";
import SideNote from "@/components/ui/SideNote";
import Section from "@/components/layout/Section";

export default function Hero() {
  const { profile } = content;

  return (
    <Section labelledBy="intro-title">
      <div className={`home-hero${profile.avatar ? " home-hero--portrait" : ""}`}>
        <div className="home-hero__identity">
          <h1 id="intro-title" className="home-hero__name">
            {profile.name}
          </h1>
          {profile.title && <p className="home-hero__role">{profile.title}</p>}
        </div>

        {profile.avatar && (
          <div className="home-hero__portrait">
            <div className="home-hero__portrait-art">
              <div className="home-hero__portrait-fill" aria-hidden="true" />
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                width={1040}
                height={1213}
                preload
                sizes="(min-width: 64rem) 350px, (min-width: 48rem) 32vw, (min-width: 27rem) 224px, (min-width: 21.25rem) 52vw, 176px"
                className="home-hero__portrait-image"
              />
              <div className="home-hero__portrait-ring" aria-hidden="true" />
            </div>
          </div>
        )}

        <div className="home-hero__intro">
          <p className="lead-text">{profile.introduction}</p>
        </div>

        <div id="contact" className="home-hero__contact">
          <div id="contact-title">
            <SideNote><p>{profile.contactText}</p></SideNote>
          </div>
          <ProfileLinks variant="icons" />
        </div>
      </div>
    </Section>
  );
}
