import WorkCard from "@/components/ui/WorkCard";
import ProjectFilter from "@/components/ui/ProjectFilter";
import { content } from "@/lib/content";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import PageHeading from "@/components/ui/PageHeading";
import SideNote from "@/components/ui/SideNote";

export const metadata: Metadata = {
  title: content.pages.projects.title,
  description: content.pages.projects.description,
};

export default function ProjectsPage() {
  const cards = content.projects.map(entry => ({ id: entry.id, tags: entry.tags ?? [], card: <WorkCard entry={entry} collection="projects" heading="h2" /> }));
  return (
    <PageLayout spacing="sections">
      <div className="space-y-4">
        <PageHeading {...content.pages.projects} />
        {content.profile.social.github && <SideNote><p>More implementations, experiments and source code are available on <a href={content.profile.social.github} className="text-link">GitHub</a>.</p></SideNote>}
      </div>
      {cards.length > 0 ? <ProjectFilter cards={cards} /> : <p>No projects published yet.</p>}
    </PageLayout>
  );
}
