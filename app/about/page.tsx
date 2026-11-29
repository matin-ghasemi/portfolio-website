import type { Metadata } from "next";
import LegacyPage from "@/components/layout/LegacyPage";

export const metadata: Metadata = {
  title: "About",
  robots: { index: false, follow: true },
};

export default function LegacyAboutPage() {
  return <LegacyPage title="About" message="My biography and research motivation are now part of the homepage." href="/#intro-title" label="Go to my introduction" />;
}
