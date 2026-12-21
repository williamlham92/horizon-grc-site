"use client";

import Link from "next/link";

const strata = [
  {
    letter: "H",
    title: "Privacy Program Strategy",
    takeaway: "Build the operating model, ownership, and roadmap before tools.",
    href: "/services/privacy-program/",
    background: "#f97316",
    color: "#1a0b04",
  },
  {
    letter: "O",
    title: "Opt-Out & AdTech Readiness",
    takeaway: "Prove that GPC, cookies, and sharing actually stop.",
    href: "/services/privacy-technology/",
    background: "#f4a261",
    color: "#1a0b04",
  },
  {
    letter: "R",
    title: "Regulatory Map (2026 IAPP)",
    takeaway: "See which 2026 state laws are signed, upcoming, or in force.",
    href: "/us-state-privacy/",
    background: "#7BAFD4",
    color: "#0c1b3a",
  },
  {
    letter: "I",
    title: "Intelligence & Enforcement Heatmap",
    takeaway: "Read qualitative 2026 enforcement themes by domicile and industry.",
    href: "/enforcement-heatmap/",
    background: "#4d86c6",
    color: "#f8fbff",
  },
  {
    letter: "Z",
    title: "Zero-Blindspot Data Discovery",
    takeaway: "Find where personal data lives before a request or incident does.",
    href: "/services/data-discovery/",
    background: "#1e40af",
    color: "#f8fbff",
  },
  {
    letter: "O",
    title: "Oversight & AI Governance",
    takeaway: "Put inventory, human review, and accountability around automated decisions.",
    href: "/services/ai-governance/",
    background: "#16357f",
    color: "#f8fbff",
  },
  {
    letter: "N",
    title: "Next-Gen Readiness Checklist",
    takeaway: "Score 2026 readiness across state law, GPC, AI, and vendor risk.",
    href: "/privacy-checklist/",
    background: "#0A1128",
    color: "#f8fbff",
  },
] as const;

export function HorizonStrata() {
  return (
    <div className="horizon-strata" role="navigation" aria-label="Horizon advisory destinations">
      {strata.map((band, index) => (
        <Link
          key={`${band.letter}-${band.href}`}
          href={band.href}
          className="horizon-stratum"
          style={{
            background: band.background,
            color: band.color,
            animationDelay: `${index * 70}ms`,
          }}
        >
          <span className="horizon-stratum-letter" aria-hidden="true">
            {band.letter}
          </span>
          <span className="horizon-stratum-copy">
            <span className="horizon-stratum-title">{band.title}</span>
            <span className="horizon-stratum-takeaway">{band.takeaway}</span>
          </span>
          <span className="horizon-stratum-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
