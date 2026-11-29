
import {
  BrainCircuit,
  Dna,
  Database,
} from "lucide-react";

import type { ResearchInterest } from "@/data/research";

interface ResearchInterestCardProps {
  interest: ResearchInterest;
}

const iconMap = {
  brain: BrainCircuit,
  dna: Dna,
  database: Database,
};

export default function ResearchInterestCard({
  interest,
}: ResearchInterestCardProps) {
  const Icon = iconMap[interest.icon];

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent/40 sm:p-6">

      {/* Research icon */}
      <div className="flex size-12 items-center justify-center rounded-xl bg-accent-subtle text-accent">
        <Icon
          size={24}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>

      {/* Research title */}
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
        {interest.title}
      </h3>

      {/* Research description */}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
        {interest.description}
      </p>

      {/* Research keywords */}
      <ul className="mt-5 flex flex-wrap gap-2">
        {interest.keywords.map((keyword) => (
          <li
            key={keyword}
            className="rounded-md bg-surface px-3 py-1.5 text-xs font-medium text-accent"
          >
            {keyword}
          </li>
        ))}
      </ul>

    </article>
  );
}
