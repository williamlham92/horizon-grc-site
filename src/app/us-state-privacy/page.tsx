import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHero } from "@/components/ui";
import { activeBills, iapp, mapStatuses, signedLaws } from "@/data/state-privacy";

export const metadata: Metadata = {
  title: "US State Privacy Legislation 2026",
  description:
    "Official 2026 IAPP US State Privacy Legislation map and a reference table of signed comprehensive state privacy laws.",
};

export default function StatePrivacyPage() {
  const inForce = signedLaws.filter((law) => law.status === "in-force").length;
  const upcoming = signedLaws.filter((law) => law.status === "upcoming").length;

  return (
    <>
      <PageHero
        eyebrow="Reference"
        title="US state privacy legislation, 2026"
        body="The official IAPP tracker map, last updated 30 November 2026, paired with a reference table of signed comprehensive state privacy laws, enactment years, and effective dates."
      />
      <section className="py-16">
        <Container>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-black shadow-[0_18px_50px_rgba(0,0,0,0.28)] ring-1 ring-white/10">
            <Image
              src={iapp.mapSrc}
              alt="IAPP US State Privacy Legislation Tracker 2026, last updated 30 November 2026"
              width={2500}
              height={1406}
              className="h-auto w-full"
              priority
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <p>
              Source:{" "}
              <a href={iapp.trackerUrl} className="font-semibold text-deep hover:underline" target="_blank" rel="noopener noreferrer">
                IAPP US State Privacy Legislation Tracker
              </a>{" "}
              (Last updated: {iapp.lastUpdated}).
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={iapp.mapZoomSrc} className="font-semibold text-deep hover:underline" target="_blank" rel="noopener noreferrer">
                Open larger map
              </a>
              <a href={iapp.chartSrc} className="font-semibold text-deep hover:underline" target="_blank" rel="noopener noreferrer">
                Download 2026 chart PDF
              </a>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">{iapp.floridaNote}</p>
        </Container>
      </section>

      <section className="border-y border-line bg-paper-2 py-16">
        <Container>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Signed comprehensive laws</h2>
              <p className="mt-2 text-muted">
                IAPP lists {signedLaws.length} signed laws. As of 20 December 2026, {inForce} are in force and {upcoming} have future effective dates.
              </p>
            </div>
          </div>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-paper">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-paper-2 text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="px-4 py-3">State</th>
                  <th className="px-4 py-3">Bill</th>
                  <th className="px-4 py-3">Law</th>
                  <th className="px-4 py-3">Enacted</th>
                  <th className="px-4 py-3">Effective</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {signedLaws.map((law) => (
                  <tr key={law.abbr} className="border-t border-line align-top">
                    <td className="px-4 py-3 font-semibold">{law.state}</td>
                    <td className="px-4 py-3">{law.bill}</td>
                    <td className="px-4 py-3">
                      {law.law}
                      {law.thresholds ? <p className="mt-1 text-xs leading-5 text-muted">Published thresholds: {law.thresholds}</p> : null}
                      {law.notes ? <p className="mt-1 text-xs leading-5 text-muted">{law.notes}</p> : null}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{law.enacted}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{law.effective}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${
                          law.status === "in-force" ? "bg-deep/10 text-deep" : "bg-accent/15 text-accent"
                        }`}
                      >
                        {law.status === "in-force" ? "In force" : "Upcoming"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            Thresholds are listed only where they were confirmed from the 2026 sources cited on this page. Confirm applicability against the statute before relying on any figure.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-8 md:grid-cols-2">
          <article className="rounded-3xl border border-line bg-paper-2 p-6">
            <h2 className="text-2xl font-bold">Other map statuses</h2>
            <dl className="mt-4 space-y-3 text-sm leading-6">
              <div>
                <dt className="font-semibold">In committee</dt>
                <dd className="text-muted">{mapStatuses.inCommittee.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold">Inactive bills</dt>
                <dd className="text-muted">{mapStatuses.inactive.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold">No comprehensive bills introduced</dt>
                <dd className="text-muted">{mapStatuses.none.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold">District of Columbia</dt>
                <dd className="text-muted">Labelled on the map and shown in a neutral color.</dd>
              </div>
            </dl>
          </article>
          <article className="rounded-3xl border border-line bg-paper-2 p-6">
            <h2 className="text-2xl font-bold">Active bills on the IAPP chart</h2>
            <ul className="mt-4 space-y-4 text-sm leading-6">
              {activeBills.map((bill) => (
                <li key={bill.abbr}>
                  <p className="font-semibold">
                    {bill.state}: {bill.bills}
                  </p>
                  <p className="text-muted">{bill.name}</p>
                  {bill.note ? <p className="mt-1 text-muted">{bill.note}</p> : null}
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </section>
    </>
  );
}
