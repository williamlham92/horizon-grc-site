import Link from "next/link";
import type { ReactNode } from "react";
import { HorizonAtmosphere } from "@/components/horizon-atmosphere";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-deep dark:text-sky">{children}</p>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  actions,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  actions?: ReactNode;
}) {
  return (
    <section className="page-hero relative overflow-hidden border-b border-line">
      <HorizonAtmosphere />
      <Container className="relative py-16 md:py-24">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{body}</p>
        {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
      </Container>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const styles = {
    primary: "bg-deep text-white shadow-[0_10px_24px_rgba(30,64,175,0.22)] hover:bg-primary",
    secondary: "border border-line bg-paper-2 text-ink hover:border-deep",
    ghost: "text-deep hover:underline",
  }[variant];

  return (
    <Link href={href} className={`inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold transition ${styles}`}>
      {children}
    </Link>
  );
}

export function CtaBand({
  title,
  body,
  primaryHref = "/contact/",
  primaryLabel = "Schedule a consultation",
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <HorizonAtmosphere tone="dark" />
      <Container className="relative flex flex-col gap-6 py-16 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-white/75">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={primaryHref} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#ea6a0c]">
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link href={secondaryHref} className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold hover:bg-white/10">
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
