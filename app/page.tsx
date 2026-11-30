import WorkCard from "@/components/ui/WorkCard";
import EntryList from "@/components/ui/EntryList";
import { content, compareNewest } from "@/lib/content";
import Link from "next/link";
import PreviewNotice from "@/components/ui/PreviewNotice";
import Hero from "@/components/home/Hero";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Home() {
  const selected = [
    ...content.research.filter(entry => entry.selected).map(entry => ({ entry, collection: "research" as const })),
    ...content.projects.filter(entry => entry.selected).map(entry => ({ entry, collection: "projects" as const })),
  ].sort((a, b) => compareNewest(a.entry, b.entry));
  return (
    <PageLayout spacing="sections">
      <Hero />
      <Section labelledBy="overview-title">
        <SectionHeading id="overview-title" title="Interests and background" />
        {content.preview && <div className="mt-4"><PreviewNotice /></div>}
        <dl className={`mt-4 grid gap-5 border-y border-border py-5 ${content.interests.length ? "sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]" : "sm:grid-cols-2"}`}>
          {content.interests.length > 0 && <div><dt className="meta-text">Research interests</dt>
            <dd className="mt-1">{content.interests.map(interest => interest.title).join(" · ")}</dd></div>}
          <div><dt className="meta-text">Education</dt><dd className="mt-1">{content.profile.education}</dd></div>
          <div><dt className="meta-text">Current role</dt><dd className="mt-1">{content.profile.professionalRole}</dd></div>
        </dl>
        <div className="mt-3 flex flex-wrap gap-x-4">
          {content.interests.length > 0 && <Link href="/research#research-topics-title" className="text-link inline-flex min-h-11 items-center">Research interests</Link>}
          <Link href="/background" className="text-link inline-flex min-h-11 items-center">View my background</Link>
        </div>
      </Section>
      {selected.length > 0 && (
        <Section labelledBy="selected-work">
          <SectionHeading id="selected-work" title="Selected research and projects" />
          <EntryList>
            {selected.map(({ entry, collection }) => <li key={`${collection}/${entry.id}`}><WorkCard entry={entry} collection={collection} /></li>)}
          </EntryList>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <Link href="/research" className="text-link inline-flex min-h-11 items-center">All research</Link>
            <Link href="/projects" className="text-link inline-flex min-h-11 items-center">All projects</Link>
          </div>
        </Section>
      )}
    </PageLayout>
  );
}
