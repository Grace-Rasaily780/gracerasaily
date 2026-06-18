import { profile } from "@/lib/data";
import { getGithubStats } from "@/lib/github";

export default async function GithubStats() {
  const stats = await getGithubStats();

  if (!stats) {
    return (
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-lg border border-border bg-charcoal p-6 font-mono text-sm text-ink-dim hover:border-accent/50 transition-colors"
      >
        github stats unavailable — view profile directly →
      </a>
    );
  }

  const cells = [
    { label: "public repos", value: stats.publicRepos },
    { label: "followers", value: stats.followers },
    { label: "total stars", value: stats.totalStars },
    { label: "total forks", value: stats.totalForks },
  ];

  return (
    <div className="rounded-lg border border-border bg-charcoal">
      <div className="flex flex-col gap-2 border-b border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="break-all font-mono text-xs text-ink-faint">
          <span className="text-accent">$</span> curl api.github.com/users/
          {profile.github.split("/").pop()}
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-accent hover:text-ink transition-colors"
        >
          view profile →
        </a>
      </div>
      <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
        {cells.map((c) => (
          <div key={c.label} className="bg-charcoal p-4 text-center sm:p-6">
            <p className="font-mono text-2xl font-semibold text-ink text-glow sm:text-3xl">
              {c.value}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-ink-faint sm:text-[11px] sm:tracking-widest">
              {c.label}
            </p>
          </div>
        ))}
      </div>
      {stats.topLanguages.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-border px-6 py-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            top languages
          </span>
          {stats.topLanguages.map((lang) => (
            <span
              key={lang}
              className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-ink-dim"
            >
              {lang}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
