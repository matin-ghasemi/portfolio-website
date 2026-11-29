import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  labelledBy: string;
  className?: string;
}

export default function Section({ children, labelledBy, className = "" }: SectionProps) {
  return (
    <section aria-labelledby={labelledBy} className={`layout-section ${className}`.trim()}>
      {children}
    </section>
  );
}
