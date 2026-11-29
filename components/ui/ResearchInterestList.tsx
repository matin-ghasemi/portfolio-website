import { researchInterests } from "@/data/research";

export default function ResearchInterestList() {
  return (
    <dl className="@container mt-6 divide-y divide-border border-y border-border">
      {researchInterests.map(({ id, title, description, question, link }) => (
        <div key={id} className="grid min-w-0 grid-cols-1 gap-2 py-5 @min-[44rem]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @min-[44rem]:gap-8">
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
