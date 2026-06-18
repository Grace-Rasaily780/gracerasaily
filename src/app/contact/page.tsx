import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/lib/data";

const description =
  "Get in touch — email, LinkedIn, and GitHub for Grace Rasaily.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  openGraph: { title: "Contact", description },
  twitter: { title: "Contact", description },
};

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
  },
  { label: "LinkedIn", value: "/in/grace-rasaily", href: profile.linkedin },
  { label: "GitHub", value: "@Grace-Rasaily780", href: profile.github },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeading
        index="//"
        title="Contact"
        description="Open to opportunities, collaborations, and technical challenges."
      />
      <div className="divide-y divide-border rounded-lg border border-border bg-charcoal">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-graphite sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
              {l.label}
            </span>
            <span className="break-all text-sm text-ink group-hover:text-accent transition-colors">
              {l.value}
            </span>
          </a>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-ink-faint">
        If you've found a bug, please pretend you didn't.
      </p>
    </div>
  );
}
