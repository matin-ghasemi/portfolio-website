import type { Content, DatedRecord } from "./types";

export function loadContent(root: string): Content;
export function compareNewest(a: DatedRecord, b: DatedRecord): number;
export function displayPeriod(entry: DatedRecord): string | number | undefined;
