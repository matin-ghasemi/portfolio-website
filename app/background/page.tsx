import type { Metadata } from "next";
import { profile } from "@/data/profile";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Background",
  description: "Education in bioinformatics and professional background in AI engineering.",
};

export default function BackgroundPage() {
  return (
    <PageLayout>
      <h1 className="page-title">Academic &amp; Professional Background</h1>
      <Section labelledBy="education-title">
        <SectionHeading id="education-title" title="Education" />
        <p className="mt-3 border-t border-border pt-4">{profile.education}</p>
      </Section>
      <Section labelledBy="professional-title">
        <SectionHeading id="professional-title" title="Professional background" />
        <p className="mt-3 border-t border-border pt-4">{profile.professionalRole}</p>
      </Section>
    </PageLayout>
  );
}
