export type CaseStudy = {
  slug: string;
  industry: string;
  cardTitle: string;
  cardSummary: string;
  title: string;
  subtitle: string;
  focus: string;
  sections: { heading: string; body?: string; bullets?: string[]; phases?: { title: string; bullets: string[] }[] }[];
  details: { label: string; value: string }[];
  related: string[];
  closing: { title: string; body: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "government-privacy-program",
    industry: "Government",
    cardTitle: "Countywide Privacy Program for a Large Government Agency",
    cardSummary:
      "Unified privacy governance across 35+ departments to create a scalable, regulation-ready privacy program.",
    title: "Countywide Privacy Program Strategy for a Large U.S. Government Entity",
    subtitle:
      "How we helped a large U.S. county government establish a unified privacy program across 35+ departments serving millions of residents.",
    focus: "Privacy Program Development",
    sections: [
      {
        heading: "Background",
        body: "A large U.S. county government—comprising over 35 departments—was responsible for delivering services to millions of residents, many of whom are members of vulnerable or underserved populations. While the agency had a designated Office of Privacy, privacy practices varied widely across departments. There was no formalized countywide governance, and privacy policies, assessments, and documentation efforts lacked consistency.",
      },
      {
        heading: "Challenge",
        bullets: [
          "Disparate privacy policies and procedures across departments",
          "No standard process for Privacy Impact Assessments (PIAs) or vendor privacy reviews",
          "Absence of a central privacy governance structure or oversight body",
          "Inconsistent use of data mapping, retention, and incident response practices",
          "Limited visibility into departmental privacy maturity and gaps",
        ],
      },
      {
        heading: "Solution",
        body: "A comprehensive privacy program development engagement was led to deliver both centralized strategy and department-specific support. To accommodate the structure of the county, a federated governance model was implemented—empowering departments to manage their own operations while aligning to minimum privacy requirements and guardrails established at the countywide level. Key activities included:",
        bullets: [
          "Reviewing and synthesizing privacy-related documentation from 30+ departments",
          "Delivering a Countywide Privacy Program Summary Report highlighting key trends, leading practices, and capability gaps",
          "Creating a centralized privacy roadmap with department-level milestones to support phased rollout",
          "Defining a federated privacy governance framework with a shared vision and minimum standards for all departments, and department-specific flexibility to implement controls tailored to their data and systems",
          "Designing the structure and charter for a cross-departmental privacy governance committee",
          "Developing implementation playbooks for Privacy by Design integration, vendor privacy risk and third-party due diligence, data retention and disposal for PI, PII, and PHI, and incident response coordination and escalation pathways",
          "Building a dynamic Power BI dashboard to help leadership track program maturity, compliance metrics, and roadmap progress",
        ],
      },
      {
        heading: "Outcomes",
        bullets: [
          "Established a unified privacy vision with buy-in from executive leadership and departmental stakeholders",
          "Created a scalable, federated governance model that respects departmental autonomy while ensuring baseline compliance",
          "Delivered a countywide privacy roadmap aligned with CCPA, HIPAA, GDPR, and emerging AI/data regulations",
          "Developed reusable privacy templates, workflows, and tools to sustain adoption",
          "Transitioned the agency from reactive privacy operations to a proactive, programmatic model",
        ],
      },
      {
        heading: "Takeaway",
        body: "Public-sector complexity doesn't have to slow down progress. With the right structure, support, and strategic alignment, even highly decentralized organizations can mature privacy operations and embed sustainable governance at scale.",
      },
    ],
    details: [
      { label: "Client", value: "Public Sector / Government Agency" },
      { label: "Industry", value: "Government / Public Administration" },
    ],
    related: ["telecom-incident-response", "utility-privacy-technology", "k12-privacy-training"],
    closing: {
      title: "Ready to transform your privacy program?",
      body: "Contact us today to discuss how we can help your organization establish a comprehensive privacy program tailored to your unique needs.",
    },
  },
  {
    slug: "utility-privacy-technology",
    industry: "Utilities",
    cardTitle: "Privacy Technology Enablement at a Regional Utility Provider",
    cardSummary:
      "Modernizing privacy operations for a utility serving 3.5 million customers through integrated technology solutions.",
    title: "Privacy Technology Enablement at a Regional Utility Provider",
    subtitle:
      "How we helped a utility provider serving 3.5 million customers modernize their privacy program while maintaining operational continuity.",
    focus: "Privacy Technology Enablement",
    sections: [
      {
        heading: "Client overview",
        body: "A regional utility provider serving over 3.5 million electricity and water customers sought to modernize its data privacy program in response to growing regulatory expectations and internal digital transformation initiatives. As a highly regulated infrastructure organization, the client needed to ensure privacy compliance while maintaining operational continuity and stakeholder trust.",
      },
      {
        heading: "Business challenges",
        body: "The utility's decentralized operations and aging systems created a fragmented privacy landscape:",
        bullets: [
          "No mechanism to manage cookie consent across digital touchpoints",
          "Manual and delayed DSAR fulfillment due to disconnected business systems",
          "Limited visibility into personal data locations, usage, and system flows",
          "PTA and PIA activities were inconsistent and lacked formal triggers",
          "Privacy ownership and accountability were unclear across business and IT units",
        ],
      },
      {
        heading: "Approach and solution",
        body: "The project was executed through a phased, domain-specific implementation model, with change management integrated continuously across all privacy workstreams to ensure adoption and operational alignment.",
        phases: [
          {
            title: "Consent and cookie governance",
            bullets: [
              "Enabled cookie consent banners and opt-out mechanisms across web, mobile, and authenticated portals",
              "Developed a cookie categorization framework and compliance monitoring dashboard",
              "Collaborated with marketing and digital teams through guided workshops",
              "Developed governance SOPs and knowledge articles for ongoing management",
            ],
          },
          {
            title: "Data mapping, discovery and cataloging",
            bullets: [
              "Conducted automated and manual data discovery across cloud, on-prem, and legacy systems",
              "Developed a unified data mapping model covering customer, employee, and operational data",
              "Tagged high-risk data types (utility usage, financials, geolocation, medical accommodations) and documented data flows between 800+ systems and databases",
              "Created a searchable privacy data catalog with system owners and processing purposes",
              "Partnered with IT, data governance, and cybersecurity to validate mapping and define ownership",
              "Established ongoing data review checkpoints as part of IT change management processes",
            ],
          },
          {
            title: "Privacy impact assessment lifecycle",
            bullets: [
              "Designed dynamic PTA and PIA templates tailored to system, project, and procurement types",
              "Embedded privacy assessments into existing project intake, contract approval, and change request workflows",
              "Created scoring logic to flag sensitive data types, third-party involvement, and high-risk use cases",
              "Delivered department-specific training for project managers, procurement, and legal staff",
              "Developed real-time dashboards for assessment status, volume, and risk trends",
            ],
          },
          {
            title: "Data subject access requests",
            bullets: [
              "Centralized DSAR intake via a unified workflow for consumers and employees",
              "Automated record retrieval and redaction processes for core data systems",
              "Integrated validation, routing, and escalation protocols to meet regulatory deadlines",
              "Rolled out role-specific training for legal, customer service, and technical teams",
              "Built an internal guidance center and escalation directory to support consistent response",
            ],
          },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Reduced DSAR fulfillment time from 26 days to under 5 days on average",
          "Mapped and documented over 800 systems and databases handling personal and operational data",
          "Achieved a 3x increase in proactive PIAs initiated before go-live or procurement",
          "Established cookie consent compliance across all digital interfaces",
          "Enabled organization-wide visibility into data flows, ownership, and privacy obligations",
          "Internal teams demonstrated sustained engagement and accountability across legal, IT, and operations",
        ],
      },
      {
        heading: "Key takeaway",
        body: "True privacy enablement in complex enterprises requires more than tools. It demands a cross-functional commitment to operational change, process integration, and sustained ownership—starting with clear data visibility and supported by embedded change management at every stage.",
      },
    ],
    details: [
      { label: "Client", value: "Regional Utility Provider" },
      { label: "Industry", value: "Utilities / Energy" },
    ],
    related: ["government-privacy-program", "telecom-incident-response", "retail-third-party-risk"],
    closing: {
      title: "Ready to modernize your privacy technology?",
      body: "Contact us today to discuss how we can help your organization implement privacy technology solutions that drive both compliance and operational efficiency.",
    },
  },
  {
    slug: "retail-third-party-risk",
    industry: "Retail",
    cardTitle: "Third-Party Privacy Risk Management for a Global Retail Company",
    cardSummary:
      "Transforming vendor oversight to protect customer data across a complex multinational ecosystem.",
    title: "Third-Party Privacy Risk Management for a Global Retail Company",
    subtitle:
      "How we helped a multinational retailer transform their vendor privacy oversight program to protect customer data across a complex ecosystem.",
    focus: "Third-Party Risk Management",
    sections: [
      {
        heading: "Client overview",
        body: "A multinational retail organization operating across North America, Europe, and APAC sought to overhaul its third-party privacy risk management practices. With a sprawling vendor ecosystem supporting logistics, e-commerce, marketing, and IT services, the client faced increasing pressure from internal auditors, regulators, and commercial partners to demonstrate vendor privacy due diligence and effective oversight.",
      },
      {
        heading: "Business challenges",
        body: "The client's decentralized and reactive vendor management model posed several privacy and compliance risks:",
        bullets: [
          "Vendor inventories were fragmented across departments with no centralized source of truth",
          "Onboarding timelines for vendors requiring privacy/security review were unpredictable and delayed critical projects",
          "Due diligence and risk assessments were inconsistent, often based on manual spreadsheets or ad hoc reviews",
          "No system for tracking risk remediation, associated controls, or ongoing compliance monitoring",
        ],
      },
      {
        heading: "Approach and solution",
        body: "A phased third-party privacy risk management (TPRM) initiative was launched, integrating governance, automation, and reporting into a unified vendor oversight program.",
        phases: [
          {
            title: "Inventory centralization and governance design",
            bullets: [
              "Created a centralized, searchable vendor inventory with standardized metadata (data processing activities, business owner, location, data types accessed)",
              "Defined roles and responsibilities for vendor risk ownership across legal, procurement, IT security, and privacy functions",
              "Developed a vendor tiering model to align due diligence depth with inherent risk exposure",
            ],
          },
          {
            title: "Risk assessment framework development",
            bullets: [
              "Designed modular vendor assessments tailored to onboarding, offboarding, and ongoing due diligence",
              "Incorporated risk-based branching logic to determine assessment scope (access to sensitive data, sub-processing, cross-border transfers)",
              "Mapped identified risks to relevant controls from industry-aligned frameworks (ISO 27001, NIST 800-53, GDPR, CPRA)",
              "Developed remediation guidance and standard clauses to integrate into contracting workflows",
            ],
          },
          {
            title: "Technology enablement and workflow automation",
            bullets: [
              "Onboarded an enterprise-grade third-party risk management platform to manage assessments, evidence requests, risk scoring, and audit trails",
              "Integrated the platform with procurement workflows and legal intake forms",
              "Configured automation rules to trigger reviews based on vendor type, region, or changes in services/data scope",
              "Created review dashboards and escalation workflows for high-risk vendor cases",
            ],
          },
          {
            title: "Reporting, monitoring and optimization",
            bullets: [
              "Built real-time dashboards for vendor risk posture, remediation status, and control effectiveness",
              "Aligned reporting outputs with internal audit metrics and external regulatory requirements",
              "Established periodic reassessment cycles and vendor offboarding protocols to maintain hygiene in the inventory",
              "Delivered training and enablement for business units and procurement teams to own and operate core workflows",
            ],
          },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Reduced vendor onboarding timelines by approximately 30% through automation and streamlined assessment routing",
          "Centralized over 2,000 active vendors into a single inventory with complete risk metadata",
          "Established traceable links between vendor risks and control libraries to enable proactive mitigation",
          "Enabled risk and compliance reporting aligned to frameworks such as GDPR, CPRA, and ISO 27001",
          "Created scalable workflows that continue to support multi-region regulatory compliance and internal audit readiness",
        ],
      },
      {
        heading: "Key takeaway",
        body: "Building a mature, sustainable third-party privacy risk program requires more than templates — it requires cross-functional ownership, centralized tooling, and risk-driven automation that connects due diligence directly to real business impact.",
      },
    ],
    details: [
      { label: "Client", value: "Global Retail Organization" },
      { label: "Industry", value: "Retail / E-commerce" },
      { label: "Focus area", value: "Third-Party Risk Management" },
      { label: "Geographic scope", value: "North America, Europe, APAC" },
    ],
    related: ["government-privacy-program", "utility-privacy-technology", "telecom-incident-response"],
    closing: {
      title: "Ready to transform your third-party risk management?",
      body: "Contact us today to discuss how we can help your organization build a scalable, effective vendor oversight program that protects your data and meets regulatory requirements.",
    },
  },
  {
    slug: "telecom-incident-response",
    industry: "Telecommunications",
    cardTitle: "Privacy Incident Simulation & Response Planning",
    cardSummary:
      "Enhancing privacy breach readiness for a national telecom provider serving 15+ million customers.",
    title: "Privacy Incident Simulation & Response Planning for a National Telecom Provider",
    subtitle:
      "How we helped a major telecommunications company enhance its privacy incident readiness through simulation exercises and cross-functional response planning.",
    focus: "Privacy Incident Response",
    sections: [
      {
        heading: "Client overview",
        body: "A national telecommunications provider serving over 15 million customers across mobile, broadband, and streaming services sought to enhance its privacy incident readiness. While the organization had a cybersecurity incident response plan, it lacked a well-defined, cross-functional protocol specific to privacy breaches — especially incidents involving unauthorized access, misuse, or disclosure of personal data.",
      },
      {
        heading: "Business challenges",
        bullets: [
          "Incident response plans were security-centric, with no playbooks tailored to breaches involving PII, sensitive usage data, or communications metadata",
          "No formal process for assessing regulatory notification obligations under state breach laws, CPNI rules, or GDPR",
          "Lack of defined roles and communication workflows between privacy, legal, security, and external relations teams",
          "Executives expressed concern about the company's preparedness for high-visibility privacy events, particularly given scrutiny from regulators and consumer groups",
        ],
      },
      {
        heading: "Approach and solution",
        body: "To build a sustainable, testable incident response framework, a phased strategy was executed with emphasis on cross-functional alignment and scenario-based preparation.",
        phases: [
          {
            title: "Current state evaluation and risk modeling",
            bullets: [
              "Reviewed existing IR documentation and ran interviews with stakeholders from Security, Legal, Privacy, Customer Relations, and Communications",
              "Conducted a comparative analysis against regulatory requirements and best practices (HIPAA, CPRA, 23 NYCRR 500, NIST CSF, GDPR)",
              "Developed a privacy-specific risk matrix to categorize incidents based on affected data types, user volumes, and cross-border exposure",
              "Created a breach escalation map aligned with internal governance thresholds and regulator expectations",
            ],
          },
          {
            title: "Playbook development and internal coordination",
            bullets: [
              "Authored incident playbooks for high-risk breach scenarios including a vendor breach with customer call metadata exposure, a ransomware event affecting billing systems, and internal misuse of location data or content consumption history",
              "Defined roles and responsibilities for each function across the incident lifecycle (discovery, assessment, notification, remediation, postmortem)",
              "Aligned legal and privacy teams on notification triggers based on regulatory timelines (72-hour GDPR rule, 15-day HIPAA window, state-specific thresholds)",
            ],
          },
          {
            title: "Incident simulation and executive engagement",
            bullets: [
              "Conducted two full-length tabletop simulations: one simulating an insider threat exfiltrating customer PII, and one focused on a vendor compromise resulting in mass CPNI disclosure",
              "Real-time incident injects tested decision-making, communications alignment, and regulatory triage",
              "Debriefed executive leadership and issued an After-Action Report with prioritized improvements",
              "Delivered scenario-specific messaging templates for PR, regulator notifications, and impacted individuals",
            ],
          },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Formal privacy breach playbooks now embedded in the enterprise-wide IR process",
          "Defined a clear chain of accountability and escalation paths for privacy-related events",
          "Increased internal confidence and reduced response time by 40% during mock events",
          "Regulatory exposure reduced by establishing consistent risk classification and documentation practices",
          "Executive leadership cited simulation as a critical moment in establishing incident preparedness as a strategic priority",
        ],
      },
      {
        heading: "Key takeaway",
        body: "Privacy incidents aren't just security events — they require coordinated, cross-functional responses that are specific, rehearsed, and regulator-aware. Testing the plan before a real breach builds organizational muscle memory, protects brand trust, and demonstrates proactive compliance maturity.",
      },
    ],
    details: [
      { label: "Client", value: "National Telecommunications Provider" },
      { label: "Industry", value: "Telecommunications" },
      { label: "Focus area", value: "Privacy Incident Response" },
    ],
    related: ["government-privacy-program", "utility-privacy-technology", "retail-third-party-risk"],
    closing: {
      title: "Ready to enhance your privacy incident response?",
      body: "Contact us today to discuss how we can help your organization prepare for and respond to privacy incidents effectively.",
    },
  },
  {
    slug: "k12-privacy-training",
    industry: "Education",
    cardTitle: "Privacy Training Program for K-12 School District",
    cardSummary:
      "Building a comprehensive privacy awareness program for a district serving 200,000+ students.",
    title: "Privacy Training Program for a Major K-12 School District",
    subtitle:
      "How we helped one of the largest school districts in the southeastern United States build a comprehensive privacy awareness program for 20,000+ staff serving over 200,000 students.",
    focus: "Privacy Training & Awareness",
    sections: [
      {
        heading: "Client overview",
        body: "One of the largest K-12 public school districts in the southeastern United States, serving over 200,000 students and 20,000+ faculty and staff, engaged in a district-wide initiative to improve privacy awareness, data handling practices, and compliance readiness. The district operates over 300 schools and administrative sites and manages sensitive information including student education records, health data, accommodations, disciplinary records, and family contact details.",
      },
      {
        heading: "Business challenges",
        body: "Despite having general cybersecurity protocols in place, the district faced specific gaps in privacy readiness:",
        bullets: [
          "Inconsistent understanding of FERPA, HIPAA (school-based clinics), IDEA, and state-level student privacy laws",
          "Staff routinely shared PII through email, printed materials, and classroom apps without standardized guidelines",
          "Lack of centralized privacy training for new hires, teachers, administrators, or IT teams",
          "Recent ed-tech vendor rollouts had not been evaluated for privacy risk or staff training",
          "Growing parent concerns about data use in third-party learning platforms, online testing tools, and AI tutoring apps",
        ],
      },
      {
        heading: "Approach and solution",
        body: "The engagement focused on developing a scalable, role-based privacy training program supported by visual aids, microlearning, and clear SOPs aligned with the district's regulatory landscape.",
        phases: [
          {
            title: "Risk and readiness assessment",
            bullets: [
              "Reviewed existing training materials, policy manuals, student data access procedures, and vendor onboarding practices",
              "Conducted stakeholder interviews with district leadership, IT, legal, school principals, and student services",
              "Identified common pain points such as over-retention of records, use of unapproved third-party tools, and lack of consent protocols for non-core apps",
              "Created a risk-prioritized privacy training map across teachers and classroom staff, district administrators, school counselors and health professionals, and IT support and ed-tech procurement",
            ],
          },
          {
            title: "Training content development",
            bullets: [
              "Designed role-specific privacy training modules covering FERPA 101 and common violation scenarios, health and behavioral data handling under HIPAA/IDEA, red flag behaviors, approved tools and privacy review triggers, and consent management protocols for parental rights and opt-outs",
              "Developed interactive video modules for new hire onboarding, quick-reference guides and printable checklists for classroom use, and train-the-trainer kits for department heads and IT support staff",
            ],
          },
          {
            title: "Delivery, measurement and governance integration",
            bullets: [
              "Delivered training via the district's learning management system, integrating progress tracking and automated reminders",
              "Held live Q&A webinars and virtual office hours for staff across schools",
              "Embedded a new privacy awareness section in the annual policy acknowledgment process",
              "Established an annual refresher cycle and ongoing Privacy Minute microlearning campaign",
              "Provided district leadership with a reporting dashboard showing training completion, risk topics flagged in open Q&A, and follow-up action items",
            ],
          },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Over 18,000 staff completed training within 6 weeks, with >90% satisfaction rating",
          "Reported privacy incidents dropped 35% quarter-over-quarter post-training",
          "Increased self-reporting of potential issues and help desk requests around appropriate app usage",
          "Created a foundation for more structured vendor reviews and ed-tech approval workflows",
          "Strengthened community trust by showcasing a proactive approach to student data protection",
        ],
      },
      {
        heading: "Key takeaway",
        body: "In education, privacy isn't just about compliance — it's about building a culture of care and responsibility. Effective privacy training empowers teachers, counselors, and staff to protect student data confidently while embracing innovation in the classroom.",
      },
    ],
    details: [
      { label: "Client", value: "K-12 Public School District" },
      { label: "Industry", value: "Education" },
      { label: "Focus area", value: "Privacy Training & Awareness" },
      { label: "Scale", value: "20,000+ Staff, 300+ Schools" },
    ],
    related: ["government-privacy-program", "telecom-incident-response", "utility-privacy-technology"],
    closing: {
      title: "Ready to enhance your education privacy program?",
      body: "Contact us today to discuss how we can help your school or district implement effective privacy training and awareness programs that protect student data while enabling innovation.",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
