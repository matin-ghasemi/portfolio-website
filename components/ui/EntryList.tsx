import type { ReactNode } from "react";

/** A single, full-width editorial list used by all dated/content entries. */
export default function EntryList({ children, id }: { children: ReactNode; id?: string }) {
  return <ul id={id} className="mt-4 min-w-0 divide-y divide-border border-y border-border wrap-anywhere">{children}</ul>;
}
