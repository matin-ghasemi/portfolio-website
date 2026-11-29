import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";

export const metadata: Metadata = {
  title: "Experience",
  description: "Education in bioinformatics and professional background in AI engineering.",
};

export default function ExperiencePage() {
  return (
    <PageLayout>
      <h1 className="font-serif text-4xl">Experience</h1>
      <Section labelledBy="education-title">
        <h2 id="education-title" className="font-serif text-2xl">Education</h2>
        <p className="mt-3 border-t border-border pt-4">MSc in Bioinformatics</p>
      </Section>
      <Section labelledBy="professional-title">
        <h2 id="professional-title" className="font-serif text-2xl">Professional background</h2>
        <p className="mt-3 border-t border-border pt-4">AI Engineer</p>
      </Section>
    </PageLayout>
  );
}
