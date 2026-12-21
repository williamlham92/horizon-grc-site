import type { Metadata } from "next";
import Link from "next/link";
import { TestimonialShowcase } from "@/components/testimonial-showcase";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { caseStudies } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "See how Horizon GRC has helped organizations across industries solve complex privacy and compliance challenges.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Case studies"
        body="See how we've helped organizations across industries solve complex privacy and compliance challenges."
      />
      <section className="py-16">
        <Container className="grid gap-5">
          {caseStudies.map((study) => (
            <article key={study.slug} className="grid gap-6 rounded-[2rem] border border-line bg-paper-2 p-6 md:grid-cols-12 md:p-8">
              <div className="md:col-span-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-deep">{study.industry}</p>
              </div>
              <div className="md:col-span-9">
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{study.cardTitle}</h2>
                <p className="mt-3 max-w-3xl leading-7 text-muted">{study.cardSummary}</p>
                <Link href={`/case-studies/${study.slug}/`} className="mt-5 inline-flex text-sm font-semibold text-deep hover:underline">
                  Read case study
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <section className="border-y border-line bg-paper-2 py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Client testimonials</h2>
          <p className="mt-3 text-muted">Hear what our clients have to say about working with Horizon GRC.</p>
          <div className="mt-8">
            <TestimonialShowcase />
          </div>
        </Container>
      </section>
      <CtaBand
        title="Ready to transform your privacy program?"
        body="Contact us today to discuss your specific challenges and how our case studies can inform your privacy and compliance strategy."
        primaryLabel="Get in touch"
      />
    </>
  );
}
