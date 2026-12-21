import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HorizonAtmosphere } from "@/components/horizon-atmosphere";
import { ServiceIcon } from "@/components/icons";
import { Container, CtaBand } from "@/components/ui";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.intro,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <HorizonAtmosphere />
        <Container className="relative py-14 md:py-20">
          <p className="text-sm text-muted">
            <Link href="/services/" className="hover:text-deep">
              Services
            </Link>
            <span className="mx-2">/</span>
            {service.title}
          </p>
          <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-deep/8 text-deep">
                <ServiceIcon name={service.icon} className="h-8 w-8" />
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">{service.title}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{service.intro}</p>
              <Link
                href="/contact/"
                className="mt-8 inline-flex rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary"
              >
                Get started
              </Link>
            </div>
            {service.image ? (
              <div className="md:col-span-5">
                <Image
                  src={service.image}
                  alt={service.imageAlt ?? service.title}
                  width={960}
                  height={640}
                  className="h-auto w-full rounded-3xl border border-line object-cover"
                />
              </div>
            ) : (
              <div className="md:col-span-5">
                <div className="flex min-h-64 items-center justify-center rounded-3xl border border-line bg-paper-2">
                  <ServiceIcon name={service.icon} className="h-24 w-24 text-deep" />
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-bold tracking-tight">{service.approachTitle}</h2>
          </div>
          <div className="md:col-span-8">
            {service.approach.length === 1 ? (
              <p className="text-lg leading-8 text-muted">{service.approach[0]}</p>
            ) : (
              <ul className="space-y-3">
                {service.approach.map((item) => (
                  <li key={item} className="border-l-2 border-accent pl-4 leading-7">
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {service.platforms ? (
              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">Platforms we implement</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.platforms.map((platform) => (
                    <span key={platform} className="rounded-full border border-line bg-paper-2 px-3 py-1 text-sm">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {service.modules ? (
        <section className="border-y border-line bg-paper-2 py-16">
          <Container>
            <h2 className="text-3xl font-bold tracking-tight">Common modules we configure</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {service.modules.map((module) => (
                <article key={module.title} className="rounded-3xl border border-line bg-paper p-5">
                  <h3 className="text-lg font-bold">{module.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{module.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {service.extras?.map((group) => (
        <section key={group.title} className="py-16">
          <Container>
            <h2 className="text-3xl font-bold tracking-tight">{group.title}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {group.items.map((item) => (
                <article key={item.title} className="rounded-3xl border border-line bg-paper-2 p-6">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="border-t border-line bg-paper-2 py-16">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Benefits</h2>
          <p className="mt-3 text-muted">Why organizations invest in {service.title.toLowerCase()} with Horizon GRC.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {service.benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-3xl border border-line bg-paper p-6">
                <h3 className="text-xl font-bold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{benefit.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={`Talk with us about ${service.title}`} body={service.cta} />
    </>
  );
}
