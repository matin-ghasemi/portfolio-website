import { content } from "@/lib/content";
import type { BackgroundEntry } from "@/lib/types";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import BackgroundList, { BackgroundRow } from "@/components/ui/BackgroundList";
import SideNote from "@/components/ui/SideNote";
import ProfileLinks from "@/components/ui/ProfileLinks";
import ExpandableList from "@/components/ui/ExpandableList";

export const metadata: Metadata = {
  title: content.pages.background.title,
  description: content.pages.background.description,
};

function EntrySection({ title, entries, recent = false }: { title: string; entries: BackgroundEntry[]; recent?: boolean }) {
  if (!entries.length) return null;
  const initial = recent ? entries.slice(0, 3) : entries.filter(entry => entry.selected);
  const rest = recent ? entries.slice(3) : entries.filter(entry => !entry.selected);
  const id = title.toLowerCase() + "-title";
  return <Section labelledBy={id}>
    <SectionHeading id={id} title={title} />
    <ExpandableList title={title.toLowerCase()} initial={initial.map(entry => ({ id: entry.id, row: <BackgroundRow entry={entry} /> }))} remaining={rest.map(entry => ({ id: entry.id, row: <BackgroundRow entry={entry} /> }))} />
  </Section>;
}

export default function BackgroundPage() {
  const { education, experience, skills, awards, certifications } = content.background;
  return <PageLayout spacing="sections">
    <div className="space-y-4">
      <PageHeading {...content.pages.background} />
      {content.profile.cvUrl && <SideNote>
        <p>For a downloadable overview of my academic and professional background, see my CV.</p>
        <ProfileLinks scope="cv" />
      </SideNote>}
    </div>
    {skills.length > 0 && <Section labelledBy="skills-title">
      <SectionHeading id="skills-title" title="Skills" />
      <dl className="mt-4 divide-y divide-border border-y border-border">
        {skills.map(({ title, items, draft }) => <div key={title} className="grid gap-1 py-3 sm:grid-cols-[1fr_2fr]">
          <dt className="font-medium">{title}{draft && <span className="meta-text ml-2">· Draft</span>}</dt><dd>{items.join(" · ")}</dd>
        </div>)}
      </dl>
    </Section>}
    {education.length > 0 && <Section labelledBy="education-title">
      <SectionHeading id="education-title" title="Education" />
      <BackgroundList entries={education} />
    </Section>}
    <EntrySection title="Experience" entries={experience} recent />
    <EntrySection title="Awards" entries={awards} />
    <EntrySection title="Certifications" entries={certifications} />
  </PageLayout>;
}
