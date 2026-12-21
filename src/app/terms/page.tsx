import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Horizon GRC and Privacy Advisors website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        body="Effective December 20, 2026. These terms govern use of the Horizon GRC website."
      />
      <article className="py-16">
        <Container className="max-w-3xl space-y-8 leading-7">
          <section>
            <h2 className="text-2xl font-bold">The website</h2>
            <p className="mt-3 text-muted">
              This website provides general information about Horizon GRC and Privacy Advisors and our advisory services. It is not legal advice, a client engagement, or a substitute for advice tailored to your organization.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Assessment tool</h2>
            <p className="mt-3 text-muted">
              The privacy readiness assessment offers general guidance based on the answers you provide and publicly available legislative status information, including the IAPP US State Privacy Legislation Tracker. Results may be incomplete. Confirm applicability, thresholds, and obligations with qualified counsel.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Intellectual property</h2>
            <p className="mt-3 text-muted">
              Horizon GRC names, logos, and site content are owned by Horizon GRC and Privacy Advisors or used with attribution. The IAPP map and chart remain the property of the International Association of Privacy Professionals and are shown for reference with source credit.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Acceptable use</h2>
            <p className="mt-3 text-muted">
              Do not misuse the website, attempt to disrupt it, or use it to send unlawful, harmful, or misleading material.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Disclaimer</h2>
            <p className="mt-3 text-muted">
              The website is provided as is. To the fullest extent permitted by law, Horizon GRC disclaims warranties of merchantability, fitness for a particular purpose, and non-infringement, and is not liable for indirect or consequential damages arising from use of the site.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="mt-3 text-muted">
              Questions about these terms:{" "}
              <a className="font-semibold text-deep" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </section>
        </Container>
      </article>
    </>
  );
}
