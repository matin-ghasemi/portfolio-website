import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchInterestList from "@/components/ui/ResearchInterestList";

export default function ResearchInterests() {
  return (
    <Section labelledBy="research-interests-title">
      <SectionHeading id="research-interests-title" title="Research interests" />
      <ResearchInterestList />
    </Section>
  );
}
