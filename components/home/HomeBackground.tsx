import { content } from "@/lib/content";
import HistoryList from "@/components/ui/HistoryList";
import PublicationList from "@/components/ui/PublicationList";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { ResourceLinks } from "@/components/ui/ResourceLinks";

function EntrySection({ title, entries, timeline = false }: { title: string; entries: typeof content.background.experience; timeline?: boolean }) {
  if (!entries.length) return null;
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-title";
  return <Section labelledBy={id}>
    <SectionHeading id={id} title={title} />
    <HistoryList entries={entries} timeline={timeline} professional={timeline} />
  </Section>;
}

export default function HomeBackground() {
  const { background, publications, profile } = content;
  const academicAwards = background.awards.filter(entry => entry.scope === "academic");
  const professionalAwards = background.awards.filter(entry => entry.scope !== "academic");
  const academicCertificates = background.certifications.filter(entry => entry.scope === "academic");
  const professionalCertificates = background.certifications.filter(entry => entry.scope !== "academic");
  const academicProfiles = [
    ...(profile.social.googleScholar ? [{ label: "Google Scholar", href: profile.social.googleScholar }] : []),
    ...(profile.social.orcid ? [{ label: "ORCID", href: profile.social.orcid }] : []),
  ];

  return <>
    {background.education.length > 0 && <Section labelledBy="education-title">
      <SectionHeading id="education-title" title="Education" />
      <HistoryList entries={background.education} education />
      <ResourceLinks links={academicProfiles} label="Academic profiles" />
    </Section>}
    {publications.length > 0 && <Section labelledBy="publications-title">
      <SectionHeading id="publications-title" title="Publications" />
      <PublicationList publications={publications} ownName={profile.name} />
    </Section>}
    <EntrySection title="Professional experience" entries={background.experience} timeline />
    <EntrySection title="Research experience" entries={background.researchExperience} timeline />
    <EntrySection title="Teaching experience" entries={background.teachingExperience} timeline />
    <EntrySection title="Academic activities" entries={background.academicActivities} timeline />
    <EntrySection title="Academic awards" entries={academicAwards} />
    <EntrySection title="Presentations" entries={background.presentations} />
    <EntrySection title="Academic certifications" entries={academicCertificates} />
    <EntrySection title="Certifications & professional development" entries={professionalCertificates} />
    <EntrySection title="Professional awards" entries={professionalAwards} />
  </>;
}
