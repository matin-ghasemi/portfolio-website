import { content } from "@/lib/content";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCollection from "@/components/ui/ProjectCollection";

export default function HomeSelectedProjects() {
  const selected = content.projects.slice(0, 9);
  if (!selected.length) return null;

  return (
    <Section labelledBy="selected-work">
      <div className="home-section-heading">
        <SectionHeading id="selected-work" title="Selected projects" description={content.pages.projects.description} />
      </div>
      <ProjectCollection entries={selected} layout="home" />
      <div className="home-projects__all">
        <a href="/projects" className="text-link">All projects</a>
      </div>
    </Section>
  );
}
