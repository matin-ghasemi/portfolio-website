import type { ReactNode } from "react";

/** A single, full-width editorial list used by all dated/content entries. */
export default function EntryList({ children }: { children: ReactNode }) {
  return <ul className="min-w-0 divide-y divide-border border-t border-border wrap-anywhere">{children}</ul>;
}
