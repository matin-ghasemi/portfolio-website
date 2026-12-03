import { content } from "@/lib/content";
import type { NavigationItem } from "@/lib/types";
import Link from "next/link";
import Container from "./Container";
import Navigation from "./Navigation";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const navigation: NavigationItem[] = [
    { label: "Home", href: "/", kind: "page" },
    { label: "Academic", href: "/academic", kind: "page" },
    { label: "Projects", href: "/projects", kind: "page" },
    { label: "Experience", href: "/experience", kind: "page" },
  ];
  if (content.profile.cvUrl) navigation.push({ label: content.profile.cvDraft ? "CV (sample)" : "CV", href: content.profile.cvUrl, kind: "document" });
  return (
    <header className="relative z-50 border-b border-border bg-background">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4">
          <Link href="/" className="site-brand inline-flex min-h-11 min-w-0 items-center wrap-anywhere">{content.profile.name}</Link>
          <div className="header-actions flex shrink-0 flex-row-reverse items-center gap-1 min-[56rem]:flex-row min-[56rem]:gap-3">
            <Navigation navigation={navigation} />
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
