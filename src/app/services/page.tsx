import type { Metadata } from "next";
import { MethodologyStepper } from "@/components/methodology-stepper";
import { PracticeExplorer } from "@/components/practice-explorer";
import { ServiceIcon } from "@/components/icons";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { industries } from "@/data/services";

export const metadata: Metadata = {
  title: "Privacy and Compliance Services",
  description:
    "Comprehensive privacy and compliance solutions tailored to your organization's unique needs and regulatory requirements.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Our services"
        body="Comprehensive privacy and compliance solutions tailored to your organization's unique needs and regulatory requirements."
      />
      <section className="py-16">
        <Container>
          <PracticeExplorer />
        </Container>
      </section>
      <section className="border-y border-line bg-paper-2/70 py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Our approach</h2>
          <p className="mt-3 max-w-2xl text-muted">
            We follow a proven methodology to deliver successful privacy and compliance outcomes.
          </p>
          <div className="mt-8">
            <MethodologyStepper />
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Industries we serve</h2>
          <p className="mt-3 max-w-2xl text-muted">
            We have experience across diverse industries, each with unique privacy and compliance requirements.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry) => (
              <article key={industry.title} className="rounded-3xl border border-line bg-paper-2 p-6">
                <ServiceIcon name={industry.icon} className="h-8 w-8 text-deep" />
                <h3 className="mt-4 text-xl font-bold">{industry.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{industry.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand
        title="Ready to get started?"
        body="Contact us today to schedule a consultation and learn how we can help your organization navigate privacy and compliance challenges."
        primaryLabel="Contact us"
      />
    </>
  );
}
