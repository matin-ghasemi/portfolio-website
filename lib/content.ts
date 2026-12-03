import "server-only";
import { loadContent } from "./read-content.cjs";
export { compareNewest, displayPeriod } from "./read-content.cjs";
import type { WorkRecord } from "./types";

// Content is read on the server at development/build time; no generated data copy.
export const content = loadContent(process.cwd());

export function workHref(entry: WorkRecord) {
  return entry.article?.length ? `/projects/${entry.id}` : undefined;
}

export function projectReferenceHref(entry: WorkRecord) {
  return workHref(entry) ?? `/projects#projects-${entry.id}`;
}

export function projectResources(entry: WorkRecord) {
  const publicationLinks = content.publications
    .filter(publication => publication.relatedProjectId === entry.id)
    .map(publication => ({ label: `Publication: ${publication.title}${publication.draft ? " (draft)" : ""}`, href: `/academic#publication-${publication.id}` }));
  return [...(entry.links ?? []), ...publicationLinks];
}
