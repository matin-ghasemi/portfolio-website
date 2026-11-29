import type { Metadata } from "next";
import LegacyPage from "@/components/layout/LegacyPage";

export const metadata: Metadata = {
  title: "Experience",
  robots: { index: false, follow: true },
};

export default function LegacyExperiencePage() {
  return <LegacyPage title="Experience" message="My education and professional experience are now together on the Background page." href="/background" label="View academic and professional background" />;
}
