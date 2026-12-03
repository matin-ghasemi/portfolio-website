import { content } from "@/lib/content";
import type { BackgroundEntry } from "@/lib/types";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import AcademicHistory from "@/components/academic/AcademicHistory";
import PreviewNotice from "@/components/ui/PreviewNotice";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import SkillGroups from "@/components/experience/SkillGroups";

export const metadata: Metadata = {
  title: content.pages.experience.title,
  description: content.pages.experience.description,
};

function EntrySection({ title, entries, timeline = false }: { title: string; entries: BackgroundEntry[]; timeline?: boolean }) {
  if (!entries.length) return null;
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-title";
  return <Section labelledBy={id}>
    <SectionHeading id={id} title={title} />
    <AcademicHistory entries={entries} timeline={timeline} professional />
  </Section>;
}

export default function ExperiencePage() {
  const { experience, skills, awards, certifications } = content.background;
  const professional = experience.filter(entry => entry.type?.toLowerCase() === "professional");
  const other = experience.filter(entry => entry.type?.toLowerCase() !== "professional");
  const certificates = certifications.filter(entry => entry.scope !== "academic");
  const professionalAwards = awards.filter(entry => entry.scope !== "academic");
  const profile = content.profile;
  const profiles = [
    ...(profile.social.linkedin ? [{ label: "LinkedIn", href: profile.social.linkedin }] : []),
    ...(profile.social.github ? [{ label: "GitHub", href: profile.social.github }] : []),
    ...(profile.cvUrl ? [{ label: profile.cvDraft ? "Download CV (sample)" : "Download CV", href: profile.cvUrl, download: profile.cvUrl.startsWith("/") }] : []),
  ];
  const hasDrafts = [...experience, ...certificates, ...professionalAwards].some(entry => entry.draft || entry.sampleDetails) || skills.some(entry => entry.draft) || (profile.cvUrl && profile.cvDraft);
  return <PageLayout spacing="sections">
    <div className="page-introduction">
      <PageHeading {...content.pages.experience} />
      <ResourceLinks links={profiles} label="Professional profiles and CV" variant="compact" />
      {hasDrafts && <PreviewNotice />}
    </div>
    <EntrySection title="Professional experience" entries={professional} timeline />
    {skills.length > 0 && <Section labelledBy="skills-title">
      <SectionHeading id="skills-title" title="Technical skills" />
      <SkillGroups entries={skills} />
    </Section>}
    <EntrySection title="Certifications & professional development" entries={certificates} />
    <EntrySection title="Other experience" entries={other} timeline />
    <EntrySection title="Awards" entries={professionalAwards} />
  </PageLayout>;
}
