"use client";

import { useEffect } from "react";

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function applyHorizon(progress: number) {
  const root = document.documentElement;
  const arc = Math.sin(progress * Math.PI);
  const rise = 0.16 + arc * 0.84;
  const narrow = window.innerWidth < 900;
  const x = narrow
    ? 86 + Math.pow(progress, 0.8) * 6
    : 42 + Math.pow(progress, 0.72) * 38;
  root.style.setProperty("--horizon-progress", progress.toFixed(4));
  root.style.setProperty("--sun-rise", rise.toFixed(4));
  root.style.setProperty("--sun-x", x.toFixed(2));
  root.style.setProperty("--horizon-amber", (0.22 + (1 - arc) * 0.58).toFixed(4));
  root.style.setProperty("--horizon-cobalt", (0.12 + arc * 0.5).toFixed(4));
}

export function ScrollHorizon() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        applyHorizon(0.42);
        document.documentElement.classList.add("horizon-scroll-static");
        return;
      }
      document.documentElement.classList.remove("horizon-scroll-static");
      const max = document.documentElement.scrollHeight - window.innerHeight;
      applyHorizon(max > 0 ? clamp(window.scrollY / max) : 0);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reduce.addEventListener("change", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduce.removeEventListener("change", requestUpdate);
    };
  }, []);

  return (
    <div className="scroll-horizon" aria-hidden="true">
      <div className="scroll-horizon-sky" />
      <div className="scroll-horizon-amber" />
      <div className="scroll-horizon-cobalt" />
      <div className="scroll-horizon-sun" />
      <div className="scroll-horizon-ground" />
      <div className="scroll-horizon-line" />
    </div>
  );
}
