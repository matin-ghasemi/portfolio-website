import WorkList from "@/components/ui/WorkList";
import { content } from "@/lib/content";
import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import PreviewNotice from "@/components/ui/PreviewNotice";
import ProfileLinks from "@/components/ui/ProfileLinks";

export const metadata: Metadata = {
  title: content.pages.research.title,
  description: content.pages.research.description,
};

export default function ResearchPage() {
  const theses = content.research.filter((entry) => entry.kind === "thesis");
  const otherWork = content.research.filter((entry) => entry.kind === "research");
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
          <WorkList collection="research" entries={theses} />
        </Section>
      )}
      {otherWork.length > 0 && (
        <Section labelledBy="research-work-title">
          <SectionHeading id="research-work-title" title="Research projects" />
          <WorkList collection="research" entries={otherWork} />
        </Section>
      )}
      {content.publications.length > 0 && (
        <Section labelledBy="publications-title">
          <SectionHeading id="publications-title" title="Publications" />
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {content.publications.map(({ id, citation, href }) => (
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
