import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchWorkList from "@/components/ui/ResearchWorkList";
import { researchWork } from "@/data/research";
import { publications } from "@/data/publications";
import ProfileLinks from "@/components/ui/ProfileLinks";

export const metadata: Metadata = {
  title: "Research",
  description: "Research interests in machine learning for biology, computational biology and bioinformatics.",
};

export default function ResearchPage() {
  const theses = researchWork.filter((entry) => entry.kind === "thesis");
  const otherWork = researchWork.filter((entry) => entry.kind === "research");
  return (
    <PageLayout>
      <div>
        <h1 className="page-title">Research</h1>

        <p className="mt-6 lead-text">
          I’m interested in a question at the heart of computational biology:
          what can a machine learning model tell us about the biological
          system that produced its data? This is the direction I want to
          explore in my doctoral work.
        </p>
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
