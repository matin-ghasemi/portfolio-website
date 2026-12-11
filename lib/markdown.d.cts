import type { InlineToken } from "./types";

export function parseInline(source: string, validateLink?: (value: string) => void): InlineToken[];
