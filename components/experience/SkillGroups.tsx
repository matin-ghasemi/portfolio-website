import type { ExpertiseEntry } from "@/lib/types";
import { content, projectReferenceHref } from "@/lib/content";
import { Stack } from "@/components/ui/EntryMeta";
import { ResourceLinks } from "@/components/ui/ResourceLinks";

/** Capabilities with optional evidence, not subjective skill ratings. */
export default function SkillGroups({ entries }: { entries: ExpertiseEntry[] }) {
  return <ul className="skill-groups m-0 grid min-w-0 list-none grid-cols-1 gap-6 p-0 md:grid-cols-2" role="list">
    {entries.map((entry, index) => {
      const links = (entry.relatedWork ?? []).flatMap(ref => content.projects.filter(project => project.id === ref.id).map(project => ({ label: project.title, href: projectReferenceHref(project) })));
      return <li key={`${entry.title}-${index}`} className="interest-item skill-group grid min-w-0 content-start gap-2 wrap-anywhere">
        <div className="skill-group__heading flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h3 className="skill-group__title font-sans text-base leading-snug font-semibold">{entry.title}</h3>
          {entry.draft && <span className="meta-text">Draft</span>}
        </div>
        {entry.description && <p className="skill-group__description text-sm text-muted">{entry.description}</p>}
        <Stack tags={entry.items} showLabel={false} className="skill-group__items" />
        <ResourceLinks links={links} label={`Related work: ${entry.title}`} variant="compact" />
      </li>;
    })}
  </ul>;
}
