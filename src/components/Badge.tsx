export default function Badge({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "accent";
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
        variant === "accent"
          ? "border-accent/40 bg-accent/10 text-accent"
          : "border-border bg-graphite text-ink-dim"
      }`}
    >
      {children}
    </span>
  );
}
