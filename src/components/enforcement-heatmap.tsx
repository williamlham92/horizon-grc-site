"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HeatmapCriteria, tierDefinition } from "@/components/heatmap-criteria";

type TierId = "emerging" | "active" | "high" | "elevated";

type Source = { name: string; url: string };

type Cell = {
  tier: TierId;
  why: string;
  context: string;
  sources: Source[];
};

type Theme = {
  id: string;
  label: string;
  short: string;
  category: string;
  statutes: string[];
  regulators: string[];
  service: { href: string; label: string };
  domiciles: Record<string, Cell>;
  industries: Record<string, Cell>;
};

type Option = { id: string; label: string };

type HeatmapData = {
  title: string;
  last_updated: string;
  methodology: string;
  disclaimer: string;
  tiers: { id: TierId; label: string; rank: number }[];
  categories: Option[];
  domiciles: Option[];
  industries: Option[];
  themes: Theme[];
};

type Selection = {
  theme: Theme;
  columnId: string;
  columnLabel: string;
  cell: Cell;
  domicileCell?: Cell;
  industryCell?: Cell;
};

const tierStyles: Record<TierId, string> = {
  emerging: "bg-[#e8eef6] text-[#1e3a5f] hover:bg-[#d9e4f2]",
  active: "bg-[#9ec4e0] text-[#0c1b3a] hover:bg-[#8bb8d8]",
  high: "bg-[#1e40af] text-white hover:bg-[#1d4ed8]",
  elevated: "bg-[#f97316] text-white hover:bg-[#ea6a0c]",
};

