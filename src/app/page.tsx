import Link from "next/link";
import BootSequence from "@/components/BootSequence";
import GithubStats from "@/components/GithubStats";
import LinuxCard from "@/components/LinuxCard";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { profile, projects, skills } from "@/lib/data";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-grid">
        <div className="absolute inset-0 bg-gradient-to-b from-void/0 via-void/40 to-void" />
        <div className="relative mx-auto grid max-w-5xl gap-12 px-4 py-28 sm:px-6 sm:py-36 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-8">
          <div>
            <BootSequence />
            <p className="animate-rise mt-6 font-mono text-sm text-accent">
              <span className="cursor-blink">_</span> whoami
            </p>
            <h1 className="animate-rise mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              {profile.name}
            </h1>
            <p className="animate-rise mt-4 max-w-xl font-mono text-sm text-ink-dim sm:text-base">
              {profile.role} · {profile.location}
            </p>
            <p className="animate-rise mt-6 max-w-xl text-base leading-7 text-ink-dim">
              {profile.pitch}
            </p>
            <div className="animate-rise mt-10 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-full bg-accent px-6 py-3 font-mono text-sm text-void transition-colors hover:bg-accent-dim"
              >
                view projects
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-border px-6 py-3 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
              >
                get in touch
              </Link>
            </div>
          </div>
          <div className="hidden justify-self-end lg:block">
            <LinuxCard />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading index="00" title="About" />
        <p className="max-w-2xl text-base leading-7 text-ink-dim">
          {profile.bio}
        </p>
        <p className="mt-4 max-w-2xl font-mono text-sm text-ink-faint">
          I build software, break software, and occasionally fix software.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          index="01"
          title="Stack"
          description="Tools I reach for daily, plus what I'm building toward."
        />
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="bg-charcoal p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                {group.category}
              </h3>
              <p className="mt-3 text-sm text-ink-dim">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          index="02"
          title="Github activity"
          description="Live stats pulled straight from the GitHub API."
        />
        <GithubStats />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <SectionHeading
          index="03"
          title="Featured work"
          description="A mix of shipped open-source tools and production systems built for real organizations."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/projects"
            className="font-mono text-sm text-accent hover:text-ink transition-colors"
          >
            all projects →
          </Link>
        </div>
      </section>
    </div>
  );
}
