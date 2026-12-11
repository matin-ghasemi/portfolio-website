import { content, displayPeriod } from "@/lib/content";
import HistoryList from "@/components/ui/HistoryList";
import PublicationList from "@/components/ui/PublicationList";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { parseInline } from "@/lib/markdown.cjs";
import { Inline } from "@/components/ui/ArticleBody";

function EntrySection({ title, entries, timeline = false }: { title: string; entries: typeof content.background.experience; timeline?: boolean }) {
  if (!entries.length) return null;
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-title";
  return <Section id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")} labelledBy={id}>
    <SectionHeading id={id} title={title} />
    <HistoryList entries={entries} timeline={timeline} professional={timeline} />
  </Section>;
}

function OtherActivitySection({ entries }: { entries: typeof content.background.otherActivities }) {
  if (!entries.length) return null;
  return <Section labelledBy="other-activity-title">
    <SectionHeading
      id="other-activity-title"
      title="Other activity"
      description="Additional activities and contributions outside the main career timeline."
    />
    <ul className="other-activity-list" role="list">
      {entries.map(entry => <li key={entry.id}>
        {displayPeriod(entry) && <span className="meta-text tabular-nums">{displayPeriod(entry)}</span>}
        <div className="other-activity-list__content">
          <span><Inline tokens={parseInline(entry.title)} /></span>
          {entry.description && <span><Inline tokens={parseInline(entry.description)} /></span>}
        </div>
      </li>)}
    </ul>
  </Section>;
}

const careerEntries = () => {
  const { background } = content;
  return [
    ...background.education.map(entry => ({ ...entry, isEducation: true })),
    ...background.experience,
  ].sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""));
};

export function HomeCareer() {
  return <EntrySection title="Career" entries={careerEntries()} timeline />;
}

export function HomePublications() {
  const { publications, profile } = content;
  if (!publications.length) return null;

  return <Section id="publications" labelledBy="publications-title">
    <SectionHeading id="publications-title" title="Publications" />
    <PublicationList publications={publications} ownName={profile.name} />
  </Section>;
}

export function HomeRemainingBackground() {
  const { background } = content;

  return <>
    <EntrySection title="Teaching experience" entries={background.teachingExperience} timeline />
    <OtherActivitySection entries={background.otherActivities} />
  </>;
}

export default function HomeBackground() {
  return <>
    <HomeCareer />
    <HomePublications />
    <HomeRemainingBackground />
  </>;
}
