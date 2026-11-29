import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Research",
  description: "Research interests in machine learning for biology, computational biology and bioinformatics.",
};

export default function ResearchPage() {
  return (
    <PageLayout>
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Research</h1>

        <p className="mt-3 leading-relaxed text-muted">
          I’m interested in a question at the heart of computational biology:
          what can a machine learning model tell us about the biological
          system that produced its data? This is the direction I want to
          explore in my doctoral work.
        </p>
      </div>
      <Section labelledBy="research-topics-title">
        <h2 id="research-topics-title" className="text-2xl font-semibold">Research interests</h2>
        <ResearchInterestList />
      </Section>
      <Section labelledBy="academic-profiles-title">
        <h2 id="academic-profiles-title" className="text-2xl font-semibold">Academic profiles</h2>
        <div className="mt-3 flex flex-wrap gap-6 text-accent">
          <a className="underline underline-offset-4" href={profile.social.googleScholar}>Google Scholar</a>
          <a className="underline underline-offset-4" href={profile.social.orcid}>ORCID</a>
        </div>
      </Section>
    </PageLayout>
  );
}
