import type { Metadata } from "next";
import { ServiceIcon } from "@/components/icons";
import { Container, CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Horizon GRC",
  description:
    "Horizon GRC is a team of privacy and compliance experts helping organizations navigate complex regulatory landscapes while enabling innovation and growth.",
};

const values = [
  {
    icon: "integrity",
    title: "Integrity",
    body: "We operate with the highest ethical standards and always put our clients' best interests first.",
  },
  {
    icon: "expertise",
    title: "Expertise",
    body: "We maintain deep knowledge of privacy regulations, technologies, and best practices.",
  },
  {
    icon: "innovation",
    title: "Innovation",
    body: "We continuously seek new and better ways to solve privacy and compliance challenges.",
  },
  {
    icon: "partnership",
    title: "Partnership",
    body: "We work collaboratively with our clients, becoming an extension of their team.",
  },
];

const reasons = [
  {
    icon: "practical",
    title: "Practical approach",
    body: "We focus on practical, implementable solutions that work in the real world, not just theoretical compliance.",
  },
  {
    icon: "deep",
    title: "Deep expertise",
    body: "Our team brings specialized knowledge across privacy regulations, technologies, and industry verticals.",
  },
  {
    icon: "innovation",
    title: "Innovative solutions",
    body: "We use current technologies and methods to solve complex privacy challenges.",
  },
  {
    icon: "client",
    title: "Client-centric",
    body: "We tailor our approach to each client's unique needs, culture, and business objectives.",
  },
  {
    icon: "end-to-end",
    title: "End-to-end support",
    body: "We provide comprehensive services from initial assessment through implementation and ongoing management.",
  },
  {
    icon: "measurable",
    title: "Measurable results",
    body: "We focus on delivering tangible outcomes with clear metrics to demonstrate progress and ROI.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Horizon GRC"
        body="We're a team of privacy and compliance experts dedicated to helping organizations navigate complex regulatory landscapes while enabling innovation and growth."
      />
      <section className="py-16">
        <Container className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight">Our mission</h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-lg leading-8">
              To empower organizations to build trust through responsible data practices and privacy-centric operations that balance compliance with innovation.
            </p>
            <p className="mt-4 leading-7 text-muted">
              We believe that privacy and data protection should be enablers of business growth, not barriers. Our mission is to help organizations implement practical, effective privacy programs that protect individuals&apos; rights while supporting business objectives.
            </p>
          </div>
        </Container>
      </section>
      <section className="border-y border-line bg-paper-2 py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Our values</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="rounded-3xl border border-line bg-paper p-6">
                <ServiceIcon name={value.icon} className="h-8 w-8 text-deep" />
                <h3 className="mt-4 text-xl font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{value.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Why choose Horizon GRC</h2>
          <p className="mt-3 max-w-2xl text-muted">What sets us apart from other privacy and compliance consultancies.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {reasons.map((reason) => (
              <article key={reason.title} className="rounded-3xl border border-line bg-paper-2 p-6">
                <ServiceIcon name={reason.icon} className="h-8 w-8 text-deep" />
                <h3 className="mt-4 text-xl font-bold">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{reason.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand
        title="Ready to work with us?"
        body="Contact us today to schedule a consultation and learn how we can help your organization navigate privacy and compliance challenges."
        primaryLabel="Get in touch"
      />
    </>
  );
}
