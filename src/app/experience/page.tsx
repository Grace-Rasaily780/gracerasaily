import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/lib/data";

const description =
  "Work history — React, web development, and technology leadership roles.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  openGraph: { title: "Experience", description },
  twitter: { title: "Experience", description },
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeading index="//" title="Experience" />
      <div className="relative border-l border-border pl-8">
        {experience.map((e) => (
          <div key={`${e.org}-${e.start}`} className="relative mb-12 last:mb-0">
            <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-void" />
            <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
              {e.start} — {e.end}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink">{e.role}</h3>
            <p className="text-sm text-accent">{e.org}</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-dim">
              {e.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-ink-faint">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
