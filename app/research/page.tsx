import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Research",
  description: "Research interests in machine learning for biology, computational biology and bioinformatics.",
};

export default function ResearchPage() {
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
      <Section labelledBy="academic-profiles-title">
        <SectionHeading id="academic-profiles-title" title="Academic profiles" />
        <div className="mt-3 flex flex-wrap gap-6 text-accent">
          <a className="text-link" href={profile.social.googleScholar}>Google Scholar</a>
          <a className="text-link" href={profile.social.orcid}>ORCID</a>
        </div>
      </Section>
    </PageLayout>
  );
}
