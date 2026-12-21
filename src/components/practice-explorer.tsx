"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { ServiceIcon } from "@/components/icons";
import { services } from "@/data/services";

const filters = [
  { id: "all", label: "All practices" },
  { id: "program", label: "Program" },
  { id: "technology", label: "Technology" },
  { id: "risk", label: "Risk & GRC" },
  { id: "people", label: "People & AI" },
] as const;

const groups: Record<string, string[]> = {
  program: ["privacy-program", "privacy-assessments", "privacy-by-design"],
  technology: ["privacy-technology", "data-discovery", "privacy-reporting"],
  risk: ["third-party-risk", "grc-security"],
  people: ["privacy-training", "ai-governance"],
};

export function PracticeExplorer() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [active, setActive] = useState(services[0].slug);

  const visible = useMemo(() => {
    if (filter === "all") return services;
    return services.filter((service) => groups[filter]?.includes(service.slug));
  }, [filter]);

  const selected = visible.find((service) => service.slug === active) ?? visible[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFilter(item.id);
                const next = item.id === "all" ? services : services.filter((service) => groups[item.id]?.includes(service.slug));
                if (!next.some((service) => service.slug === active)) setActive(next[0].slug);
              }}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                filter === item.id ? "bg-deep text-white" : "border border-line bg-paper-2/80 hover:border-deep/40"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-2">
          {visible.map((service) => (
            <button
              key={service.slug}
              type="button"
              onClick={() => setActive(service.slug)}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                selected.slug === service.slug
                  ? "border-deep/40 bg-paper-2 shadow-[0_12px_30px_rgba(12,27,58,0.08)]"
                  : "border-transparent hover:border-line hover:bg-paper-2/70"
              }`}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-deep/8 text-deep">
                <ServiceIcon name={service.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-semibold">{service.title}</span>
                <span className="block text-sm text-muted">{service.short}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="glass-panel lg:col-span-7">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-deep/8 text-deep">
            <ServiceIcon name={selected.icon} className="h-8 w-8" />
          </span>
          <PracticeDiagram name={selected.icon} />
        </div>
        <h3 className="mt-6 text-3xl font-bold tracking-tight">{selected.title}</h3>
        <p className="mt-3 max-w-xl text-base leading-7 text-muted">{selected.intro}</p>
        <ul className="mt-6 space-y-2">
          {selected.approach.slice(0, 4).map((item) => (
            <li key={item} className="border-l-2 border-accent/80 pl-3 text-sm leading-6">
              {item}
            </li>
          ))}
        </ul>
        <Link href={`/services/${selected.slug}/`} className="mt-8 inline-flex rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary">
          Open {selected.short}
        </Link>
      </div>
    </div>
  );
}

function PracticeDiagram({ name }: { name: string }) {
  const diagrams: Record<string, ReactNode> = {
    technology: (
      <>
        <rect x="18" y="22" width="52" height="36" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M28 34h32M28 44h20" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="132" cy="44" r="18" fill="none" stroke="#f97316" strokeWidth="1.4" />
        <path d="M70 40h44" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </>
    ),
    discovery: (
      <>
        <circle cx="58" cy="40" r="20" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M72 54 96 74" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <rect x="112" y="22" width="46" height="46" rx="6" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="135" cy="45" r="6" fill="#f97316" />
      </>
    ),
    vendors: (
      <>
        <circle cx="36" cy="30" r="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="90" cy="58" r="12" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="146" cy="28" r="10" fill="none" stroke="#f97316" strokeWidth="1.4" />
        <path d="M46 34 80 52 M102 52 136 34" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </>
    ),
    assessments: (
      <>
        <rect x="28" y="16" width="54" height="58" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M40 32h30M40 44h22M40 56h26" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="132" cy="46" r="20" fill="none" stroke="#f97316" strokeWidth="1.4" />
        <path d="M124 46h16M132 38v16" fill="none" stroke="#f97316" strokeWidth="1.4" />
      </>
    ),
    program: (
      <>
        <circle cx="90" cy="44" r="28" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="90" cy="44" r="14" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="90" cy="44" r="4" fill="#f97316" />
        <path d="M90 16v8M90 64v8M62 44h8M110 44h8" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </>
    ),
    design: (
      <>
        <path d="M28 62 70 22l28 28 22-16 32 28" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="70" cy="22" r="5" fill="#7BAFD4" />
        <circle cx="120" cy="34" r="5" fill="#f97316" />
      </>
    ),
    grc: (
      <>
        <path d="M36 58 90 18l54 40" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <rect x="58" y="46" width="64" height="24" rx="3" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="90" cy="58" r="4" fill="#f97316" />
      </>
    ),
    reporting: (
      <>
        <path d="M28 64V40M52 64V28M76 64V46M100 64V22" fill="none" stroke="currentColor" strokeWidth="6" />
        <path d="M24 68h120" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="142" cy="30" r="12" fill="none" stroke="#f97316" strokeWidth="1.4" />
      </>
    ),
    training: (
      <>
        <circle cx="48" cy="30" r="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M32 62c4-14 28-14 32 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="108" cy="30" r="10" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <path d="M92 62c4-14 28-14 32 0" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <circle cx="150" cy="44" r="12" fill="none" stroke="#f97316" strokeWidth="1.4" />
      </>
    ),
    ai: (
      <>
        <rect x="34" y="24" width="40" height="40" rx="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <rect x="106" y="24" width="40" height="40" rx="8" fill="none" stroke="#7BAFD4" strokeWidth="1.4" />
        <path d="M74 44h32" fill="none" stroke="#f97316" strokeWidth="1.4" />
        <circle cx="54" cy="44" r="4" fill="#f97316" />
        <circle cx="126" cy="44" r="4" fill="currentColor" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 180 88" className="hidden h-20 w-40 text-deep sm:block" aria-hidden="true">
      {diagrams[name] ?? diagrams.program}
    </svg>
  );
}
