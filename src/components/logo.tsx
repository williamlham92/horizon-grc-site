"use client";

import { useId } from "react";

export function HorizonMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const gradient = `horizon-sun-${id}`;

  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={gradient} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="70%" stopColor="#7BAFD4" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="40" fill={`url(#${gradient})`} />
    </svg>
  );
}

export function HorizonLogo({
  tagline = true,
  compact = false,
  markOnly = false,
}: {
  tagline?: boolean;
  compact?: boolean;
  markOnly?: boolean;
}) {
  if (markOnly) {
    return <HorizonMark className="h-10 w-10" />;
  }

  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`inline-flex items-center font-extrabold tracking-[-0.05em] text-ink ${
          compact ? "text-[1.4rem]" : "text-[1.65rem] md:text-[1.8rem]"
        }`}
      >
        <span>Horiz</span>
        <HorizonMark className="-mx-[0.02em] h-[0.78em] w-[0.78em] translate-y-[0.04em]" />
        <span className="horizon-n">n</span>
      </span>
      {tagline ? (
        <span className="hidden border-l border-line pl-3 text-[0.78rem] italic leading-tight text-primary/80 md:block">
          See further.
          <br />
          Govern smarter.
        </span>
      ) : null}
    </span>
  );
}

export { HorizonLogo as Wordmark, HorizonMark as LogoMark };
