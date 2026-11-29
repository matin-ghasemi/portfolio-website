import Link from "next/link";
import BackgroundSummary from "@/components/home/BackgroundSummary";
import Hero from "@/components/home/Hero";
import ResearchInterests from "@/components/home/ResearchInterests";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import ProjectList from "@/components/ui/ProjectList";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchWorkList from "@/components/ui/ResearchWorkList";
import { researchWork } from "@/data/research";
import { projects } from "@/data/projects";

export default function Home() {
  const selected = projects.filter((project) => project.selected);
  const selectedResearch = researchWork.filter((entry) => entry.selected);
  return (
    <PageLayout width="site" spacing="sections">
      <Hero />
      <ResearchInterests />
      {(selectedResearch.length > 0 || selected.length > 0) && (
        <Section labelledBy="selected-work">
          <SectionHeading id="selected-work" title="Selected research and projects" />
          {selectedResearch.length > 0 && (
            <>
              <ResearchWorkList entries={selectedResearch} />
              <Link href="/research" className="mt-4 inline-block text-link">All research</Link>
            </>
          )}
          {selected.length > 0 && (
            <>
              <ProjectList entries={selected} heading="h3" summaryOnly />
              <Link href="/projects" className="mt-4 inline-block text-link">All projects</Link>
            </>
          )}
        </Section>
      )}
      <BackgroundSummary />
    </PageLayout>
  );
}
