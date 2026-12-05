import ProjectCollection from "@/components/ui/ProjectCollection";
import { content } from "@/lib/content";
import PageLayout from "@/components/layout/PageLayout";
import PageHeading from "@/components/ui/PageHeading";
import { ResourceLinks } from "@/components/ui/ResourceLinks";

export default function ProjectsPage() {
  return (
    <PageLayout>
      <div className="projects-collection">
        <div className="page-introduction">
          <PageHeading {...content.pages.projects} />
          {content.profile.social.github && <ResourceLinks links={[{ label: "GitHub", href: content.profile.social.github }]} variant="compact" label="More projects and source code" />}
        </div>
        {content.projects.length > 0 ? (
          <ProjectCollection entries={content.projects} layout="horizontal" filter />
        ) : <p className="meta-text">No projects published yet.</p>}
      </div>
    </PageLayout>
  );
}
