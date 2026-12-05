import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import ProjectsIndex from "@/components/ui/ProjectsIndex";
import WorkDetail from "@/components/ui/WorkDetail";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...content.projects.filter(entry => entry.article).map(entry => ({ slug: [entry.id] }))];
}

function getArticle(slug: string[]) {
  const entry = content.projects.find(project => project.id === slug.join("/") && project.article);
  return entry ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!slug?.length) return content.pages.projects;
  const entry = getArticle(slug);
  return { title: entry.title, description: entry.summary };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return slug?.length ? <WorkDetail entry={getArticle(slug)} /> : <ProjectsIndex />;
}
