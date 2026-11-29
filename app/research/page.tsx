import Container from "@/components/layout/Container";
import { profile } from "@/data/profile";

export default function ResearchPage() {
  return (
    <section>
      <Container className="py-12 sm:py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight">Research</h1>
          <h2 className="mt-10 text-2xl font-semibold">Research interests</h2>
          <p className="mt-3 leading-relaxed text-muted">
            I’m interested in a question at the heart of computational biology:
            what can a machine learning model tell us about the biological
            system that produced its data? This is the direction I want to
            explore in my doctoral work.
          </p>
          <h2 className="mt-10 text-2xl font-semibold">Academic profiles</h2>
          <div className="mt-3 flex flex-wrap gap-6 text-accent">
            <a className="underline underline-offset-4" href={profile.social.googleScholar}>Google Scholar</a>
            <a className="underline underline-offset-4" href={profile.social.orcid}>ORCID</a>
          </div>
        </div>
      </Container>
    </section>
  );
}
