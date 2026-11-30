export default function PageHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="min-w-0 space-y-4">
      <h1 className="page-title">{title}</h1>
      {description && <p className="lead-text">{description}</p>}
    </div>
  );
}
