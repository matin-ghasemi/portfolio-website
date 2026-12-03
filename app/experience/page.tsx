import { content } from "@/lib/content";
import type { BackgroundEntry } from "@/lib/types";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import { BackgroundRow } from "@/components/ui/BackgroundList";
import SideNote from "@/components/ui/SideNote";
import ProfileLinks from "@/components/ui/ProfileLinks";
import ExpandableList from "@/components/ui/ExpandableList";

export const metadata: Metadata = {
  title: content.pages.experience.title,
  description: content.pages.experience.description,
};

function EntrySection({ title, entries, recent = false }: { title: string; entries: BackgroundEntry[]; recent?: boolean }) {
  if (!entries.length) return null;
  const featured = entries.filter(entry => entry.selected);
  const initial = recent || !featured.length ? entries.slice(0, 3) : featured;
  const rest = entries.filter(entry => !initial.includes(entry));
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-title";
  return <Section labelledBy={id}>
    <SectionHeading id={id} title={title} />
    <ExpandableList title={title.toLowerCase()} initial={initial.map(entry => ({ id: entry.id, row: <BackgroundRow entry={entry} /> }))} remaining={rest.map(entry => ({ id: entry.id, row: <BackgroundRow entry={entry} /> }))} />
  </Section>;
}

export default function ExperiencePage() {
  const { experience, skills, awards, certifications } = content.background;
  return <PageLayout spacing="sections">
    <div className="page-introduction">
      <PageHeading {...content.pages.experience} />
      {content.profile.cvUrl && <SideNote>
        <p>For a downloadable overview of my academic and professional background, see my CV.</p>
        <ProfileLinks scope="cv" />
      </SideNote>}
    </div>
    <EntrySection title="Professional experience" entries={experience.filter(entry => entry.type?.toLowerCase() === "professional")} recent />
    {skills.length > 0 && <Section labelledBy="skills-title">
      <SectionHeading id="skills-title" title="Technical skills" />
      <dl className="divide-y divide-border border-t border-border">
        {skills.map(({ title, items, draft }) => <div key={title} className="grid gap-1 py-3 sm:grid-cols-[1fr_2fr]">
          <dt className="font-medium">{title}{draft && <span className="meta-text ml-2">· Draft</span>}</dt><dd>{items.join(" · ")}</dd>
        </div>)}
      </dl>
    </Section>}
    <EntrySection title="Certifications & professional development" entries={certifications.filter(entry => entry.scope !== "academic")} />
    <EntrySection title="Teaching, volunteering & other experience" entries={experience.filter(entry => entry.type?.toLowerCase() !== "professional")} recent />
    <EntrySection title="Awards" entries={awards.filter(entry => entry.scope !== "academic")} />
  </PageLayout>;
}
