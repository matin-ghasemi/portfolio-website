interface SectionHeadingProps {
  id: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 id={id} className="section-title">{title}</h2>
      {description && <p className="text-muted">{description}</p>}
    </div>
  );
}
