import WorkCard from "@/components/ui/WorkCard";
import EntryList from "@/components/ui/EntryList";
import { content, compareNewest } from "@/lib/content";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchInterestList from "@/components/ui/ResearchInterestList";

export default function Home() {
  const selected = content.projects.filter(entry => entry.selected).sort(compareNewest);
  return (
    <PageLayout spacing="sections">
      <Hero />
      {content.interests.length > 0 && <Section labelledBy="research-topics-title">
        <SectionHeading id="research-topics-title" title="Research interests" />
        <ResearchInterestList />
        <Link href="/academic#research-topics-title" className="text-link mt-3 inline-flex min-h-11 items-center">More about my academic background</Link>
      </Section>}
      {selected.length > 0 && (
        <Section labelledBy="selected-work">
          <SectionHeading id="selected-work" title="Selected projects" />
          <EntryList>
            {selected.map(entry => <li key={entry.id}><WorkCard entry={entry} /></li>)}
          </EntryList>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <Link href="/projects" className="text-link inline-flex min-h-11 items-center">All projects</Link>
          </div>
        </Section>
      )}
    </PageLayout>
  );
}
