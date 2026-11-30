import { content } from "@/lib/content";
import Link from "next/link";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function BackgroundSummary() {
  return (
    <Section labelledBy="background-title">
      <SectionHeading id="background-title" title="Education and experience" />
      <dl className="mt-6 grid gap-5 border-y border-border py-5 sm:grid-cols-2 sm:gap-8">
        <div className="min-w-0">
          <dt className="meta-text">Education</dt>
          <dd className="mt-1 entry-title">{content.profile.education}</dd>
        </div>
        <div className="min-w-0">
          <dt className="meta-text">Professional background</dt>
          <dd className="mt-1 entry-title">{content.profile.professionalRole}</dd>
        </div>
      </dl>
      <Link href="/background" className="text-link mt-2 inline-flex min-h-11 items-center">
        Education and professional background
      </Link>
    </Section>
  );
}
