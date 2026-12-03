import type { Metadata } from "next";
import LegacyPage from "@/components/layout/LegacyPage";

export const metadata: Metadata = { title: "Research", robots: { index: false, follow: true } };

export default function LegacyResearchPage() {
  return <LegacyPage title="Research" message="My academic background, publications and research interests are now on Academic. Research projects are part of Projects." href="/academic" label="Go to Academic" />;
}
