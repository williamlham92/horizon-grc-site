import type { Metadata } from "next";
import { PrivacyAssessment } from "@/components/privacy-assessment";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Readiness Assessment",
  description:
    "A client-side 2026 privacy readiness assessment covering US state laws, GPC and opt-out signals, AI governance, and vendor risk.",
};

export default function PrivacyChecklistPage() {
  return (
    <>
      <PageHero
        eyebrow="Assessment"
        title="Privacy readiness assessment"
        body="Answer a short set of questions about where you operate, how you use personal data, and how mature your program is. The assessment covers 2026 US state privacy laws, opt-out signals, AI governance, and vendor risk, and it runs entirely in your browser."
      />
      <section className="py-12 md:py-16">
        <Container className="max-w-4xl">
          <PrivacyAssessment />
        </Container>
      </section>
    </>
  );
}
