import Link from "next/link";
import Hero from "@/components/home/Hero";
import ResearchInterests from "@/components/home/ResearchInterests";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import ProjectList from "@/components/ui/ProjectList";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function Home() {
  const selected = projects.filter((project) => project.selected);
  return (
    <PageLayout width="site" spacing="sections">
      <Hero />
      <ResearchInterests />
      {selected.length > 0 && (
        <Section labelledBy="selected-work">
          <SectionHeading id="selected-work" title="Selected research and projects" />
          <ProjectList entries={selected} heading="h3" />
          <Link href="/projects" className="mt-4 inline-block text-accent underline">All projects</Link>
        </Section>
      )}
    </PageLayout>
  );
}
