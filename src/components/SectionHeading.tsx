export default function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 flex items-start gap-4">
      <span className="font-mono text-sm text-accent">{index}</span>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 max-w-xl text-sm text-ink-dim">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
