import Link from "next/link";
import { EnforcementHeatmap } from "@/components/enforcement-heatmap";
import { HorizonStrata } from "@/components/horizon-strata";
import { MethodologyStepper } from "@/components/methodology-stepper";
import { PracticeExplorer } from "@/components/practice-explorer";
import { Reveal } from "@/components/reveal";
import { TestimonialShowcase } from "@/components/testimonial-showcase";
import { ButtonLink, Container, CtaBand, Eyebrow } from "@/components/ui";

const proof = [
  { value: "35+", label: "departments aligned in a countywide privacy program" },
  { value: "26 → 5", label: "days to fulfill a DSAR after a utility technology program" },
  { value: "2,000+", label: "vendors centralized for a global retailer" },
  { value: "18,000", label: "K-12 staff trained in six weeks" },
];

export default function HomePage() {
  return (
    <>
      <section className="horizon-hero border-b border-line">
        <div className="horizon-hero-copy">
          <div>
            <Eyebrow>Privacy · GRC · AI governance</Eyebrow>
            <p className="mt-4 text-sm italic text-deep/80 dark:text-sky">See further. Govern smarter.</p>
          </div>
          <h1 className="horizon-hero-title">
            Trusted privacy and <span>data protection</span>
          </h1>
          <div>
            <p className="max-w-md text-base leading-7 text-muted md:text-lg md:leading-8">
              Horizon GRC helps organizations scale trust, reduce risk, and unlock data responsibly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/services/">Explore services</ButtonLink>
              <ButtonLink href="/privacy-checklist/" variant="secondary">
                Start the privacy readiness assessment
              </ButtonLink>
              <ButtonLink href="/contact/" variant="ghost">
                Schedule a consultation
              </ButtonLink>
            </div>
          </div>
        </div>
        <HorizonStrata />
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-8 py-14 md:grid-cols-12 md:py-16">
          <div className="md:col-span-4">
            <Eyebrow>Selected outcomes</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">Proof from operating programs</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:col-span-8">
            {proof.map((item) => (
              <div key={item.value} className="border-t border-line pt-4">
                <p className="text-3xl font-extrabold tracking-tight text-deep">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <Eyebrow>Practice explorer</Eyebrow>
                <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Advisory built for operating reality</h2>
              </div>
              <Link href="/services/" className="text-sm font-semibold text-deep hover:underline md:col-span-4 md:text-right">
                View all ten services
              </Link>
            </div>
          </Reveal>
          <div className="horizon-rule" />
          <Reveal className="mt-10" delay={80}>
            <PracticeExplorer />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <Eyebrow>2026 enforcement heatmap</Eyebrow>
                <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
                  Privacy, FTC, and AI litigation themes
                </h2>
                <p className="mt-4 max-w-2xl text-muted">
                  A qualitative view of public enforcement and litigation themes by domicile. Open any cell for statutes, verified public context, and the matching Horizon service.
                </p>
              </div>
              <Link href="/enforcement-heatmap/" className="text-sm font-semibold text-deep hover:underline md:col-span-4 md:text-right">
                Filter by industry and jurisdiction
              </Link>
            </div>
          </Reveal>
          <div className="horizon-rule" />
          <Reveal className="mt-10" delay={80}>
            <EnforcementHeatmap compact />
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <Eyebrow>Engagement lifecycle</Eyebrow>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">
              Assess, plan, implement, optimize
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              We follow a proven methodology to deliver successful privacy and compliance outcomes.
            </p>
          </Reveal>
          <div className="horizon-rule" />
          <Reveal className="mt-10" delay={80}>
            <MethodologyStepper />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16 md:py-24">
        <Container>
          <Reveal>
            <Eyebrow>Client voices</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">What our clients say</h2>
            <p className="mt-4 max-w-2xl text-muted">Hear from organizations we&apos;ve helped navigate complex privacy challenges.</p>
          </Reveal>
          <div className="horizon-rule" />
          <Reveal className="mt-10" delay={80}>
            <TestimonialShowcase />
          </Reveal>
        </Container>
      </section>

      <CtaBand
        title="Ready to transform your privacy and compliance operations?"
        body="Schedule a consultation with our experts to discuss your unique challenges and how we can help."
        primaryLabel="Get started today"
        secondaryHref="/privacy-checklist/"
        secondaryLabel="Try the privacy assessment"
      />
    </>
  );
}
