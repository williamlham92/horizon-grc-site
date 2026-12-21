"use client";

import { useState } from "react";
import { ServiceIcon } from "@/components/icons";
import { approachSteps } from "@/data/services";

export function MethodologyStepper() {
  const [active, setActive] = useState(0);
  const step = approachSteps[active];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="flex gap-2 overflow-x-auto lg:col-span-4 lg:flex-col">
        {approachSteps.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActive(index)}
            className={`min-w-40 rounded-2xl border px-4 py-4 text-left transition ${
              active === index ? "border-deep bg-deep text-white" : "border-line bg-paper-2 hover:border-deep/40"
            }`}
          >
            <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${active === index ? "text-white/70" : "text-accent"}`}>
              0{index + 1}
            </span>
            <span className="mt-1 block text-lg font-bold">{item.title}</span>
          </button>
        ))}
      </div>
      <div className="glass-panel lg:col-span-8">
        <ServiceIcon name={step.icon} className="h-10 w-10 text-deep" />
        <h3 className="mt-4 text-3xl font-bold tracking-tight">{step.title}</h3>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{step.body}</p>
        <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-gradient-to-r from-deep via-sky to-accent transition-all" style={{ width: `${((active + 1) / approachSteps.length) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
