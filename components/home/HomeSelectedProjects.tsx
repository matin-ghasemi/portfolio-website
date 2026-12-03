import Link from "next/link";
import { content, compareNewest } from "@/lib/content";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import WorkCard from "@/components/ui/WorkCard";
import PreviewNotice from "@/components/ui/PreviewNotice";

export default function HomeSelectedProjects() {
  const selected = content.projects.filter(entry => entry.selected).sort(compareNewest);
  if (!selected.length) return null;

  return (
    <Section labelledBy="selected-work">
      <div className="home-section-heading">
        <SectionHeading id="selected-work" title="Selected projects" />
        <Link href="/projects" className="home-section-link text-link">All projects <span aria-hidden="true">→</span></Link>
      </div>
      {selected.some(entry => entry.draft) && <PreviewNotice />}
      <ul className={`home-project-grid${selected.length === 1 ? " home-project-grid--single" : ""}`}>
        {selected.map(entry => <li key={entry.id}><WorkCard entry={entry} variant="visual" /></li>)}
      </ul>
    </Section>
  );
}
