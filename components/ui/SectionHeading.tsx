
interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl"
      }
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
