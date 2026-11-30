import { content } from "@/lib/content";
import Image from "next/image";
import ProfileLinks from "@/components/ui/ProfileLinks";
import SideNote from "@/components/ui/SideNote";
import Section from "@/components/layout/Section";

export default function Hero() {
  return (
    <Section labelledBy="intro-title">
      <div className={`grid items-start gap-x-4 gap-y-4 md:gap-x-10 md:gap-y-2 ${
          content.profile.avatar
            ? "grid-cols-[clamp(5rem,26vw,8rem)_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_200px]"
            : "grid-cols-1"
        }`}>
        {content.profile.avatar && (
          <Image
            src={content.profile.avatar}
            alt={`Portrait of ${content.profile.name}`}
            width={200}
            height={200}
            preload
            className="aspect-square h-auto w-full min-w-0 rounded-sm object-cover md:col-start-2 md:row-span-2 md:row-start-1"
          />
        )}
        <div className="contents md:col-start-1 md:row-start-1 md:block md:min-w-0">
          <div className="min-w-0 self-center">
            <h1 id="intro-title" className="page-title text-2xl sm:text-3xl md:text-[length:var(--type-page-title)]">
              {content.profile.name}
            </h1>
            <p className="mt-1 text-sm text-muted sm:text-base md:mt-2">{content.profile.title}</p>
          </div>
          <div className="col-span-full min-w-0 md:mt-5">
            <p className="max-w-[60ch] lead-text">{content.profile.introduction}</p>
          </div>
        </div>
        <div id="contact" className="col-span-full min-w-0 text-sm md:col-span-1 md:col-start-1 md:row-start-2">
          <div id="contact-title">
            <SideNote>
              <p>{content.profile.contactText}</p>
              <ProfileLinks />
            </SideNote>
          </div>
        </div>
      </div>
    </Section>
  );
}
