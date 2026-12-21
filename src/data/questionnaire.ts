export type MaturityValue = 0 | 1 | 2 | 3;

export const maturityScale: { value: MaturityValue; label: string; hint: string }[] = [
  { value: 0, label: "Not in place", hint: "No consistent practice yet" },
  { value: 1, label: "Emerging", hint: "Informal or partial coverage" },
  { value: 2, label: "Established", hint: "Documented and operating" },
  { value: 3, label: "Embedded", hint: "Measured and continuously improved" },
];

export const sectors = [
  { id: "healthcare", label: "Healthcare", law: "HIPAA" },
  { id: "biotech", label: "Biotech / Clinical Research", law: "Common Rule" },
  { id: "health-apps", label: "Health Apps (non-HIPAA)", law: "FTC Health Breach Notification Rule" },
  { id: "financial", label: "Financial Services", law: "GLBA" },
  { id: "education", label: "Education", law: "FERPA" },
  { id: "children", label: "Children's Products, EdTech, Games", law: "COPPA" },
  { id: "retail", label: "Retail & eCommerce", law: "PCI DSS" },
  { id: "telecom", label: "Telecommunications & ISPs", law: "CPNI" },
  { id: "adtech", label: "Online Advertising & AdTech", law: "Industry self-regulatory programs (NAI / DAA / IAB)" },
  { id: "auto", label: "Automotive & Smart Vehicles", law: "UNECE WP.29" },
  { id: "ai", label: "AI / ML products", law: "AI governance obligations" },
];

export const domains = [
  {
    id: "governance",
    title: "Program governance",
    service: "privacy-program",
    questions: [
      {
        id: "gov-owner",
        prompt: "Is there a named privacy owner with authority to set policy and escalate risk?",
      },
      {
        id: "gov-review",
        prompt: "Does leadership review privacy risk, incidents, and program progress on a regular cadence?",
      },
    ],
  },
  {
    id: "rights",
    title: "Notices and consumer rights",
    service: "privacy-assessments",
    questions: [
      {
        id: "rights-notice",
        prompt: "Are privacy notices current for the jurisdictions, products, and audiences you serve?",
      },
      {
        id: "rights-dsar",
        prompt: "Can you fulfill access, correction, deletion, and portability requests within statutory timelines?",
      },
    ],
  },
  {
    id: "gpc",
    title: "Consent, GPC, and opt-out",
    service: "privacy-technology",
    questions: [
      {
        id: "gpc-honor",
        prompt: "Do websites and apps honor Global Privacy Control and other opt-out preference signals?",
      },
      {
        id: "gpc-sale",
        prompt: "Are sale, sharing, and targeted-advertising opt-outs implemented, tested, and easy to find?",
      },
    ],
  },
  {
    id: "inventory",
    title: "Data inventory and minimization",
    service: "data-discovery",
    questions: [
      {
        id: "inv-map",
        prompt: "Do you maintain a current inventory of systems, purposes, and owners for personal data?",
      },
      {
        id: "inv-retain",
        prompt: "Are retention and deletion schedules applied in practice, not only written in policy?",
      },
    ],
  },
  {
    id: "vendors",
    title: "Vendor and third-party risk",
    service: "third-party-risk",
    questions: [
      {
        id: "vendor-tier",
        prompt: "Are vendors tiered by privacy risk before onboarding, including AI tools and subprocessors?",
      },
      {
        id: "vendor-monitor",
        prompt: "Do contracts and ongoing monitoring cover privacy obligations, incidents, and cross-border transfers?",
      },
    ],
  },
  {
    id: "ai",
    title: "AI governance",
    service: "ai-governance",
    questions: [
      {
        id: "ai-inventory",
        prompt: "Are AI and automated decision systems inventoried and assessed before launch?",
      },
      {
        id: "ai-review",
        prompt: "Can people obtain a meaningful explanation or human review of significant automated decisions?",
      },
    ],
  },
] as const;

export function scoreLabel(score: number) {
  if (score >= 85) return "Embedded";
  if (score >= 65) return "Established";
  if (score >= 40) return "Developing";
  return "Foundational";
}
