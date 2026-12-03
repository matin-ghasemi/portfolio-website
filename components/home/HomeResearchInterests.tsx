import Link from "next/link";
import { content } from "@/lib/content";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchInterestList from "@/components/ui/ResearchInterestList";

export default function HomeResearchInterests() {
  if (!content.interests.length) return null;

  return (
    <Section labelledBy="research-topics-title">
      <SectionHeading id="research-topics-title" title="Research interests" />
      <ResearchInterestList />
      <Link href="/academic#research-topics-title" className="home-section-link text-link">
        More about my academic background <span aria-hidden="true">→</span>
      </Link>
    </Section>
  );
}
