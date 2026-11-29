import { researchInterests } from "@/data/research";

export default function ResearchInterestList() {
  return (
    <dl className="research-interest-list mt-6 divide-y divide-border border-y border-border">
      {researchInterests.map(({ id, title, description, question, link }) => (
        <div key={id} className="research-interest-row py-5">
          <dt className="font-serif text-xl font-medium">{title}</dt>
          <dd className="min-w-0 space-y-2 leading-relaxed text-muted">
            <p>{description}</p>
            {question && <p>{question}</p>}
            {link && <a className="text-accent underline" href={link.href}>{link.label}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
