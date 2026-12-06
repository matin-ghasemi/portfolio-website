import { content } from "@/lib/content";
import { Stack } from "@/components/ui/EntryMeta";
import { BrainCircuit, Dna, Stethoscope } from "lucide-react";

const interestIcons = {
  "ai-for-biology": BrainCircuit,
  "computational-biology": Dna,
  bioinformatics: Stethoscope,
};

/** Shared open editorial layout, on Home and Academic. */
export default function ResearchInterestList() {
  return (
    <dl className="interest-grid">
      {content.interests.map(({ id, title, description, tags, question, link }) => (
        <div key={id} className="interest-item">
          <dt className="interest-item__title">
            {(() => {
              const Icon = interestIcons[id as keyof typeof interestIcons];
              return Icon ? <Icon aria-hidden="true" size={20} strokeWidth={1.7} /> : null;
            })()}
            <span>{title}</span>
          </dt>
          <dd>
            <p>{description}</p>
            <Stack tags={tags} />
            {question && <p>{question}</p>}
            {link && <a className="text-link" href={link.href}>{link.label}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
