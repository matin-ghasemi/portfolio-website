import "server-only";
import { loadContent } from "./read-content.cjs";
export { compareNewest, displayPeriod } from "./read-content.cjs";
import type { WorkCollection, WorkRecord } from "./types";

// Content is read on the server at development/build time; no generated data copy.
export const content = loadContent(process.cwd());

export function workHref(entry: WorkRecord, collection: WorkCollection) {
  return entry.article?.length ? `/${collection}/${entry.id}` : undefined;
}
