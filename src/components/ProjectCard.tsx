import Link from "next/link";
import type { Project } from "@/lib/data";
import Badge from "./Badge";

const statusLines = [
  "Status: works on my machine™",
  "Architecture: overengineered with love",
  "Technical debt: under active management",
];

function statusFor(slug: string) {
  const sum = slug.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return statusLines[sum % statusLines.length];
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col justify-between rounded-lg border border-border bg-charcoal p-6 transition-colors hover:border-accent/50"
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-ink group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <Badge variant={project.hasRepo ? "accent" : "default"}>
            {project.hasRepo ? "open source" : "case study"}
          </Badge>
        </div>
        <p className="text-sm text-ink-dim">{project.summary}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] text-ink-faint">
        {project.tech.map((t) => (
          <span key={t} className="rounded border border-border px-2 py-0.5">
            {t}
          </span>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] text-ink-faint/80">
        {statusFor(project.slug)}
      </p>
    </Link>
  );
}
