import type { ReactNode } from "react";
import Container from "./Container";

interface PageLayoutProps {
  children: ReactNode;
  width?: "site" | "reading";
  spacing?: "sections" | "subsections";
}

export default function PageLayout({
  children,
  width = "reading",
  spacing = "subsections",
}: PageLayoutProps) {
  return (
    <Container className="page-layout">
      <div
        className={`layout-stack layout-stack--${spacing}${width === "reading" ? " reading-width" : ""}`}
      >
        {children}
      </div>
    </Container>
  );
}
