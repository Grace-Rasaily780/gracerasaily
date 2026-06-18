import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
    twitter: { title: project.title, description: project.summary },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <Link
        href="/projects"
        className="font-mono text-sm text-ink-faint hover:text-accent transition-colors"
      >
        ← all projects
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>
        <Badge variant={project.hasRepo ? "accent" : "default"}>
          {project.hasRepo ? "open source" : "case study"}
        </Badge>
      </div>

      <p className="mt-6 text-base leading-7 text-ink-dim">
        {project.description}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded border border-border px-2 py-1 font-mono text-[11px] text-ink-faint"
          >
            {t}
          </span>
        ))}
      </div>

      {project.links?.github && (
        <div className="mt-10">
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-accent px-6 py-3 font-mono text-sm text-void transition-colors hover:bg-accent-dim"
          >
            view on github →
          </a>
        </div>
      )}
    </div>
  );
}
