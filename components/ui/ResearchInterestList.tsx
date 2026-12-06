import { content } from "@/lib/content";
import { Stack } from "@/components/ui/EntryMeta";

/** Shared open editorial layout, on Home and Academic. */
export default function ResearchInterestList() {
  return (
    <dl className="interest-grid">
      {content.interests.map(({ id, title, description, tags, question, link }) => (
        <div key={id} className="interest-item">
          <dt>{title}</dt>
          <dd>
            <p>{description}</p>
            <Stack tags={tags} />
            {question && <p>{question}</p>}
            {link && <a className="text-link" href={link.href}>{link.label}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
