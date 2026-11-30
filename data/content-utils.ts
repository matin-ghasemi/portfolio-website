import type { WorkRecord } from "./models";

export function withDetailHref<T extends WorkRecord, C extends "research" | "projects">(
  entries: readonly T[], collection: C,
): (T & { detailHref?: `/${C}/${string}` })[] {
  return entries.map(entry => ({
    ...entry,
    detailHref: entry.article?.length ? `/${collection}/${entry.id}` as const : undefined,
  }));
}