function formatUpdated(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function lowerTier(a: Cell, b: Cell, ranks: Record<TierId, number>): Cell {
  return ranks[a.tier] <= ranks[b.tier] ? a : b;
}

export function EnforcementHeatmap({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<HeatmapData | null>(null);
  const [error, setError] = useState(false);
  const [domicile, setDomicile] = useState("all");
  const [industry, setIndustry] = useState("all");
  const [category, setCategory] = useState("all");
  const [axis, setAxis] = useState<"domiciles" | "industries">("domiciles");
  const [selection, setSelection] = useState<Selection | null>(null);

  useEffect(() => {
    fetch("/data/enforcement-heatmap.json")
      .then((response) => {
        if (!response.ok) throw new Error("heatmap");
        return response.json();
      })
      .then((payload: HeatmapData) => setData(payload))
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    if (!selection) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelection(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selection]);

  const ranks = useMemo(() => {
    const map = { emerging: 1, active: 2, high: 3, elevated: 4 } as Record<TierId, number>;
    data?.tiers.forEach((tier) => {
      map[tier.id] = tier.rank;
    });
    return map;
  }, [data]);

  const themes = useMemo(() => {
    if (!data) return [];
    return data.themes.filter((theme) => category === "all" || theme.category === category);
  }, [data, category]);

  const columns = useMemo(() => {
    if (!data) return [];
    const useIndustries = domicile !== "all" || (domicile === "all" && industry === "all" && axis === "industries");
    if (useIndustries) {
      return data.industries.filter((item) => item.id !== "all" && (industry === "all" || item.id === industry));
    }
    return data.domiciles.filter((item) => item.id !== "all" && (domicile === "all" || item.id === domicile));
  }, [data, domicile, industry, axis]);

  const columnKind: "domiciles" | "industries" =
    domicile !== "all" || (domicile === "all" && industry === "all" && axis === "industries")
      ? "industries"
      : "domiciles";

  function resolveCell(theme: Theme, columnId: string): { cell: Cell; domicileCell?: Cell; industryCell?: Cell } {
    if (columnKind === "industries") {
      const industryCell = theme.industries[columnId];
      if (domicile !== "all") {
        const domicileCell = theme.domiciles[domicile];
        return {
          cell: { ...industryCell, tier: lowerTier(domicileCell, industryCell, ranks).tier },
          domicileCell,
          industryCell,
        };
      }
      return { cell: industryCell, industryCell };
    }
    const domicileCell = theme.domiciles[columnId];
    if (industry !== "all") {
      const industryCell = theme.industries[industry];
      return {
        cell: { ...domicileCell, tier: lowerTier(domicileCell, industryCell, ranks).tier },
        domicileCell,
        industryCell,
      };
    }
    return { cell: domicileCell, domicileCell };
  }

  if (error) {
    return <p className="text-sm text-muted">The enforcement heatmap could not be loaded.</p>;
  }

  if (!data) {
    return <p className="text-sm text-muted">Loading the 2026 enforcement heatmap…</p>;
  }

  const tierLabel = (id: TierId) => data.tiers.find((tier) => tier.id === id)?.label ?? id;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="horizon-copy-safe">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-deep dark:text-sky">
            Qualitative 2026 tracker · Updated {formatUpdated(data.last_updated)}
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            Qualitative 2026 risk and enforcement activity tiers based on public regulatory actions and dockets. Not a case count or fine total.
          </p>
        </div>
        {compact ? (
          <Link href="/enforcement-heatmap/" className="text-sm font-semibold text-deep hover:underline">
            Open the full heatmap
          </Link>
        ) : null}
      </div>

      {!compact ? (
        <div className="glass-panel space-y-4">
          <FilterRow
            label="Domicile / jurisdiction"
            options={data.domiciles}
            value={domicile}
            onChange={(value) => {
              setDomicile(value);
              setSelection(null);
            }}
          />
          <FilterRow
            label="Industry"
            options={data.industries}
            value={industry}
            onChange={(value) => {
              setIndustry(value);
              setSelection(null);
            }}
          />
          <FilterRow
            label="Theme category"
            options={data.categories}
            value={category}
            onChange={(value) => {
              setCategory(value);
              setSelection(null);
            }}
          />
          {domicile === "all" && industry === "all" ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Columns</span>
              {(["domiciles", "industries"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setAxis(item);
                    setSelection(null);
                  }}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                    axis === item ? "bg-deep text-white" : "border border-line bg-paper-2/80 hover:border-deep/40"
                  }`}
                >
                  {item === "domiciles" ? "Domiciles" : "Industries"}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <HeatmapCriteria compact={compact} />

      <div className="overflow-x-auto rounded-[1.75rem] border border-line bg-paper-2 shadow-[0_18px_50px_rgba(12,27,58,0.06)]">
        <table className="min-w-[760px] w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th className="sticky left-0 z-10 bg-paper-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Theme
              </th>
              {columns.map((column) => (
                <th key={column.id} className="px-2 py-3 text-center text-xs font-semibold leading-4 text-muted">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {themes.map((theme) => (
              <tr key={theme.id} className="border-b border-line/70 last:border-0">
                <th className="sticky left-0 z-10 bg-paper-2 px-4 py-3 text-sm font-semibold">
                  {compact ? theme.short : theme.label}
                </th>
                {columns.map((column) => {
                  const resolved = resolveCell(theme, column.id);
                  return (
                    <td key={column.id} className="px-2 py-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSelection({
                            theme,
                            columnId: column.id,
                            columnLabel: column.label,
                            ...resolved,
                          })
                        }
                        className={`mx-auto flex h-12 w-full max-w-[9.75rem] items-center justify-center rounded-xl text-[0.7rem] font-semibold tracking-wide transition ${tierStyles[resolved.cell.tier]}`}
                        aria-label={`${theme.label}, ${column.label}: ${tierLabel(resolved.cell.tier)}`}
                      >
                        {tierLabel(resolved.cell.tier)}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selection ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#020817]/40 p-3 sm:items-center" role="presentation">
          <button type="button" className="absolute inset-0" aria-label="Close detail panel" onClick={() => setSelection(null)} />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="heatmap-detail-title"
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] border border-line bg-paper-2 p-6 shadow-[0_24px_80px_rgba(12,27,58,0.24)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{tierLabel(selection.cell.tier)}</p>
                <h2 id="heatmap-detail-title" className="mt-2 text-2xl font-bold tracking-tight">
                  {selection.theme.label}
                </h2>
                <p className="mt-1 text-sm text-muted">{selection.columnLabel}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{tierDefinition(selection.cell.tier)}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelection(null)}
                className="rounded-full border border-line px-3 py-1.5 text-sm font-semibold hover:border-deep"
              >
                Close
              </button>
            </div>
            <p className="mt-5 text-base leading-7">{selection.cell.why}</p>
            {selection.domicileCell && selection.industryCell && selection.domicileCell !== selection.industryCell ? (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-paper p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Domicile view</p>
                  <p className="mt-2 text-sm leading-6">{selection.domicileCell.why}</p>
                </div>
                <div className="rounded-2xl border border-line bg-paper p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Industry view</p>
                  <p className="mt-2 text-sm leading-6">{selection.industryCell.why}</p>
                </div>
              </div>
            ) : null}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Statutes and regulators</p>
              <p className="mt-2 text-sm leading-6">{selection.theme.statutes.join(" · ")}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{selection.theme.regulators.join(" · ")}</p>
            </div>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Public enforcement context</p>
              <p className="mt-2 text-sm leading-6">{selection.cell.context}</p>
              {selection.domicileCell && selection.domicileCell.context !== selection.cell.context ? (
                <p className="mt-2 text-sm leading-6 text-muted">{selection.domicileCell.context}</p>
              ) : null}
              {selection.industryCell && selection.industryCell.context !== selection.cell.context ? (
                <p className="mt-2 text-sm leading-6 text-muted">{selection.industryCell.context}</p>
              ) : null}
            </div>
            <ul className="mt-4 space-y-1 text-sm">
              {selection.cell.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} className="font-semibold text-deep hover:underline" target="_blank" rel="noopener noreferrer">
                    {source.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={selection.theme.service.href} className="rounded-full bg-deep px-4 py-2 text-sm font-semibold text-white hover:bg-primary">
                {selection.theme.service.label}
              </Link>
              <Link href="/privacy-checklist/" className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-deep">
                Privacy readiness assessment
              </Link>
            </div>
            <p className="mt-5 text-xs leading-5 text-muted">{data.disclaimer}</p>
          </aside>
        </div>
      ) : null}
    </div>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
              value === option.id ? "bg-deep text-white" : "border border-line bg-paper-2/80 hover:border-deep/40"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
