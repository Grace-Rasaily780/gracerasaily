import Link from "next/link";

const links = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/experience", label: "experience" },
  { href: "/contact", label: "contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-void/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-mono text-xs tracking-tight text-ink hover:text-accent transition-colors sm:text-sm"
        >
          <span className="text-accent">~/</span>grace-rasaily
        </Link>
        <nav className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wide text-ink-dim sm:gap-6 sm:text-xs sm:tracking-widest">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-accent transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
