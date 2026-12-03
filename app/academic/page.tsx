import BackgroundList from "@/components/ui/BackgroundList";
import WorkCard from "@/components/ui/WorkCard";
import EntryList from "@/components/ui/EntryList";
import { content, projectReferenceHref } from "@/lib/content";
import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import SideNote from "@/components/ui/SideNote";
import ProfileLinks from "@/components/ui/ProfileLinks";
import PublicationList from "@/components/ui/PublicationList";

export const metadata: Metadata = {
  title: content.pages.academic.title,
  description: content.pages.academic.description,
};

export default function AcademicPage() {
  const roles = content.background.researchExperience.map(role => ({
    ...role,
    relatedLinks: (role.relatedWork ?? []).flatMap(ref => {
      const work = content.projects.find(entry => entry.id === ref.id);
      return work ? [{ label: work.title, href: projectReferenceHref(work) }] : [];
    }),
  }));
  const social = content.profile.social;
  const { education, academicActivities, awards, certifications } = content.background;
  const selected = content.projects.filter(entry => entry.academicSelected);
  const academicAwards = awards.filter(entry => entry.scope === "academic");
  const academicCertificates = certifications.filter(entry => entry.scope === "academic");
  return (
    <PageLayout spacing="sections">
      <div className="page-introduction">
        <PageHeading {...content.pages.academic} />
        {(social.googleScholar || social.orcid) && <SideNote>
          <p>Find my academic profiles and publication records here.</p>
          <ProfileLinks scope="academic" />
        </SideNote>}
      </div>
      {content.interests.length > 0 && <Section labelledBy="research-topics-title">
        <SectionHeading id="research-topics-title" title="Research interests" />
        <ResearchInterestList />
      </Section>}
      {education.length > 0 && <Section labelledBy="education-title">
        <SectionHeading id="education-title" title="Education" />
        <BackgroundList entries={education} />
      </Section>}
      {content.publications.length > 0 && <Section labelledBy="publications-title">
        <SectionHeading id="publications-title" title="Publications" />
        <PublicationList publications={content.publications} ownName={content.profile.name} />
      </Section>}
      {roles.length > 0 && <Section labelledBy="research-experience-title">
        <SectionHeading id="research-experience-title" title="Research experience" description="Research positions, collaborations and contributions within academic groups." />
        <BackgroundList entries={roles} />
      </Section>}
      {selected.length > 0 && <Section labelledBy="research-work-title">
        <SectionHeading id="research-work-title" title="Selected academic projects" description="A selection of my academic work, also available in Projects." />
        <EntryList>{selected.map(entry => <li key={entry.id}><WorkCard entry={entry} /></li>)}</EntryList>
      </Section>}
      {academicActivities.length > 0 && <Section labelledBy="academic-activities-title">
        <SectionHeading id="academic-activities-title" title="Conferences & workshops" />
        <BackgroundList entries={academicActivities} />
      </Section>}
      {academicAwards.length > 0 && <Section labelledBy="academic-awards-title">
        <SectionHeading id="academic-awards-title" title="Academic awards" />
        <BackgroundList entries={academicAwards} />
      </Section>}
      {academicCertificates.length > 0 && <Section labelledBy="academic-certifications-title">
        <SectionHeading id="academic-certifications-title" title="Academic certifications" />
        <BackgroundList entries={academicCertificates} />
      </Section>}
    </PageLayout>
  );
}
