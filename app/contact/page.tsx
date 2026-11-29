import ProfileLinks from "@/components/ui/ProfileLinks";
import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Matin Ghasemi by email or find his academic and professional profiles.",
};

export default function ContactPage() {
  return (
    <PageLayout>
      <div>
        <h1 className="page-title">Contact</h1>
        <p className="mt-6">For questions about my research interests or engineering work, email me at <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      </div>
      <Section labelledBy="contact-profiles-title">
        <SectionHeading id="contact-profiles-title" title="Academic and professional profiles" />
        <ProfileLinks scope="profiles" variant="list" className="mt-3" />
      </Section>
    </PageLayout>
  );
}
