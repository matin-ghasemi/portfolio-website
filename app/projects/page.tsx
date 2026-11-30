import WorkList from "@/components/ui/WorkList";
import { content } from "@/lib/content";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import PageHeading from "@/components/ui/PageHeading";
import PreviewNotice from "@/components/ui/PreviewNotice";

export const metadata: Metadata = {
  title: content.pages.projects.title,
  description: content.pages.projects.description,
};

export default function ProjectsPage() {
  return (
    <PageLayout spacing="sections">
      <div className="space-y-4">
        <PageHeading {...content.pages.projects} />
        <PreviewNotice />
      </div>
      {content.projects.length > 0 && <WorkList collection="projects" entries={content.projects} heading="h2" />}
      {content.profile.social.github && <p><a href={content.profile.social.github} className="text-link">Browse my repositories on GitHub</a></p>}
    </PageLayout>
  );
}
