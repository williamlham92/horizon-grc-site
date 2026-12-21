import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HorizonAtmosphere } from "@/components/horizon-atmosphere";
import { Container, CtaBand } from "@/components/ui";
import { caseStudies, getCaseStudy } from "@/data/case-studies";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return { title: study.cardTitle, description: study.subtitle };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const related = study.related
    .map((relatedSlug) => getCaseStudy(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <HorizonAtmosphere />
        <Container className="relative py-14 md:py-20">
          <Link href="/case-studies/" className="text-sm font-semibold text-deep hover:underline">
            Back to case studies
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{study.focus}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight md:text-5xl">{study.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{study.subtitle}</p>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="space-y-12 md:col-span-8">
            {study.sections.map((section) => (
              <article key={section.heading}>
                <h2 className="text-2xl font-bold tracking-tight">{section.heading}</h2>
                {section.body ? <p className="mt-4 leading-7 text-muted">{section.body}</p> : null}
                {section.bullets ? (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="border-l-2 border-sky pl-4 leading-7">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.phases ? (
                  <div className="mt-6 space-y-6">
                    {section.phases.map((phase) => (
                      <div key={phase.title}>
                        <h3 className="text-lg font-bold">{phase.title}</h3>
                        <ul className="mt-3 space-y-2">
                          {phase.bullets.map((bullet) => (
                            <li key={bullet} className="border-l-2 border-accent pl-4 leading-7 text-muted">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          <aside className="md:col-span-4">
            <div className="rounded-3xl border border-line bg-paper-2 p-6">
              <h2 className="text-lg font-bold">Project details</h2>
              <dl className="mt-4 space-y-4">
                {study.details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{detail.label}</dt>
                    <dd className="mt-1">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-t border-line bg-paper-2 py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Related case studies</h2>
          <p className="mt-3 text-muted">Explore more examples of our privacy and compliance work.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/case-studies/${item.slug}/`} className="rounded-3xl border border-line bg-paper p-5 hover:border-deep/40">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-deep">{item.industry}</p>
                <h3 className="mt-3 text-lg font-bold">{item.cardTitle}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.cardSummary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={study.closing.title} body={study.closing.body} />
    </>
  );
}
