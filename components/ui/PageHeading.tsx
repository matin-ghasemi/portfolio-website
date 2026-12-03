export default function PageHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="page-introduction">
      <h1 className="page-title">{title}</h1>
      {description && <p className="lead-text">{description}</p>}
    </div>
  );
}
