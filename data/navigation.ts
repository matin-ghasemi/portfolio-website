import { profile } from "./profile";

export type NavigationItem = { label: string; href: string; kind: "page" | "document" };

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/", kind: "page" },
  { label: "Research", href: "/research", kind: "page" },
  { label: "Projects", href: "/projects", kind: "page" },
  { label: "Background", href: "/background", kind: "page" },
];

// Do not advertise a missing CV or send it through Next.js page routing.
if (profile.cvUrl) {
  navigation.push({ label: "CV", href: profile.cvUrl, kind: "document" });
}
