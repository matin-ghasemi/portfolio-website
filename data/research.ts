import { content } from "./content";
import type { ResearchRecord } from "./models";
import { withDetailHref } from "./content-utils";
export type ResearchWork = ResearchRecord & { detailHref?: `/research/${string}` };
export const researchInterests = content.interests;
export const researchWork: ResearchWork[] = withDetailHref(content.research, "research");
export const featuredResearch = researchWork.filter(entry => entry.selected);
