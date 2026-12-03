import Link from "next/link";
import { content } from "@/lib/content";
import Section from "@/components/layout/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function HomeResearchInterests() {
  if (!content.interests.length) return null;

  return (
    <Section labelledBy="research-topics-title" className="home-editorial-section">
      <SectionHeading id="research-topics-title" title="Research interests" />
      <dl className="home-interest-grid">
        {content.interests.map(({ id, title, description, question, link }) => (
          <div key={id} className="home-interest">
            <dt>{title}</dt>
            <dd>
              <p>{description}</p>
              {question && <p>{question}</p>}
              {link && <a className="text-link" href={link.href}>{link.label}</a>}
            </dd>
          </div>
        ))}
      </dl>
      <Link href="/academic#research-topics-title" className="home-section-link text-link">
        More about my academic background <span aria-hidden="true">→</span>
      </Link>
    </Section>
  );
}
