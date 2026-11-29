import { researchInterests } from "@/data/research";

export default function ResearchInterestList() {
  return (
    <dl className="research-interest-list mt-6 divide-y divide-border border-y border-border">
      {researchInterests.map(({ id, title, description, question, link }) => (
        <div key={id} className="research-interest-row py-5">
          <dt className="entry-title">{title}</dt>
          <dd className="min-w-0 space-y-2">
            <p>{description}</p>
            {question && <p>{question}</p>}
            {link && <a className="text-link" href={link.href}>{link.label}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
