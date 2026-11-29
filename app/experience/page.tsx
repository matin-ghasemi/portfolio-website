import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Experience",
  description: "Education in bioinformatics and professional background in AI engineering.",
};

export default function ExperiencePage() {
  return (
    <PageLayout>
      <h1 className="page-title">Experience</h1>
      <Section labelledBy="education-title">
        <SectionHeading id="education-title" title="Education" />
        <p className="mt-3 border-t border-border pt-4">MSc in Bioinformatics</p>
      </Section>
      <Section labelledBy="professional-title">
        <SectionHeading id="professional-title" title="Professional background" />
        <p className="mt-3 border-t border-border pt-4">AI Engineer</p>
      </Section>
    </PageLayout>
  );
}
