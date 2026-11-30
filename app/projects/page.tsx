import { content } from "@/data/content";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import PageHeading from "@/components/ui/PageHeading";
import ProjectList from "@/components/ui/ProjectList";
import PreviewNotice from "@/components/ui/PreviewNotice";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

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
      {projects.length > 0 && <ProjectList entries={projects} heading="h2" />}
      {profile.social.github && <p><a href={profile.social.github} className="text-link">Browse my repositories on GitHub</a></p>}
    </PageLayout>
  );
}
