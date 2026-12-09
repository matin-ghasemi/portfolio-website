import ProjectCollection from "@/components/ui/ProjectCollection";
import { content } from "@/lib/content";
import PageLayout from "@/components/layout/PageLayout";
import PageHeading from "@/components/ui/PageHeading";

export default function ProjectsPage() {
  return (
    <PageLayout>
      <div className="projects-collection">
        <div className="page-introduction">
          <PageHeading {...content.pages.projects} />
        </div>
        {content.projects.length > 0 ? (
          <ProjectCollection entries={content.projects} layout="home" filter />
        ) : <p className="meta-text">No projects published yet.</p>}
      </div>
    </PageLayout>
  );
}
