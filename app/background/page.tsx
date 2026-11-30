import { content } from "@/data/content";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import BackgroundList from "@/components/ui/BackgroundList";
import PreviewNotice from "@/components/ui/PreviewNotice";
import { education, researchExperience, professionalExperience, technicalExpertise, qualifications } from "@/data/background";

export const metadata: Metadata = {
  title: content.pages.background.title,
  description: content.pages.background.description,
};

export default function BackgroundPage() {
  const groups = [
    { id: "education-title", title: "Education", entries: education },
    { id: "research-experience-title", title: "Research experience", entries: researchExperience },
    { id: "professional-title", title: "Professional experience", entries: professionalExperience },
  ];
  return (
    <PageLayout spacing="sections">
      <div className="space-y-4">
        <PageHeading {...content.pages.background} />
        <PreviewNotice />
      </div>
      {groups.filter(({ entries }) => entries.length).map(({ id, title, entries }) => (
        <Section key={id} labelledBy={id}>
          <SectionHeading id={id} title={title} />
          <BackgroundList entries={entries} />
        </Section>
      ))}
      {technicalExpertise.length > 0 && (
        <Section labelledBy="expertise-title">
          <SectionHeading id="expertise-title" title="Technical expertise" />
          <dl className="mt-5 divide-y divide-border border-y border-border">
            {technicalExpertise.map(({ title, description }) => (
              <div key={title} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-5">
                <dt className="font-medium">{title}</dt><dd>{description}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
      {qualifications.length > 0 && (
        <Section labelledBy="qualifications-title">
          <SectionHeading id="qualifications-title" title="Additional qualifications" />
          <BackgroundList entries={qualifications} />
        </Section>
      )}
    </PageLayout>
  );
}
