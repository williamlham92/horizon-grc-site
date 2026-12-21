import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Horizon GRC and Privacy Advisors collects, uses, and protects information on this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        body="Effective December 20, 2026. This policy describes how Horizon GRC and Privacy Advisors handles information when you visit this website."
      />
      <article className="py-16">
        <Container className="prose-legal max-w-3xl space-y-10 text-[1.02rem] leading-7">
          <section>
            <h2 className="text-2xl font-bold">Introduction</h2>
            <p className="mt-3 text-muted">
              At Horizon GRC and Privacy Advisors (&ldquo;Horizon GRC,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website or contact us about our services.
            </p>
            <p className="mt-3 text-muted">
              We encourage you to read this Privacy Policy carefully. If you have questions, contact us at{" "}
              <a className="font-semibold text-deep" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Who we are</h2>
            <p className="mt-3 text-muted">
              Horizon GRC and Privacy Advisors is the controller of personal information collected through this website. We do not publish a postal address on this site. The contact method for privacy requests is {site.email}.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Information we collect</h2>
            <h3 className="mt-5 text-lg font-bold">Information you provide</h3>
            <p className="mt-2 text-muted">When you contact us or use the privacy readiness assessment, we may receive:</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              <li>Name</li>
              <li>Email address</li>
              <li>Company name</li>
              <li>Service of interest</li>
              <li>The contents of your message</li>
              <li>Assessment answers, and your email if you choose to send us the summary</li>
            </ul>
            <p className="mt-3 text-muted">
              The contact form and assessment run in your browser. They do not store your answers on our servers unless you send them to us by email or through a form service we later configure. Assessment progress may be saved in your browser&apos;s session storage so a refresh does not erase your work.
            </p>
            <h3 className="mt-5 text-lg font-bold">Information collected automatically</h3>
            <p className="mt-2 text-muted">
              Our hosting provider may process technical logs needed to deliver and secure the site, such as IP address, browser type, pages requested, and the date and time of the request. We do not use those logs for advertising.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">How we use information</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              <li>To provide, maintain, and secure this website</li>
              <li>To respond to inquiries and consultation requests</li>
              <li>To send a requested assessment summary or follow up when you ask us to</li>
              <li>To protect against fraud, abuse, and unlawful activity</li>
              <li>To comply with legal obligations</li>
            </ul>
            <p className="mt-3 text-muted">
              Where GDPR or similar law applies, we rely on legitimate interests to operate and secure the site and to respond to business inquiries, consent where you ask us to contact you, and legal obligation where we must retain or disclose information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Cookies and local storage</h2>
            <p className="mt-3 text-muted">
              This website uses only strictly essential cookies and local storage. We do not use advertising cookies, analytics cookies, or similar tracking technologies. We do not sell or share personal information for cross-context behavioral advertising.
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-paper-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Item</th>
                    <th className="px-4 py-3 font-semibold">Purpose</th>
                    <th className="px-4 py-3 font-semibold">Duration</th>
                    <th className="px-4 py-3 font-semibold">Essential</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  <tr className="border-t border-line">
                    <td className="px-4 py-3">theme</td>
                    <td className="px-4 py-3">Remembers light or dark theme</td>
                    <td className="px-4 py-3">Until you clear it</td>
                    <td className="px-4 py-3">Yes</td>
                  </tr>
                  <tr className="border-t border-line">
                    <td className="px-4 py-3">horizon_cookie_notice_ack</td>
                    <td className="px-4 py-3">Remembers that you dismissed the cookie notice</td>
                    <td className="px-4 py-3">Until you clear it</td>
                    <td className="px-4 py-3">Yes</td>
                  </tr>
                  <tr className="border-t border-line">
                    <td className="px-4 py-3">horizon_news_minimized / horizon_news_read_ids</td>
                    <td className="px-4 py-3">Remembers news widget minimize and read state</td>
                    <td className="px-4 py-3">Until you clear it</td>
                    <td className="px-4 py-3">Yes</td>
                  </tr>
                  <tr className="border-t border-line">
                    <td className="px-4 py-3">horizon_assessment_progress</td>
                    <td className="px-4 py-3">Keeps assessment answers during the browser session</td>
                    <td className="px-4 py-3">Session</td>
                    <td className="px-4 py-3">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-muted">
              You can clear local storage in your browser settings. If you do, the site will still work, but theme, notice, news, and assessment preferences will reset.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Global Privacy Control and sale or sharing</h2>
            <p className="mt-3 text-muted">
              We honor Global Privacy Control (GPC) and similar opt-out preference signals as a request to opt out of sale or sharing of personal information and of targeted advertising, to the extent those activities would otherwise occur. Because this website does not sell or share personal information and does not use targeted advertising, a GPC signal does not change how the site operates. You may still contact us at {site.email} to exercise any applicable opt-out right.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">How we share information</h2>
            <p className="mt-3 text-muted">
              We do not sell, rent, or share your personal information with third parties for their marketing purposes. We may share information in these limited circumstances:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              <li>
                <strong>Service providers.</strong> Hosting (currently planned for GitHub Pages), email delivery, and any form provider we later enable. These providers process information only to provide their service.
              </li>
              <li>
                <strong>Legal requirements.</strong> If required by law or a valid request from a public authority.
              </li>
              <li>
                <strong>Business transfers.</strong> If we are involved in a merger, acquisition, or sale of assets, information may transfer as part of that transaction.
              </li>
              <li>
                <strong>Consent.</strong> When you ask us to share information or send it to us.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Retention</h2>
            <p className="mt-3 text-muted">
              We keep consultation emails and related correspondence for as long as needed to respond, manage the relationship, and meet legal, accounting, or dispute-resolution needs, then delete or de-identify them. Browser storage remains on your device until you clear it. Hosting logs are retained according to the host&apos;s operational schedule.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Your rights</h2>
            <p className="mt-3 text-muted">
              Depending on where you live, you may have rights to access, correct, delete, or receive a copy of personal information; to opt out of sale, sharing, targeted advertising, or certain profiling; to limit use of sensitive personal information; to appeal a decision; and to be free from discrimination for exercising a privacy right. Authorized agents may submit requests where the law allows.
            </p>
            <p className="mt-3 text-muted">
              Residents of US states with comprehensive privacy laws, including the states listed on our{" "}
              <a className="font-semibold text-deep" href="/us-state-privacy/">
                2026 state privacy reference
              </a>
              , may have additional rights. EEA, UK, and Swiss residents may also have GDPR or UK GDPR rights, including objection, restriction, and withdrawal of consent.
            </p>
            <p className="mt-3 text-muted">
              To exercise a right, email {site.email}. We will verify the request and respond within the time required by applicable law, generally 45 days for many US state laws and one month under GDPR, with extensions where the law permits. If we decline a request, you may appeal by replying to our decision.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">International transfers</h2>
            <p className="mt-3 text-muted">
              We are based in the United States. If you contact us from another country, your information may be processed in the United States. Where required, we use appropriate safeguards for those transfers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Security</h2>
            <p className="mt-3 text-muted">
              We use reasonable technical and organizational measures to protect personal information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Children</h2>
            <p className="mt-3 text-muted">
              This website is not directed to children under 16. We do not knowingly collect personal information from children under 16. If you believe a child has provided information, contact us and we will delete it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Changes</h2>
            <p className="mt-3 text-muted">
              We may update this Privacy Policy from time to time. The effective date at the top of this page will change when we do. Continued use of the website after an update means you have reviewed the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="mt-3 text-muted">
              Horizon GRC and Privacy Advisors
              <br />
              Email:{" "}
              <a className="font-semibold text-deep" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </section>
        </Container>
      </article>
    </>
  );
}
