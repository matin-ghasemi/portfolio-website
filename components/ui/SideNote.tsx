import type { ReactNode } from "react";

export default function SideNote({ children }: { children: ReactNode }) {
  return <aside className="min-w-0 border-l-2 border-accent pl-3 meta-text">{children}</aside>;
}
