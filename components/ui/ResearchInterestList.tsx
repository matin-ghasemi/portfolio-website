import { content } from "@/lib/content";

export default function ResearchInterestList() {
  return (
    <dl className="interest-grid">
      {content.profile.researchInterests.map(({ id, title, description }, index) => {
        return <div key={id} className="interest-item">
          <dt className="interest-item__title">
            <span className="interest-item__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>{title}</span>
          </dt>
          <dd>
            <p>{description}</p>
          </dd>
        </div>;
      })}
    </dl>
  );
}
