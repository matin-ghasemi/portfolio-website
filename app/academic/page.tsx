import HistoryList from "@/components/ui/HistoryList";
import { content } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import PublicationList from "@/components/ui/PublicationList";

export const metadata = pageMetadata("/academic/", content.pages.academic.title, content.pages.academic.description);

export default function AcademicPage() {
  const roles = content.background.researchExperience;
  const social = content.profile.social;
  const { education, academicActivities, awards, certifications, teachingExperience, presentations } = content.background;
  const academicAwards = awards.filter(entry => entry.scope === "academic");
  const academicCertificates = certifications.filter(entry => entry.scope === "academic");
  const profiles = [{ label: "Google Scholar", href: social.googleScholar }, { label: "ORCID", href: social.orcid }].flatMap(({ label, href }) => href ? [{ label, href }] : []);
  return (
    <PageLayout spacing="sections">
      <div className="page-introduction">
        <PageHeading {...content.pages.academic} />
        <ResourceLinks links={profiles} label="Academic profiles" />
      </div>
      {content.interests.length > 0 && <Section labelledBy="research-topics-title">
        <SectionHeading id="research-topics-title" title="Research interests" />
        <ResearchInterestList />
      </Section>}
      {education.length > 0 && <Section labelledBy="education-title">
        <SectionHeading id="education-title" title="Education" />
        <HistoryList entries={education} education />
      </Section>}
      {content.publications.length > 0 && <Section labelledBy="publications-title">
        <SectionHeading id="publications-title" title="Publications" />
        <PublicationList publications={content.publications} ownName={content.profile.name} />
      </Section>}
      {roles.length > 0 && <Section labelledBy="research-experience-title">
        <SectionHeading id="research-experience-title" title="Research experience" />
        <HistoryList entries={roles} timeline />
      </Section>}
      {teachingExperience.length > 0 && <Section labelledBy="teaching-title">
        <SectionHeading id="teaching-title" title="Teaching experience" />
        <HistoryList entries={teachingExperience} timeline />
      </Section>}
      {academicActivities.length > 0 && <Section labelledBy="academic-activities-title">
        <SectionHeading id="academic-activities-title" title="Academic Activities" />
        <HistoryList entries={academicActivities} timeline />
      </Section>}
      {academicAwards.length > 0 && <Section labelledBy="academic-awards-title">
        <SectionHeading id="academic-awards-title" title="Academic awards" />
        <HistoryList entries={academicAwards} />
      </Section>}
      {presentations.length > 0 && <Section labelledBy="presentations-title">
        <SectionHeading id="presentations-title" title="Presentations" />
        <HistoryList entries={presentations} />
      </Section>}
      {academicCertificates.length > 0 && <Section labelledBy="academic-certifications-title">
        <SectionHeading id="academic-certifications-title" title="Academic certifications" />
        <HistoryList entries={academicCertificates} />
      </Section>}
    </PageLayout>
  );
}
