import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import ProjectList from "@/components/ui/ProjectList";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research and engineering project links from Matin Ghasemi.",
};

export default function ProjectsPage() {
  return (
    <PageLayout width="site">
      <div>
        <h1 className="font-serif text-4xl">Projects</h1>
        {projects.length > 0 ? (
          <ProjectList entries={projects} heading="h2" />
        ) : (
          <p className="mt-6"><a href={profile.social.github} className="text-accent underline">Browse my repositories on GitHub</a></p>
        )}
      </div>
    </PageLayout>
  );
}
