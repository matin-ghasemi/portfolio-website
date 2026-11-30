import type { ReactNode } from "react";
import Container from "./Container";

interface PageLayoutProps {
  children: ReactNode;
  spacing?: "sections" | "subsections";
}

export default function PageLayout({
  children,
  spacing = "subsections",
}: PageLayoutProps) {
  return (
    <Container className="page-layout">
      <div
        className={`layout-stack layout-stack--${spacing}`}
      >
        {children}
      </div>
    </Container>
  );
}
