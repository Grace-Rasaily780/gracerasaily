import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/data";

const description = "Open-source projects and production case studies.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  openGraph: { title: "Projects", description },
  twitter: { title: "Projects", description },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <SectionHeading
        index="//"
        title="Projects"
        description="Open-source repos alongside production systems built for real organizations — ERPs, platforms, and internal tools."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
