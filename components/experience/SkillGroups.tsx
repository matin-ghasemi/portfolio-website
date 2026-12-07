import type { ExpertiseEntry } from "@/lib/types";
import { content, projectReferenceHref } from "@/lib/content";
import { Stack } from "@/components/ui/EntryMeta";
import { ResourceLinks } from "@/components/ui/ResourceLinks";
import { BrainCircuit, ChartNoAxesCombined, Code2, Dna } from "lucide-react";

const skillIcons = {
  "Machine Learning & AI": BrainCircuit,
  "Bioinformatics & Biomedical Data": Dna,
  "Data Science & Statistics": ChartNoAxesCombined,
  "Programming & Development": Code2,
};

/** Capabilities with optional evidence, not subjective skill ratings. */
export default function SkillGroups({ entries }: { entries: ExpertiseEntry[] }) {
  return <ul className="skill-groups m-0 grid min-w-0 list-none grid-cols-1 gap-6 p-0 md:grid-cols-2" role="list">
    {entries.map((entry, index) => {
      const links = (entry.relatedProjectIds ?? []).flatMap(id => content.projects.filter(project => project.id === id).map(project => ({ label: project.title, href: projectReferenceHref(project) })));
      const Icon = skillIcons[entry.title as keyof typeof skillIcons];
      return <li key={`${entry.title}-${index}`} className="interest-item skill-group grid min-w-0 content-start gap-2 wrap-anywhere">
        <div className="skill-group__heading flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {Icon && <Icon aria-hidden="true" size={20} strokeWidth={1.7} />}
          <h3 className="skill-group__title font-sans text-base leading-snug font-semibold">{entry.title}</h3>
        </div>
        {entry.description && <p className="skill-group__description text-sm text-muted">{entry.description}</p>}
        <Stack tags={entry.items} className="skill-group__items" />
        <ResourceLinks links={links} label={`Related work: ${entry.title}`} />
      </li>;
    })}
  </ul>;
}
