const criteria = [
  {
    id: "elevated",
    label: "Elevated",
    color: "Horizon Orange",
    swatch: "bg-[#f97316]",
    text: "text-white",
    definition:
      "Active multi-regulator sweeps, recent major settlements or injunctions, or a rapid surge in class-action filings over the past 6–12 months. Immediate compliance verification recommended.",
  },
  {
    id: "high",
    label: "High",
    color: "Deep Cobalt Blue",
    swatch: "bg-[#1e40af]",
    text: "text-white",
    definition:
      "Sustained regulatory enforcement, finalized rules or statutory effective dates now in force, and recurring public investigations or litigation across the sector.",
  },
  {
    id: "active",
    label: "Active",
    color: "Sky Blue",
    swatch: "bg-[#7BAFD4]",
    text: "text-[#0c1b3a]",
    definition:
      "Ongoing rulemaking, targeted regulatory inquiries, published supervisory guidance, or early-stage litigation establishing enforcement expectations.",
  },
  {
    id: "emerging",
    label: "Emerging",
    color: "Ice Blue",
    swatch: "bg-[#e8eef6]",
    text: "text-[#1e3a5f]",
    definition:
      "Newly enacted statutes not yet effective, draft guidance, or early regulatory signaling to monitor on the 12–24 month horizon.",
  },
] as const;

export function HeatmapCriteria({ compact = false }: { compact?: boolean }) {
  return (
    <section className="rounded-[1.75rem] border border-line bg-paper-2 p-5 md:p-6" aria-labelledby="heatmap-criteria-title">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-deep dark:text-sky">Criteria and methodology</p>
          <h2 id="heatmap-criteria-title" className="mt-2 text-2xl font-bold tracking-tight">
            How to read the activity tiers
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-muted">
          These are Horizon GRC&apos;s qualitative 2026 risk and enforcement activity tiers, based on public regulatory actions and dockets. They are not fabricated case counts, filing censuses, or fine totals.
        </p>
      </div>
      <div className={`mt-5 grid gap-3 ${compact ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-4"}`}>
        {criteria.map((tier) => (
          <article key={tier.id} className="rounded-2xl border border-line bg-paper p-4">
            <div className="flex items-center gap-3">
              <span className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-bold ${tier.swatch} ${tier.text}`}>
                {tier.label.slice(0, 1)}
              </span>
              <div>
                <p className="font-semibold">{tier.label}</p>
                <p className="text-xs uppercase tracking-[0.12em] text-muted">{tier.color}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">{tier.definition}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function tierDefinition(id: string) {
  return criteria.find((tier) => tier.id === id)?.definition ?? "";
}
