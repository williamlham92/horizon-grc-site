import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Horizon GRC",
  description: "Get in touch with Horizon GRC to discuss your privacy and compliance needs.",
};

const faqs = [
  {
    q: "How do you typically engage with clients?",
    a: "We offer flexible engagement models including project-based work, retainer arrangements, and managed services. We'll work with you to determine the best approach based on your needs and budget.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We have expertise across multiple industries including financial services, healthcare, technology, retail, education, and government. Our team includes specialists with deep domain knowledge in these sectors.",
  },
  {
    q: "How quickly can you start a new project?",
    a: "Typically, we can begin work within 2-3 weeks of contract signing. For urgent matters, we may be able to expedite this timeline. We'll discuss specific timelines during our initial consultation.",
  },
  {
    q: "Do you offer remote services?",
    a: "Yes, we offer both remote and on-site services depending on your needs. Many of our engagements are conducted remotely with periodic on-site visits as needed.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact us"
        body="Get in touch with our team to discuss your privacy and compliance needs."
      />
      <section className="py-16">
        <Container className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-2xl font-bold">Get in touch</h2>
            <p className="mt-3 leading-7 text-muted">
              Fill out the form below and one of our experts will contact you shortly to discuss how we can help with your privacy and compliance needs.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          <aside className="md:col-span-5">
            <div className="rounded-[2rem] border border-line bg-paper-2 p-6">
              <h2 className="text-xl font-bold">Contact information</h2>
              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${site.email}`} className="font-semibold text-deep hover:underline">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Business hours</dt>
                  <dd className="mt-1 leading-7">
                    {site.hours.weekday}
                    <br />
                    {site.hours.weekend}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </Container>
      </section>
      <section className="border-t border-line bg-paper-2 py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Frequently asked questions</h2>
          <p className="mt-3 text-muted">Find answers to common questions about our services and engagement process.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.q} className="rounded-3xl border border-line bg-paper p-6">
                <h3 className="text-lg font-bold">{faq.q}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{faq.a}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
