import ProjectCollection from "@/components/ui/ProjectCollection";
import { content } from "@/lib/content";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import PageHeading from "@/components/ui/PageHeading";
import PreviewNotice from "@/components/ui/PreviewNotice";
import { ResourceLinks } from "@/components/ui/ResourceLinks";

export const metadata: Metadata = {
  title: content.pages.projects.title,
  description: content.pages.projects.description,
};

export default function ProjectsPage() {
  return (
    <PageLayout spacing="sections">
      <div className="page-introduction">
        <PageHeading {...content.pages.projects} />
        {content.profile.social.github && <ResourceLinks links={[{ label: "GitHub", href: content.profile.social.github }]} variant="compact" label="More projects and source code" />}
      </div>
      {content.projects.length > 0 ? (
        <div className="projects-collection">
          {content.projects.some(entry => entry.draft) && <PreviewNotice />}
          <ProjectCollection entries={content.projects} layout="horizontal" filter />
        </div>
      ) : <p className="meta-text">No projects published yet.</p>}
    </PageLayout>
  );
}
