import ProfileLinks from "@/components/ui/ProfileLinks";
import Image from "next/image";
import Section from "@/components/layout/Section";
import { profile } from "@/data/profile";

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
          <ProfileLinks className="mt-4 text-sm" />
        </div>
        {profile.avatar && (
          <Image src={profile.avatar} alt={`Portrait of ${profile.name}`} width={200} height={200}
            preload className="aspect-square w-36 object-cover md:w-[200px]" />
        )}
      </div>
    </Section>
  );
}
