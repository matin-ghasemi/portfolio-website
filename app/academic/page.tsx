import AcademicHistory from "@/components/academic/AcademicHistory";
import Link from "next/link";
import WorkCard from "@/components/ui/WorkCard";
import { content } from "@/lib/content";
import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import PreviewNotice from "@/components/ui/PreviewNotice";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import PublicationList from "@/components/ui/PublicationList";

export const metadata: Metadata = {
  title: content.pages.academic.title,
  description: content.pages.academic.description,
};

export default function AcademicPage() {
  const roles = content.background.researchExperience;
  const social = content.profile.social;
  const { education, academicActivities, awards, certifications, teachingExperience, presentations, otherAcademicActivities } = content.background;
  const selected = content.projects.filter(entry => entry.academicSelected);
  const academicAwards = awards.filter(entry => entry.scope === "academic");
  const academicCertificates = certifications.filter(entry => entry.scope === "academic");
  const hasDrafts = [...content.interests, ...education, ...content.publications, ...roles, ...selected, ...academicActivities, ...academicAwards, ...academicCertificates, ...teachingExperience, ...presentations, ...otherAcademicActivities].some(entry => entry.draft) || education.some(entry => entry.sampleDetails);
  const profiles = [{ label: "Google Scholar", href: social.googleScholar }, { label: "ORCID", href: social.orcid }].flatMap(({ label, href }) => href ? [{ label, href }] : []);
  return (
    <PageLayout spacing="sections">
      <div className="page-introduction">
        <PageHeading {...content.pages.academic} />
        <ResourceLinks links={profiles} label="Academic profiles" variant="compact" />
        {hasDrafts && <PreviewNotice />}
      </div>
      {content.interests.length > 0 && <Section labelledBy="research-topics-title">
        <SectionHeading id="research-topics-title" title="Research interests" />
        <ResearchInterestList />
      </Section>}
      {education.length > 0 && <Section labelledBy="education-title">
        <SectionHeading id="education-title" title="Education" />
        <AcademicHistory entries={education} education />
      </Section>}
      {content.publications.length > 0 && <Section labelledBy="publications-title">
        <SectionHeading id="publications-title" title="Publications" />
        <PublicationList publications={content.publications} ownName={content.profile.name} />
      </Section>}
      {roles.length > 0 && <Section labelledBy="research-experience-title">
        <SectionHeading id="research-experience-title" title="Research experience" />
        <AcademicHistory entries={roles} timeline />
      </Section>}
      {selected.length > 0 && <Section labelledBy="research-work-title">
        <div className="home-section-heading">
          <SectionHeading id="research-work-title" title="Selected academic projects" />
          <Link href="/projects" className="home-section-link text-link">All projects <span aria-hidden="true">→</span></Link>
        </div>
        <ul className={`home-project-grid${selected.length === 1 ? " home-project-grid--single" : ""}`}>
          {selected.map(entry => <li key={entry.id}><WorkCard entry={entry} variant="visual" /></li>)}
        </ul>
      </Section>}
      {teachingExperience.length > 0 && <Section labelledBy="teaching-title">
        <SectionHeading id="teaching-title" title="Teaching experience" />
        <AcademicHistory entries={teachingExperience} timeline />
      </Section>}
      {presentations.length > 0 && <Section labelledBy="presentations-title">
        <SectionHeading id="presentations-title" title="Presentations" />
        <AcademicHistory entries={presentations} />
      </Section>}
      {academicActivities.length > 0 && <Section labelledBy="academic-activities-title">
        <SectionHeading id="academic-activities-title" title="Conferences & workshops" />
        <AcademicHistory entries={academicActivities} />
      </Section>}
      {academicAwards.length > 0 && <Section labelledBy="academic-awards-title">
        <SectionHeading id="academic-awards-title" title="Academic awards" />
        <AcademicHistory entries={academicAwards} />
      </Section>}
      {academicCertificates.length > 0 && <Section labelledBy="academic-certifications-title">
        <SectionHeading id="academic-certifications-title" title="Academic certifications" />
        <AcademicHistory entries={academicCertificates} />
      </Section>}
      {otherAcademicActivities.length > 0 && <Section labelledBy="other-academic-activities-title">
        <SectionHeading id="other-academic-activities-title" title="Other activities" />
        <AcademicHistory entries={otherAcademicActivities} />
      </Section>}
    </PageLayout>
  );
}
