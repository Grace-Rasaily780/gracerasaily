export default function LinuxCard() {
  return (
    <div className="w-full max-w-sm rounded-lg border border-border bg-charcoal shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
        <span className="ml-2 font-mono text-[11px] text-ink-faint">
          zsh — grace@arch
        </span>
      </div>
      <div className="space-y-3 px-4 py-4 font-mono text-[11px] leading-relaxed text-ink-dim">
        <p>
          <span className="text-accent">grace@arch</span>
          <span className="text-ink-faint">:~$</span> uname -a
        </p>
        <p className="text-ink-faint">Arch Linux (btw)</p>
        <p>Yes, I use Arch. No, I won't say how many times I've broken it.</p>
        <p>
          <span className="text-accent">grace@arch</span>
          <span className="text-ink-faint">:~$</span>{" "}
          <span className="cursor-blink">▋</span>
        </p>
      </div>
    </div>
  );
}
