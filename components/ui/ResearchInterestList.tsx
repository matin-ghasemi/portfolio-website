import { content } from "@/lib/content";

/** Shared open editorial layout, on Home and Academic. */
export default function ResearchInterestList() {
  return (
    <dl className="interest-grid">
      {content.interests.map(({ id, title, description, question, link }) => (
        <div key={id} className="interest-item">
          <dt>{title}</dt>
          <dd>
            <p>{description}</p>
            {question && <p>{question}</p>}
            {link && <a className="text-link" href={link.href}>{link.label}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
