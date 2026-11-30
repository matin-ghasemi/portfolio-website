import { content } from "@/data/content";
import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchWorkList from "@/components/ui/ResearchWorkList";
import { researchWork } from "@/data/research";
import { publications } from "@/data/publications";
import PageHeading from "@/components/ui/PageHeading";
import PreviewNotice from "@/components/ui/PreviewNotice";
import ProfileLinks from "@/components/ui/ProfileLinks";

export const metadata: Metadata = {
  title: content.pages.research.title,
  description: content.pages.research.description,
};

export default function ResearchPage() {
  const theses = researchWork.filter((entry) => entry.kind === "thesis");
  const otherWork = researchWork.filter((entry) => entry.kind === "research");
  return (
    <PageLayout spacing="sections">
      <div className="space-y-4">
        <PageHeading {...content.pages.research} />
        <PreviewNotice />
      </div>
      <Section labelledBy="research-topics-title">
        <SectionHeading id="research-topics-title" title="Research interests" />
        <ResearchInterestList />
      </Section>
      {theses.length > 0 && (
        <Section labelledBy="thesis-title">
          <SectionHeading id="thesis-title" title="Thesis research" />
          <ResearchWorkList entries={theses} />
        </Section>
      )}
      {otherWork.length > 0 && (
        <Section labelledBy="research-work-title">
          <SectionHeading id="research-work-title" title="Research projects" />
          <ResearchWorkList entries={otherWork} />
        </Section>
      )}
      {publications.length > 0 && (
        <Section labelledBy="publications-title">
          <SectionHeading id="publications-title" title="Publications" />
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {publications.map(({ id, citation, href }) => (
              <li key={id} className="py-4 wrap-anywhere">
                {href ? <a href={href} className="text-link">{citation}</a> : citation}
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section labelledBy="academic-profiles-title">
        <SectionHeading id="academic-profiles-title" title="Academic profiles" />
        <ProfileLinks scope="academic" className="mt-3" />
      </Section>
    </PageLayout>
  );
}
