import type { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";

export const metadata: Metadata = { title: "Background", robots: { index: false, follow: true } };

export default function LegacyBackgroundPage() {
  return <PageLayout><div className="space-y-4">
    <h1 className="page-title">Background</h1>
    <p className="lead-text">My academic and professional background now have separate pages.</p>
    <p><Link href="/academic" className="text-link inline-flex min-h-11 items-center">Academic background and education</Link></p>
    <p><Link href="/experience" className="text-link inline-flex min-h-11 items-center">Professional experience and skills</Link></p>
  </div></PageLayout>;
}
