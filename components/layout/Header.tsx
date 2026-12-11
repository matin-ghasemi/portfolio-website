import { content } from "@/lib/content";
import type { NavigationItem } from "@/lib/types";
import Container from "./Container";
import Navigation from "./Navigation";

export default function Header() {
  const navigation: NavigationItem[] = [
    { label: "ABOUT", href: "/#intro-title", kind: "page" },
    { label: "CAREER", href: "/#career-title", kind: "page" },
    { label: "PUBLICATIONS", href: "/#publications-title", kind: "page" },
    { label: "PROJECTS", href: "/#selected-work", kind: "page" },
  ];
  if (content.profile.cvUrl) navigation.push({ label: "CV", href: content.profile.cvUrl, kind: "document" });
  return (
    <header className="relative z-50 border-b border-border bg-background">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4">
          <a href="/" className="site-brand inline-flex min-h-11 min-w-0 items-center wrap-anywhere">{content.profile.name}</a>
          <Navigation navigation={navigation} />
        </div>
      </Container>
    </header>
  );
}
