"use client";

import { useState } from "react";
import { testimonials } from "@/data/testimonials";

export function TestimonialShowcase() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <blockquote className="glass-panel lg:col-span-8">
        <p className="text-2xl font-medium leading-10 tracking-tight md:text-3xl">&ldquo;{item.quote}&rdquo;</p>
        <footer className="mt-8">
          <p className="font-semibold">{item.role}</p>
          <p className="text-sm text-muted">{item.org}</p>
        </footer>
      </blockquote>
      <div className="grid gap-2 lg:col-span-4">
        {testimonials.map((entry, index) => (
          <button
            key={entry.role + entry.org}
            type="button"
            onClick={() => setActive(index)}
            className={`rounded-2xl border px-4 py-3 text-left transition ${
              active === index ? "border-deep bg-paper-2 shadow-[0_10px_24px_rgba(12,27,58,0.08)]" : "border-line bg-paper-2 hover:border-deep/30"
            }`}
          >
            <span className="block text-sm font-semibold">{entry.role}</span>
            <span className="block text-sm text-muted">{entry.org}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
