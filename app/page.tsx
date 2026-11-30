import WorkList from "@/components/ui/WorkList";
import { content } from "@/lib/content";
import Link from "next/link";
import PreviewNotice from "@/components/ui/PreviewNotice";
import BackgroundSummary from "@/components/home/BackgroundSummary";
import Hero from "@/components/home/Hero";
import ResearchInterests from "@/components/home/ResearchInterests";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Home() {
  const selected = content.projects.filter(entry => entry.selected);
  const selectedResearch = content.research.filter(entry => entry.selected);
  return (
    <PageLayout spacing="sections">
      <Hero />
      <ResearchInterests />
      {(selectedResearch.length > 0 || selected.length > 0) && (
        <Section labelledBy="selected-work">
          <SectionHeading id="selected-work" title="Selected research and projects" />
          {content.preview && <div className="mt-4"><PreviewNotice /></div>}
          {selectedResearch.length > 0 && (
            <>
              <WorkList collection="research" entries={selectedResearch} />
              <Link href="/research" className="mt-4 inline-block text-link">All research</Link>
            </>
          )}
          {selected.length > 0 && (
            <>
              <div className="mt-6"><WorkList collection="projects" entries={selected} heading="h3" summaryOnly /></div>
              <Link href="/projects" className="mt-4 inline-block text-link">All projects</Link>
            </>
          )}
        </Section>
      )}
      <BackgroundSummary />
    </PageLayout>
  );
}
