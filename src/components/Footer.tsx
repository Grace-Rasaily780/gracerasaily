import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 font-mono text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} — built with Clanker
          (Claude Code), curiosity, and an unhealthy amount of debugging.
        </p>
        <div className="flex gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-accent transition-colors"
          >
            email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            github
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            linkedin
          </a>
        </div>
      </div>
    </footer>
  );
}
