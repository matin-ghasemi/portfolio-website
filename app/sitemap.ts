import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { siteOrigin } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  const paths = ["/", "/academic/", "/projects/", "/experience/"];
  for (const project of content.projects) {
    if (project.article) paths.push(`/projects/${project.id}/`);
  }
  return paths.map(path => ({ url: new URL(path, siteOrigin).href }));
}
