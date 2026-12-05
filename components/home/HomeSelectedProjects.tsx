import Link from "next/link";
import { content, compareNewest } from "@/lib/content";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCollection from "@/components/ui/ProjectCollection";

export default function HomeSelectedProjects() {
  const selected = content.projects.filter(entry => entry.selected).sort(compareNewest);
  if (!selected.length) return null;

  return (
    <Section labelledBy="selected-work">
      <div className="home-section-heading">
        <SectionHeading id="selected-work" title="Selected projects" />
        <Link href="/projects" className="home-section-link text-link">All projects <span aria-hidden="true">→</span></Link>
      </div>
      <ProjectCollection entries={selected} />
    </Section>
  );
}
