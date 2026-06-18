import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-6 py-32">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        The page has been promoted to production.
      </h1>
      <p className="mt-2 font-mono text-sm text-ink-faint">
        Nobody knows where it went.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-border px-6 py-3 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
      >
        cd ~
      </Link>
    </div>
  );
}
