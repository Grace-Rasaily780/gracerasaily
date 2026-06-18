"use client";

import { useEffect, useState } from "react";

const lines = [
  "compiling personality...",
  "downloading caffeine...",
  "initializing questionable decisions...",
];

const TYPE_SPEED_MS = 22;
const LINE_PAUSE_MS = 280;
const DONE_DELAY_MS = 350;

export default function BootSequence() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [typing, setTyping] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= lines.length) {
      const t = setTimeout(() => setDone(true), DONE_DELAY_MS);
      return () => clearTimeout(t);
    }

    const target = lines[lineIndex];
    if (typing.length < target.length) {
      const t = setTimeout(
        () => setTyping(target.slice(0, typing.length + 1)),
        TYPE_SPEED_MS,
      );
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setCompleted((prev) => [...prev, target]);
      setTyping("");
      setLineIndex((i) => i + 1);
    }, LINE_PAUSE_MS);
    return () => clearTimeout(t);
  }, [typing, lineIndex]);

  const isTyping = lineIndex < lines.length;

  return (
    <div className="space-y-1 font-mono text-xs text-ink-faint">
      {completed.map((line, i) => {
        const isLast = i === completed.length - 1;
        return (
          <p key={line}>
            <span className="text-ink-faint/60">$</span> {line}
            {isLast && done && <span className="text-accent"> done</span>}
          </p>
        );
      })}
      {isTyping && (
        <p>
          <span className="text-ink-faint/60">$</span> {typing}
          <span className="cursor-blink">▋</span>
        </p>
      )}
    </div>
  );
}
