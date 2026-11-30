import BackgroundList from "@/components/ui/BackgroundList";
import WorkCard from "@/components/ui/WorkCard";
import EntryList from "@/components/ui/EntryList";
import { content, workHref } from "@/lib/content";
import type { Metadata } from "next";
import ResearchInterestList from "@/components/ui/ResearchInterestList";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHeading from "@/components/ui/PageHeading";
import SideNote from "@/components/ui/SideNote";
import ProfileLinks from "@/components/ui/ProfileLinks";
import PublicationList from "@/components/ui/PublicationList";

export const metadata: Metadata = {
  title: content.pages.research.title,
  description: content.pages.research.description,
};

export default function ResearchPage() {
  const roles = content.background.researchExperience.map(role => ({
    ...role,
    relatedLinks: (role.relatedWork ?? []).flatMap(ref => {
      const work = content[ref.collection].find(entry => entry.id === ref.id);
      return work ? [{ label: work.title, href: workHref(work, ref.collection) ?? `/${ref.collection}#${ref.collection}-${ref.id}` }] : [];
    }),
  }));
  const social = content.profile.social;
  return (
    <PageLayout spacing="sections">
      <div className="space-y-4">
        <PageHeading {...content.pages.research} />
        {(social.googleScholar || social.orcid) && <SideNote>
          <p>Find my academic profiles and publication records here.</p>
          <ProfileLinks scope="academic" />
        </SideNote>}
      </div>
      {content.interests.length > 0 && <Section labelledBy="research-topics-title">
        <SectionHeading id="research-topics-title" title="Research interests" />
        <ResearchInterestList />
      </Section>}
      {content.publications.length > 0 && <Section labelledBy="publications-title">
        <SectionHeading id="publications-title" title="Publications" />
        <PublicationList publications={content.publications} ownName={content.profile.name} />
      </Section>}
      {roles.length > 0 && <Section labelledBy="research-experience-title">
        <SectionHeading id="research-experience-title" title="Research experience" description="Research positions, collaborations and contributions within academic groups." />
        <BackgroundList entries={roles} />
      </Section>}
      {content.research.length > 0 && <Section labelledBy="research-work-title">
        <SectionHeading id="research-work-title" title="Research work" description="Thesis research and individual scientific investigations." />
        <EntryList>{content.research.map(entry => <li key={entry.id}><WorkCard entry={entry} collection="research" /></li>)}</EntryList>
      </Section>}
    </PageLayout>
  );
}
