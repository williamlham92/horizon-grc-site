"use client";

import { useEffect, useRef } from "react";

export function HorizonAtmosphere({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    const surface = node?.parentElement;
    if (!node || !surface) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onMove = (event: PointerEvent) => {
      const rect = surface.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      node.style.setProperty("--px", `${x}%`);
      node.style.setProperty("--py", `${y}%`);
    };

    surface.addEventListener("pointermove", onMove);
    return () => surface.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`horizon-atmosphere pointer-events-none ${tone === "dark" ? "horizon-atmosphere-dark" : ""}`}
    >
      <span className="horizon-orb horizon-orb-a" />
      <span className="horizon-orb horizon-orb-b" />
      <span className="horizon-orb horizon-orb-c" />
      <span className="horizon-grid" />
      <span className="horizon-glow" />
      <svg className="horizon-waves" viewBox="0 0 1200 240" preserveAspectRatio="none">
        <path d="M0 140 C 180 80, 320 190, 520 130 S 860 70, 1200 140" />
        <path d="M0 170 C 220 120, 380 210, 600 160 S 920 110, 1200 175" />
      </svg>
    </div>
  );
}
