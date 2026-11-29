
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ResearchInterestCard from "@/components/ui/ResearchInterestCard";

import { researchInterests } from "@/data/research";

export default function ResearchInterests() {
  return (
    <section
      aria-labelledby="research-interests-title"
      className="bg-background"
    >
      <Container className="py-12 sm:py-16 lg:py-20">

        {/* Section heading */}
        <SectionHeading
          id="research-interests-title"
          title="Research Interests"
          description="My interests lie at the intersection of artificial intelligence, computational biology, and bioinformatics."
        />

        {/* Research interests grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-3">

          {researchInterests.map((interest) => (
            <ResearchInterestCard
              key={interest.id}
              interest={interest}
            />
          ))}

        </div>

        {/* Research page link */}
        <div className="mt-6 sm:mt-8">
          <Link
            href="/research"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-accent transition-colors hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Explore my research

            <ArrowRight
              size={18}
              aria-hidden="true"
            />
          </Link>
        </div>

      </Container>
    </section>
  );
}
