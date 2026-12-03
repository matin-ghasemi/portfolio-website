import Link from "next/link";
import PageLayout from "./PageLayout";

export default function LegacyPage({ title, message, href, label }: {
  title: string; message: string; href: string; label: string;
}) {
  return (
    <PageLayout>
      <div className="page-introduction">
        <h1 className="page-title">{title}</h1>
        <p className="lead-text">{message}</p>
        <Link href={href} className="inline-flex min-h-11 items-center text-link">{label}</Link>
      </div>
    </PageLayout>
  );
}
