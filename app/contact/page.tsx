import type { Metadata } from "next";
import LegacyPage from "@/components/layout/LegacyPage";

export const metadata: Metadata = {
  title: "Contact",
  robots: { index: false, follow: true },
};

export default function LegacyContactPage() {
  return <LegacyPage title="Contact" message="My email and professional profiles are available on the homepage and in the footer. Academic profiles are on the Academic page." href="/#contact-title" label="Find my contact details" />;
}
