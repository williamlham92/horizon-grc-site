import { domains, scoreLabel, sectors, type MaturityValue } from "@/data/questionnaire";
import { lawForState, signedLaws } from "@/data/state-privacy";

export type AssessmentAnswers = {
  collectData: "yes" | "no" | "";
  serveEU: "yes" | "no" | "";
  serveUK: "yes" | "no" | "";
  serveUS: "yes" | "no" | "";
  states: string[];
  sectors: string[];
  sellsOrShares: "yes" | "no" | "";
  targetedAds: "yes" | "no" | "";
  sensitiveData: "yes" | "no" | "";
  children: "yes" | "no" | "";
  usesAI: "yes" | "no" | "";
  honorsGPC: "yes" | "no" | "unsure" | "";
  maturity: Record<string, MaturityValue | undefined>;
};

export const emptyAnswers: AssessmentAnswers = {
  collectData: "",
  serveEU: "",
  serveUK: "",
  serveUS: "",
  states: [],
  sectors: [],
  sellsOrShares: "",
  targetedAds: "",
  sensitiveData: "",
  children: "",
  usesAI: "",
  honorsGPC: "",
  maturity: {},
};

export type LawFinding = {
  id: string;
  title: string;
  group: string;
  status: string;
  detail: string;
};

export function applicableLaws(answers: AssessmentAnswers): LawFinding[] {
  if (answers.collectData !== "yes") return [];
  const findings: LawFinding[] = [];

  if (answers.serveEU === "yes") {
    findings.push({
      id: "gdpr",
      title: "GDPR",
      group: "International",
      status: "In force",
      detail: "You indicated that you serve residents of the European Union or EEA.",
    });
  }
  if (answers.serveUK === "yes") {
    findings.push({
      id: "uk-gdpr",
      title: "UK GDPR",
      group: "International",
      status: "In force",
      detail: "You indicated that you serve residents of the United Kingdom.",
    });
  }

  if (answers.serveUS === "yes") {
    for (const abbr of answers.states) {
      const law = lawForState(abbr);
      if (law) {
        findings.push({
          id: law.abbr,
          title: `${law.law} (${law.state})`,
          group: "US state",
          status: law.status === "in-force" ? "In force" : `Upcoming · ${law.effective}`,
          detail: `${law.bill}. Enacted ${law.enacted}. Effective ${law.effective}. Applicability depends on statutory thresholds and exemptions.`,
        });
      } else if (abbr === "FL") {
        findings.push({
          id: "FL",
          title: "Florida Digital Bill of Rights",
          group: "US state",
          status: "Outside IAPP comprehensive scope",
          detail:
            "IAPP does not count Florida's Digital Bill of Rights as a comprehensive privacy law. Coverage is narrower and generally tied to very large businesses that also meet additional criteria.",
        });
      }
    }
  }

  for (const sectorId of answers.sectors) {
    const sector = sectors.find((item) => item.id === sectorId);
    if (sector) {
      findings.push({
        id: sector.id,
        title: sector.law,
        group: "Sector",
        status: "Review applicability",
        detail: `You selected ${sector.label}. Sector rules can apply even when a comprehensive state law does not.`,
      });
    }
  }

  return findings;
}

export function maturityResult(answers: AssessmentAnswers) {
  const domainScores = domains.map((domain) => {
    const values = domain.questions
      .map((question) => answers.maturity[question.id])
      .filter((value): value is MaturityValue => value !== undefined);
    const average = values.length
      ? values.reduce<number>((sum, value) => sum + value, 0) / values.length
      : 0;
    const score = Math.round((average / 3) * 100);
    return {
      id: domain.id,
      title: domain.title,
      service: domain.service,
      score,
      answered: values.length === domain.questions.length,
    };
  });

  const answered = domainScores.filter((domain) => domain.answered);
  const overall = answered.length
    ? Math.round(answered.reduce((sum, domain) => sum + domain.score, 0) / answered.length)
    : 0;

  return {
    overall,
    label: scoreLabel(overall),
    domains: domainScores,
    weakest: [...domainScores].sort((a, b) => a.score - b.score).slice(0, 3),
  };
}

export function practiceFlags(answers: AssessmentAnswers) {
  const flags: string[] = [];
  if (answers.serveUS === "yes" && (answers.sellsOrShares === "yes" || answers.targetedAds === "yes")) {
    flags.push("Sale, sharing, or targeted advertising can trigger opt-out duties under several US state laws.");
  }
  if (answers.honorsGPC === "no" || answers.honorsGPC === "unsure") {
    flags.push("Global Privacy Control and other opt-out preference signals are an active 2026 enforcement focus.");
  }
  if (answers.sensitiveData === "yes") {
    flags.push("Sensitive data often requires heightened notice, consent, or purpose limits.");
  }
  if (answers.children === "yes") {
    flags.push("Children's and teen data can trigger COPPA and state age-appropriate design or opt-in rules.");
  }
  if (answers.usesAI === "yes") {
    flags.push("AI and automated decision-making should be inventoried, assessed, and governed before and after launch.");
  }
  return flags;
}

export function summaryText(answers: AssessmentAnswers) {
  const laws = applicableLaws(answers);
  const maturity = maturityResult(answers);
  const lines = [
    "Horizon GRC privacy readiness summary",
    "This summary is general guidance, not legal advice.",
    "",
    `Collects or processes personal data: ${answers.collectData || "not answered"}`,
    `EU/EEA: ${answers.serveEU || "not answered"}`,
    `UK: ${answers.serveUK || "not answered"}`,
    `United States: ${answers.serveUS || "not answered"}`,
    `States: ${answers.states.join(", ") || "none selected"}`,
    `Sectors: ${answers.sectors.join(", ") || "none selected"}`,
    "",
    `Maturity score: ${maturity.overall} (${maturity.label})`,
    ...maturity.domains.map((domain) => `- ${domain.title}: ${domain.score}`),
    "",
    "Laws and regimes to review:",
    ...(laws.length ? laws.map((law) => `- ${law.title} [${law.status}]`) : ["- None identified from the answers provided"]),
    "",
    ...practiceFlags(answers).map((flag) => `- ${flag}`),
  ];
  return lines.join("\n");
}

export function signedLawCount() {
  return signedLaws.length;
}
