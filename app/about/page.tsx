import type { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";

export const metadata: Metadata = {
  title: "About",
  description: "Matin’s background in bioinformatics and motivation for doctoral research.",
};

export default function AboutPage() {
  return (
    <PageLayout>
      <div>
        <h1 className="font-serif text-4xl">About</h1>
        <p className="mt-6">I’m Matin, an AI engineer with a master’s degree in bioinformatics. When a model makes a prediction from biological data, I want to know what that prediction reveals about the system that produced it.</p>
        <p className="mt-4">I hope to pursue that question in doctoral research, drawing on my background in AI engineering and bioinformatics.</p>
        <Link className="mt-6 inline-block text-accent underline" href="/research">Explore my research interests</Link>
      </div>
    </PageLayout>
  );
}
