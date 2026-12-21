import type { Metadata } from "next";
import { EnforcementHeatmap } from "@/components/enforcement-heatmap";
import { Container, CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy, FTC & AI Litigation Themes Heatmap",
  description:
    "A qualitative 2026 tracker of public privacy, FTC, and AI enforcement and litigation themes, filterable by domicile and industry.",
};

export default function EnforcementHeatmapPage() {
  return (
    <>
      <PageHero
        eyebrow="2026 tracker"
        title="Privacy, FTC & AI litigation themes"
        body="An executive heatmap of public enforcement and litigation themes, filterable by domicile and industry. Cells use qualitative activity tiers, not case counts or fine totals."
      />
      <section className="py-12 md:py-16">
        <Container>
          <EnforcementHeatmap />
        </Container>
      </section>
      <CtaBand
        title="Need a program that matches the current enforcement map?"
        body="Horizon GRC can turn these public themes into a prioritized privacy, vendor, and AI governance workplan."
        primaryLabel="Schedule a consultation"
        secondaryHref="/privacy-checklist/"
        secondaryLabel="Try the privacy assessment"
      />
    </>
  );
}
