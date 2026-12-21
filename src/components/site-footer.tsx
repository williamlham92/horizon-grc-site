"use client";

import Link from "next/link";
import { HorizonLogo } from "@/components/logo";
import { services } from "@/data/services";
import { site } from "@/lib/site";

export function SiteFooter() {
  function reopenNotice() {
    localStorage.removeItem("horizon_cookie_notice_ack");
    window.dispatchEvent(new Event("horizon-cookie-notice"));
  }

  return (
    <footer className="relative z-10 mt-auto border-t border-line bg-paper-2/90">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <HorizonLogo tagline={false} />
          <p className="mt-3 text-sm text-muted">and Privacy Advisors</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            Privacy, GRC, and AI governance advisory for organizations that treat trust as operating infrastructure.
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about/" className="hover:text-deep">About</Link></li>
            <li><Link href="/services/" className="hover:text-deep">Services</Link></li>
            <li><Link href="/case-studies/" className="hover:text-deep">Case studies</Link></li>
            <li><Link href="/us-state-privacy/" className="hover:text-deep">US state privacy</Link></li>
            <li><Link href="/enforcement-heatmap/" className="hover:text-deep">Enforcement heatmap</Link></li>
            <li><Link href="/privacy-checklist/" className="hover:text-deep">Readiness assessment</Link></li>
            <li><Link href="/contact/" className="hover:text-deep">Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}/`} className="hover:text-deep">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-deep">
                {site.email}
              </a>
            </li>
            <li className="text-muted">{site.hours.weekday}</li>
            <li className="text-muted">{site.hours.weekend}</li>
          </ul>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Legal</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/privacy-policy/" className="hover:text-deep">Privacy Policy</Link></li>
            <li><Link href="/terms/" className="hover:text-deep">Terms of Use</Link></li>
            <li>
              <button type="button" onClick={reopenNotice} className="hover:text-deep">
                Cookie notice
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[1400px] px-5 py-5 text-sm text-muted md:px-8">
          © {site.year} Horizon GRC and Privacy Advisors. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
