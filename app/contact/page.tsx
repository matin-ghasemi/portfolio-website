import type { Metadata } from "next";
import LegacyPage from "@/components/layout/LegacyPage";

export const metadata: Metadata = {
  title: "Contact",
  robots: { index: false, follow: true },
};

export default function LegacyContactPage() {
  return <LegacyPage title="Contact" message="My email and academic and professional profiles are available on the homepage and in the footer." href="/#contact" label="Find my contact details" />;
}
