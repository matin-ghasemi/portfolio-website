import { content } from "@/lib/content";
export default function ResearchInterestList() {
  return (
    <dl className="mt-3 divide-y divide-border border-y border-border">
      {content.interests.map(({ id, title, description, question, link }) => (
        <div key={id} className="grid min-w-0 gap-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-4">
          <dt className="font-medium">{title}</dt>
          <dd className="min-w-0 text-sm">
            <p>{description}</p>
            {question && <p>{question}</p>}
            {link && <a className="text-link" href={link.href}>{link.label}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
