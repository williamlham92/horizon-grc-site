"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { domains, maturityScale, sectors, type MaturityValue } from "@/data/questionnaire";
import { iapp, lawForState, usStates } from "@/data/state-privacy";
import {
  applicableLaws,
  emptyAnswers,
  maturityResult,
  practiceFlags,
  summaryText,
  type AssessmentAnswers,
} from "@/lib/assessment";
import { site } from "@/lib/site";

const STORAGE_KEY = "horizon_assessment_progress";

const steps = [
  "intro",
  "data",
  "footprint",
  "states",
  "practices",
  "sectors",
  "maturity",
  "results",
] as const;

type Step = (typeof steps)[number];

export function PrivacyAssessment() {
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<AssessmentAnswers>(emptyAnswers);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { step: Step; answers: AssessmentAnswers };
        queueMicrotask(() => {
          if (parsed.answers) setAnswers({ ...emptyAnswers, ...parsed.answers });
          if (parsed.step) setStep(parsed.step);
          setHydrated(true);
        });
        return;
      }
    } catch {
      /* ignore */
    }
    queueMicrotask(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, answers }));
  }, [step, answers, hydrated]);

  const visibleSteps = useMemo(() => {
    if (answers.collectData === "no") return ["intro", "data", "results"] as Step[];
    if (answers.serveUS === "no") return steps.filter((item) => item !== "states");
    return [...steps];
  }, [answers.collectData, answers.serveUS]);

  const index = Math.max(0, visibleSteps.indexOf(step));
  const progress = step === "intro" ? 0 : Math.round((index / (visibleSteps.length - 1)) * 100);

  function update<K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function go(next: Step) {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function next() {
    if (step === "data" && answers.collectData === "no") return go("results");
    if (step === "footprint" && answers.serveUS !== "yes") return go("practices");
    const current = visibleSteps.indexOf(step);
    go(visibleSteps[Math.min(current + 1, visibleSteps.length - 1)]);
  }

  function back() {
    const current = visibleSteps.indexOf(step);
    go(visibleSteps[Math.max(current - 1, 0)]);
  }

  const filteredStates = usStates.filter((state) =>
    `${state.name} ${state.abbr}`.toLowerCase().includes(query.toLowerCase()),
  );

  const laws = applicableLaws(answers);
  const maturity = maturityResult(answers);
  const flags = practiceFlags(answers);
  const summary = summaryText(answers);
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Privacy readiness summary")}&body=${encodeURIComponent(summary)}`;

  return (
    <div className="rounded-[2rem] border border-line bg-paper-2 p-5 shadow-[0_18px_50px_rgba(12,27,58,0.06)] md:p-8">
      {step !== "intro" ? (
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-muted">
            <span>
              Step {index} of {visibleSteps.length - 1}
            </span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-deep transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      ) : null}

      {step === "intro" ? (
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-deep">About 4 minutes</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Privacy readiness assessment</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Answer a short set of questions about where you operate, how you use personal data, and how mature your program is. You will receive a law-review list, a maturity score, and a domain breakdown. Answers stay in this browser session.
          </p>
          <p className="mt-3 text-sm text-muted">
            This tool provides general guidance and is not a substitute for legal advice. See our{" "}
            <Link href="/privacy-policy/" className="font-semibold text-deep hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
          <button type="button" onClick={() => go("data")} className="mt-8 rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-white">
            Start assessment
          </button>
        </div>
      ) : null}

      {step === "data" ? (
        <Question title="Does your organization collect or process personal data?">
          <YesNo value={answers.collectData} onChange={(value) => update("collectData", value)} />
        </Question>
      ) : null}

      {step === "footprint" ? (
        <div className="space-y-8">
          <Question title="Do you offer goods or services to, or monitor, people in the EU or EEA?">
            <YesNo value={answers.serveEU} onChange={(value) => update("serveEU", value)} />
          </Question>
          <Question title="Do you offer goods or services to, or monitor, people in the United Kingdom?">
            <YesNo value={answers.serveUK} onChange={(value) => update("serveUK", value)} />
          </Question>
          <Question title="Do you operate or have customers in the United States?">
            <YesNo value={answers.serveUS} onChange={(value) => update("serveUS", value)} />
          </Question>
        </div>
      ) : null}

      {step === "states" ? (
        <div>
          <h2 className="text-2xl font-bold">Where in the United States do you operate or have customers?</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Use the 2026 IAPP map as a reference, then select every state that applies. Signed laws are marked. Applicability still depends on statutory thresholds.
          </p>
          <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-black ring-1 ring-white/10">
            <Image
              src={iapp.mapSrc}
              alt="IAPP US State Privacy Legislation Tracker 2026"
              width={2500}
              height={1406}
              className="h-auto w-full"
            />
          </div>
          <p className="mt-2 text-xs text-muted">
            Source: IAPP US State Privacy Legislation Tracker (Last updated: {iapp.lastUpdated}).{" "}
            <Link href="/us-state-privacy/" className="font-semibold text-deep hover:underline">
              Open the full reference table
            </Link>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search states"
              className="min-w-48 flex-1 rounded-xl border border-line bg-paper px-3 py-2 text-sm"
            />
            <button
              type="button"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              onClick={() => update("states", usStates.map((state) => state.abbr))}
            >
              Select all
            </button>
            <button
              type="button"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              onClick={() => update("states", [])}
            >
              Clear
            </button>
          </div>
          <div className="mt-4 grid max-h-80 grid-cols-2 gap-2 overflow-y-auto md:grid-cols-3">
            {filteredStates.map((state) => {
              const law = lawForState(state.abbr);
              const checked = answers.states.includes(state.abbr);
              return (
                <label key={state.abbr} className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-2 text-sm ${checked ? "border-deep bg-deep/5" : "border-line"}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      update(
                        "states",
                        checked ? answers.states.filter((item) => item !== state.abbr) : [...answers.states, state.abbr],
                      )
                    }
                  />
                  <span>
                    {state.name}
                    {law ? (
                      <span className="mt-1 block text-[11px] uppercase tracking-[0.12em] text-deep">
                        {law.status === "in-force" ? "Signed · in force" : `Signed · ${law.effective}`}
                      </span>
                    ) : null}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      ) : null}

      {step === "practices" ? (
        <div className="space-y-8">
          <Question title="Do you sell or share personal data, including for advertising?">
            <YesNo value={answers.sellsOrShares} onChange={(value) => update("sellsOrShares", value)} />
          </Question>
          <Question title="Do you use personal data for targeted advertising?">
            <YesNo value={answers.targetedAds} onChange={(value) => update("targetedAds", value)} />
          </Question>
          <Question title="Do you process sensitive personal data?">
            <YesNo value={answers.sensitiveData} onChange={(value) => update("sensitiveData", value)} />
          </Question>
          <Question title="Do you collect personal data from children or teens?">
            <YesNo value={answers.children} onChange={(value) => update("children", value)} />
          </Question>
          <Question title="Do you use AI or automated decision-making that affects people?">
            <YesNo value={answers.usesAI} onChange={(value) => update("usesAI", value)} />
          </Question>
          <Question title="Do your websites and apps honor Global Privacy Control signals?">
            <div className="flex flex-wrap gap-2">
              {(["yes", "no", "unsure"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => update("honorsGPC", value)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    answers.honorsGPC === value ? "bg-deep text-white" : "border border-line"
                  }`}
                >
                  {value === "unsure" ? "Not sure" : value === "yes" ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </Question>
        </div>
      ) : null}

      {step === "sectors" ? (
        <div>
          <h2 className="text-2xl font-bold">Which sectors or activities apply?</h2>
          <p className="mt-3 text-sm text-muted">Select all that apply. Sector rules can apply even when a comprehensive state law does not.</p>
          <div className="mt-5 grid gap-2 md:grid-cols-2">
            {sectors.map((sector) => {
              const checked = answers.sectors.includes(sector.id);
              return (
                <label key={sector.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 text-sm ${checked ? "border-deep bg-deep/5" : "border-line"}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      update(
                        "sectors",
                        checked ? answers.sectors.filter((item) => item !== sector.id) : [...answers.sectors, sector.id],
                      )
                    }
                  />
                  <span>
                    <span className="font-semibold">{sector.label}</span>
                    <span className="mt-1 block text-muted">{sector.law}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      ) : null}

      {step === "maturity" ? (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold">How mature is the program today?</h2>
            <p className="mt-3 text-sm text-muted">Rate each practice. The score is a readiness indicator, not a legal determination.</p>
          </div>
          {domains.map((domain) => (
            <section key={domain.id} className="rounded-2xl border border-line p-4">
              <h3 className="font-bold">{domain.title}</h3>
              <div className="mt-4 space-y-5">
                {domain.questions.map((question) => (
                  <div key={question.id}>
                    <p className="text-sm leading-6">{question.prompt}</p>
                    <div className="mt-2 grid gap-2 md:grid-cols-4">
                      {maturityScale.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() =>
                            update("maturity", { ...answers.maturity, [question.id]: option.value as MaturityValue })
                          }
                          className={`rounded-xl border px-3 py-2 text-left text-sm ${
                            answers.maturity[question.id] === option.value ? "border-deep bg-deep/5" : "border-line"
                          }`}
                        >
                          <span className="font-semibold">{option.label}</span>
                          <span className="mt-1 block text-xs text-muted">{option.hint}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}

      {step === "results" ? (
        <div className="print-block">
          <h2 className="text-3xl font-bold tracking-tight">Your readiness summary</h2>
          {answers.collectData === "no" ? (
            <p className="mt-4 leading-7 text-muted">
              Based on your responses, privacy laws likely do not apply yet, but good data practices are still recommended. Implementing privacy best practices can build trust, prepare you for future regulatory changes, protect the organization from data breaches, and create a competitive advantage.
            </p>
          ) : (
            <>
              <div className="mt-6 grid gap-4 md:grid-cols-[12rem_1fr]">
                <div className="rounded-3xl bg-navy p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/70">Maturity</p>
                  <p className="mt-2 text-5xl font-extrabold">{maturity.overall}</p>
                  <p className="mt-1 text-sm">{maturity.label}</p>
                </div>
                <div className="space-y-3">
                  {maturity.domains.map((domain) => (
                    <div key={domain.id}>
                      <div className="flex justify-between text-sm">
                        <span>{domain.title}</span>
                        <span className="font-semibold">{domain.score}</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-line">
                        <div className="h-full rounded-full bg-deep" style={{ width: `${domain.score}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="mt-10 text-xl font-bold">Laws and regimes to review</h3>
              {laws.length ? (
                <div className="mt-4 grid gap-3">
                  {laws.map((law) => (
                    <article key={law.id} className="rounded-2xl border border-line p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold">{law.title}</h4>
                        <span className="rounded-full bg-deep/10 px-2 py-0.5 text-xs font-semibold text-deep">{law.status}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-muted">{law.detail}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted">
                  No specific privacy laws were identified from these answers. That does not guarantee you are exempt from all privacy regulations.
                </p>
              )}

              {flags.length ? (
                <div className="mt-8">
                  <h3 className="text-xl font-bold">Priority observations</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                    {flags.map((flag) => (
                      <li key={flag} className="border-l-2 border-accent pl-3">
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-8">
                <h3 className="text-xl font-bold">Where to focus next</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {maturity.weakest.map((domain) => (
                    <Link
                      key={domain.id}
                      href={`/services/${domain.service}/`}
                      className="rounded-full border border-line px-3 py-1.5 text-sm font-semibold hover:border-deep"
                    >
                      {domain.title}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="no-print mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => window.print()} className="rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-white">
              Print or save PDF
            </button>
            <button
              type="button"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold"
              onClick={() => {
                const blob = new Blob([summary], { type: "text/plain" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "horizon-privacy-readiness-summary.txt";
                link.click();
                URL.revokeObjectURL(url);
              }}
            >
              Download summary
            </button>
            <button
              type="button"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold"
              onClick={async () => {
                await navigator.clipboard.writeText(summary);
                setCopied(true);
              }}
            >
              Copy summary
            </button>
            <a href={mailto} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold">
              Email {site.email}
            </a>
            <Link href="/contact/" className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold">
              Schedule a consultation
            </Link>
          </div>
          {copied ? <p className="mt-3 text-sm text-deep">Summary copied.</p> : null}
          <p className="mt-6 text-sm leading-6 text-muted">
            This tool provides general guidance and is not a substitute for legal advice. Consult with a privacy professional for a comprehensive assessment.
          </p>
        </div>
      ) : null}

      {step !== "intro" && step !== "results" ? (
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={back} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold">
            Back
          </button>
          <button
            type="button"
            onClick={next}
            disabled={!canContinue(step, answers)}
            className="rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      ) : null}

      {step === "results" ? (
        <div className="no-print mt-6">
          <button
            type="button"
            className="text-sm font-semibold text-deep hover:underline"
            onClick={() => {
              setAnswers(emptyAnswers);
              setStep("intro");
              sessionStorage.removeItem(STORAGE_KEY);
            }}
          >
            Start over
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function YesNo({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: "yes" | "no") => void;
}) {
  return (
    <div className="flex gap-2">
      {(["yes", "no"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-full px-5 py-2 text-sm font-semibold ${
            value === option ? "bg-deep text-white" : "border border-line"
          }`}
        >
          {option === "yes" ? "Yes" : "No"}
        </button>
      ))}
    </div>
  );
}

function canContinue(step: Step, answers: AssessmentAnswers) {
  if (step === "data") return Boolean(answers.collectData);
  if (step === "footprint") return Boolean(answers.serveEU && answers.serveUK && answers.serveUS);
  if (step === "practices") {
    return Boolean(
      answers.sellsOrShares &&
        answers.targetedAds &&
        answers.sensitiveData &&
        answers.children &&
        answers.usesAI &&
        answers.honorsGPC,
    );
  }
  if (step === "maturity") {
    return domains.every((domain) => domain.questions.every((question) => answers.maturity[question.id] !== undefined));
  }
  return true;
}
