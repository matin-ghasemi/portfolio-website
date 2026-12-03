import Link from "next/link";
import { content } from "@/lib/content";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchInterestList from "@/components/ui/ResearchInterestList";

export default function HomeResearchInterests() {
  if (!content.interests.length) return null;

  return (
    <Section labelledBy="research-topics-title">
      <div className="home-section-heading home-section-heading--interests">
        <SectionHeading id="research-topics-title" title="Research interests" />
        <Link href="/academic#research-topics-title" className="home-section-link text-link" aria-label="More about my academic background">
          <span className="hidden min-[48rem]:inline">More about my academic background</span>
          <span className="min-[48rem]:hidden">More</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ResearchInterestList />
    </Section>
  );
}
