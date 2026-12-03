import type { ExpertiseEntry } from "@/lib/types";
import { content, projectReferenceHref } from "@/lib/content";
import { ResourceLinks } from "@/components/ui/ResourceLinks";

/** Capabilities with optional evidence, not subjective skill ratings. */
export default function SkillGroups({ entries }: { entries: ExpertiseEntry[] }) {
  return <ul className="skill-groups" role="list">
    {entries.map((entry, index) => {
      const links = (entry.relatedWork ?? []).flatMap(ref => content.projects.filter(project => project.id === ref.id).map(project => ({ label: project.title, href: projectReferenceHref(project) })));
      return <li key={`${entry.title}-${index}`} className="skill-group">
        <div className="skill-group__heading">
          <h3 className="entry-title">{entry.title}</h3>
          {entry.draft && <span className="meta-text">Draft</span>}
        </div>
        {entry.description && <p className="skill-group__description">{entry.description}</p>}
        {!!entry.items.length && <ul aria-label={`${entry.title} tools and methods`} className="skill-group__items" role="list">
          {entry.items.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}
        </ul>}
        <ResourceLinks links={links} label={`Related work: ${entry.title}`} variant="compact" />
      </li>;
    })}
  </ul>;
}
