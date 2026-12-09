import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function HomeResearchInterests() {
  return (
    <Section labelledBy="research-interests-title" className="research-interests-section">
      <SectionHeading
        id="research-interests-title"
        title="Research Interests"
        description="I use machine learning to study biological systems, connect complex data, and support more precise healthcare research."
      />
    </Section>
  );
}
