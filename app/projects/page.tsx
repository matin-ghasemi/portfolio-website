import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import ProjectList from "@/components/ui/ProjectList";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Technical and engineering project links from Matin Ghasemi.",
};

export default function ProjectsPage() {
  return (
    <PageLayout width="site">
      <div>
        <h1 className="page-title">Projects</h1>
        {projects.length > 0 ? (
          <ProjectList entries={projects} heading="h2" />
        ) : profile.social.github ? (
          <p className="mt-6"><a href={profile.social.github} className="text-link">Browse my repositories on GitHub</a></p>
        ) : null}
      </div>
    </PageLayout>
  );
}
