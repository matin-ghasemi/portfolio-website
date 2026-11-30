import { content } from "./content";
import type { ProjectRecord } from "./models";
import { withDetailHref } from "./content-utils";
export type Project = ProjectRecord & { detailHref?: `/projects/${string}` };
export const projects: Project[] = withDetailHref(content.projects, "projects");
export const featuredProjects = projects.filter(entry => entry.selected);
