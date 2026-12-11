import { content } from "@/lib/content";
import Section from "@/components/layout/Section";
import ProjectCollection from "@/components/ui/ProjectCollection";

export default function HomeSelectedProjects() {
  const selected = content.projects.filter(project => project.selected === true).slice(0, 9);
  if (!selected.length) return null;

  return (
    <Section id="projects" labelledBy="selected-work" className="selected-projects-section">
      <div className="home-section-heading">
        <div className="section-heading">
          <h2 id="selected-work" className="section-title">Selected projects</h2>
          <p className="text-muted">
            {content.pages.projects.description}{" "}
            <a href="/projects" className="text-link home-selected-projects__all-link">See all projects</a>
          </p>
        </div>
      </div>
      <ProjectCollection entries={selected} layout="home" />
    </Section>
  );
}
