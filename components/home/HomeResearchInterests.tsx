import { content } from "@/lib/content";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchInterestList from "@/components/ui/ResearchInterestList";

export default function HomeResearchInterests() {
  if (!content.profile.researchInterests.length) return null;
  return (
    <Section labelledBy="research-interests-title" className="research-interests-section">
      <SectionHeading
        id="research-interests-title"
        title="Research Interests"
        description={content.profile.researchInterestsDescription}
      />
      <ResearchInterestList />
    </Section>
  );
}
