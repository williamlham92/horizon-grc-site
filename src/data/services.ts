export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  icon: string;
  image?: string;
  imageAlt?: string;
  intro: string;
  approachTitle: string;
  approach: string[];
  extras?: { title: string; items: { title: string; body: string }[] }[];
  platforms?: string[];
  modules?: { title: string; body: string }[];
  benefits: { title: string; body: string }[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "privacy-technology",
    title: "Privacy Technology Enablement",
    short: "Privacy Technology",
    summary:
      "We implement and optimize market-leading privacy tech to automate and scale core workflows.",
    icon: "technology",
    image: "/images/privacy-technology-enablement.jpeg",
    imageAlt: "Privacy technology enablement workspace",
    intro:
      "Streamline compliance through modern platforms that automate and scale your privacy operations.",
    approachTitle: "Platform setup and optimization",
    approach: [
      "We implement and optimize market-leading privacy tech platforms to automate and scale your core privacy workflows.",
    ],
    platforms: ["OneTrust", "BigID", "Securiti.ai", "TrustArc", "DataGrail"],
    modules: [
      {
        title: "DSAR (Data Subject Access Requests)",
        body: "Automated workflows for receiving, processing, and responding to data subject requests.",
      },
      {
        title: "Privacy Impact Assessments (PIAs)",
        body: "Structured assessment processes to evaluate privacy risks in new initiatives.",
      },
      {
        title: "Data Mapping & Inventory",
        body: "Comprehensive visibility into data flows and processing activities.",
      },
      {
        title: "AI Governance",
        body: "Frameworks for responsible AI development and deployment.",
      },
      {
        title: "Cookie Consent",
        body: "Customizable cookie banners and consent management solutions that comply with global regulations.",
      },
      {
        title: "Consent & Preference Management",
        body: "Centralized systems to capture, store, and honor user consent choices across all touchpoints.",
      },
      {
        title: "Incident Management",
        body: "Structured workflows for documenting, assessing, and responding to privacy incidents and data breaches.",
      },
    ],
    extras: [
      {
        title: "Modern privacy technology solutions",
        items: [
          {
            title: "Automated privacy controls",
            body: "Implement technical controls that enforce privacy policies automatically across your systems.",
          },
          {
            title: "Centralized management",
            body: "Manage all privacy operations from a single, unified platform for greater efficiency.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Faster compliance",
        body: "Automate routine compliance tasks to respond more quickly to regulatory requirements.",
      },
      {
        title: "Reduced manual effort",
        body: "Free up your team from repetitive tasks to focus on strategic privacy initiatives.",
      },
      {
        title: "Stronger governance",
        body: "Implement consistent processes with built-in controls and approvals.",
      },
    ],
    cta: "If your privacy stack is still held together by spreadsheets and ticket queues, we can help you stand up a platform that your teams will actually use.",
  },
  {
    slug: "data-discovery",
    title: "Data Discovery & Classification",
    short: "Data Discovery",
    summary:
      "We deploy discovery solutions to give you visibility into your data estate.",
    icon: "discovery",
    intro:
      "Understand and manage your data estate with comprehensive discovery, cataloging, and classification solutions.",
    approachTitle: "Enterprise-wide data discovery",
    approach: [
      "Automated scanning across structured and unstructured data sources",
      "Identification of sensitive data types (PII, PHI, financial data, and similar)",
      "Data flow mapping and visualization",
      "Risk-based prioritization of data assets",
      "Integration with existing security and privacy tools",
    ],
    extras: [
      {
        title: "Data classification framework",
        items: [
          {
            title: "Sensitivity levels",
            body: "Define appropriate sensitivity levels based on regulatory requirements and business impact.",
          },
          {
            title: "Data categories",
            body: "Establish clear categories for different types of data (personal, financial, intellectual property, and similar).",
          },
          {
            title: "Handling requirements",
            body: "Define specific controls and handling procedures for each classification level.",
          },
          {
            title: "Automated classification",
            body: "Implement tools for automated classification based on content analysis and metadata.",
          },
        ],
      },
      {
        title: "Data management recommendations",
        items: [
          {
            title: "Data retention",
            body: "We help you develop and implement data retention policies that balance business needs with regulatory requirements and privacy best practices.",
          },
          {
            title: "Data minimization",
            body: "We identify opportunities to reduce unnecessary data collection and storage, lowering both risk and storage costs.",
          },
          {
            title: "Data deletion",
            body: "We design secure deletion processes and workflows to ensure data is properly removed when no longer needed.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Reduced data risk",
        body: "Identify and address high-risk data stores to minimize exposure to breaches and compliance violations.",
      },
      {
        title: "Improved regulatory alignment",
        body: "Meet requirements for data inventories and mapping under GDPR, CCPA, and other regulations.",
      },
      {
        title: "AI and analytics readiness",
        body: "Prepare your data for responsible use in AI and analytics initiatives with proper controls.",
      },
      {
        title: "Enhanced data governance",
        body: "Establish clear ownership, access controls, and lifecycle management for all data assets.",
      },
      {
        title: "Cost optimization",
        body: "Reduce storage and management costs by identifying redundant, obsolete, or trivial data.",
      },
      {
        title: "Faster incident response",
        body: "Respond more quickly to data breaches with a clear understanding of affected data and its sensitivity.",
      },
    ],
    cta: "If your teams cannot yet answer where personal data lives, who owns it, and how long it is kept, discovery is the right place to start.",
  },
  {
    slug: "third-party-risk",
    title: "Third-Party Risk Management",
    short: "Third-Party Risk",
    summary:
      "We help organizations build scalable vendor oversight programs.",
    icon: "vendors",
    intro:
      "Build scalable vendor oversight programs that protect your data while enabling business partnerships.",
    approachTitle: "Vendor risk assessment",
    approach: [
      "Tiered risk assessment frameworks based on data access and criticality",
      "Standardized questionnaires aligned with industry frameworks",
      "Automated workflows for assessment distribution and follow-up",
      "Evidence collection and validation processes",
      "Risk scoring and remediation tracking",
    ],
    extras: [
      {
        title: "Ongoing monitoring and governance",
        items: [
          {
            title: "Continuous monitoring",
            body: "Implement tools and processes to track vendor security posture, financial stability, and compliance status.",
          },
          {
            title: "Contract management",
            body: "Develop standardized privacy and security contract clauses and review processes.",
          },
          {
            title: "Incident response",
            body: "Create playbooks for managing third-party security incidents and data breaches.",
          },
          {
            title: "Executive reporting",
            body: "Develop dashboards and metrics to provide visibility into third-party risk.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Reduced third-party risk",
        body: "Identify and address high-risk vendors to minimize exposure to breaches and compliance violations.",
      },
      {
        title: "Operational efficiency",
        body: "Streamline assessment processes to reduce time and resources spent on vendor management.",
      },
      {
        title: "Regulatory compliance",
        body: "Meet requirements for vendor oversight under GDPR, CCPA, and other regulations.",
      },
    ],
    cta: "If vendor reviews still depend on inbox follow-up and incomplete questionnaires, we can help you build a program that scales with the business.",
  },
  {
    slug: "privacy-assessments",
    title: "Privacy Risk & Compliance",
    short: "Privacy Assessments",
    summary:
      "We assess your current state against global regulations and provide clear roadmaps.",
    icon: "assessments",
    intro:
      "Assess your current state against global regulations and receive clear roadmaps for compliance.",
    approachTitle: "Regulatory compliance assessments",
    approach: [
      "GDPR (General Data Protection Regulation)",
      "CCPA/CPRA (California Privacy Rights Act)",
      "HIPAA (Health Insurance Portability and Accountability Act)",
      "GLBA (Gramm-Leach-Bliley Act)",
      "US state comprehensive privacy laws (23 states as of the IAPP tracker updated 30 November 2026)",
    ],
    extras: [
      {
        title: "Privacy impact assessments",
        items: [
          {
            title: "PIA framework development",
            body: "Create customized assessment templates and workflows tailored to your organization.",
          },
          {
            title: "DPIA implementation",
            body: "Implement Data Protection Impact Assessments for high-risk processing activities.",
          },
          {
            title: "AI risk assessments",
            body: "Evaluate privacy and ethical implications of AI and machine learning systems.",
          },
          {
            title: "Remediation support",
            body: "Develop and implement action plans to address identified privacy risks.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Regulatory confidence",
        body: "Gain assurance that your privacy practices align with applicable regulations.",
      },
      {
        title: "Risk prioritization",
        body: "Focus resources on addressing the most critical privacy risks first.",
      },
      {
        title: "Proactive risk management",
        body: "Identify and address privacy issues before they become compliance problems.",
      },
    ],
    cta: "If leadership needs a clear picture of which laws apply and what to fix first, we can turn that assessment into a sequenced roadmap.",
  },
  {
    slug: "privacy-program",
    title: "Privacy Program Development",
    short: "Privacy Programs",
    summary:
      "We design privacy programs tailored to your organization's structure and growth.",
    icon: "program",
    intro:
      "Design and implement comprehensive privacy programs tailored to your organization's structure and growth.",
    approachTitle: "Program strategy and design",
    approach: [
      "Privacy maturity assessment and gap analysis",
      "Program roadmap development with clear milestones",
      "Privacy governance structure and operating model",
      "Resource planning and budget development",
      "Technology enablement strategy",
    ],
    extras: [
      {
        title: "Program implementation",
        items: [
          {
            title: "Policy development",
            body: "Create comprehensive privacy policies, standards, and procedures tailored to your organization.",
          },
          {
            title: "Process implementation",
            body: "Design and implement key privacy processes such as DSARs, breach response, and consent management.",
          },
          {
            title: "Training and awareness",
            body: "Develop role-based privacy training and organization-wide awareness programs.",
          },
          {
            title: "Metrics and reporting",
            body: "Establish KPIs and reporting frameworks to measure program effectiveness.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Strategic alignment",
        body: "Ensure your privacy program supports and enables your business strategy.",
      },
      {
        title: "Operational efficiency",
        body: "Implement streamlined processes that minimize business disruption.",
      },
      {
        title: "Cultural integration",
        body: "Build privacy awareness and accountability throughout your organization.",
      },
    ],
    cta: "If privacy still lives in one office while the rest of the organization operates independently, we can help you design a program that fits how you actually work.",
  },
  {
    slug: "privacy-by-design",
    title: "Privacy by Design",
    short: "Privacy by Design",
    summary:
      "We partner with product and engineering to embed privacy in design.",
    icon: "design",
    intro:
      "Embed privacy considerations throughout your product development lifecycle to build trust and reduce risk.",
    approachTitle: "Product development integration",
    approach: [
      "Privacy requirements definition for product teams",
      "Privacy design patterns and best practices",
      "Privacy review checkpoints in development workflows",
      "Privacy testing and validation methodologies",
      "Data minimization and retention strategies",
    ],
    extras: [
      {
        title: "Privacy engineering enablement",
        items: [
          {
            title: "Technical training",
            body: "Equip developers with practical knowledge on implementing privacy controls.",
          },
          {
            title: "Privacy-enhancing technologies",
            body: "Implement techniques like differential privacy, federated learning, and secure multi-party computation.",
          },
          {
            title: "API privacy design",
            body: "Design APIs that protect user privacy while enabling necessary functionality.",
          },
          {
            title: "Privacy technical debt",
            body: "Identify and remediate privacy issues in legacy systems and code.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Reduced remediation costs",
        body: "Address privacy issues early in development when changes are less expensive.",
      },
      {
        title: "Competitive advantage",
        body: "Build customer trust through privacy-respecting products and features.",
      },
      {
        title: "Innovation enablement",
        body: "Enable responsible data use that balances innovation with privacy protection.",
      },
    ],
    cta: "If privacy reviews arrive after a product is already in market, we can help engineering teams catch those issues while the design is still flexible.",
  },
  {
    slug: "grc-security",
    title: "GRC & Security Compliance",
    short: "GRC & Security",
    summary:
      "We align your privacy program with enterprise risk and cybersecurity goals.",
    icon: "grc",
    image: "/images/grc-security-diagram.png",
    imageAlt: "GRC and security compliance framework diagram",
    intro:
      "Align your privacy program with enterprise risk management and cybersecurity goals for a unified approach to governance.",
    approachTitle: "Integrated GRC framework",
    approach: [
      "Unified control frameworks that address multiple compliance requirements",
      "Integrated risk assessment methodologies",
      "Streamlined governance structures and reporting",
      "Technology enablement for GRC activities",
      "Metrics and KPIs that align across privacy, security, and risk",
    ],
    extras: [
      {
        title: "Security and privacy alignment",
        items: [
          {
            title: "Joint risk assessment",
            body: "Develop integrated risk assessment processes that consider both security and privacy implications.",
          },
          {
            title: "Incident response",
            body: "Create unified incident response procedures that address both security breaches and privacy incidents.",
          },
          {
            title: "Control mapping",
            body: "Map controls across security frameworks (ISO, NIST, and similar) and privacy regulations for efficiency.",
          },
          {
            title: "Technology integration",
            body: "Integrate security and privacy tools for comprehensive visibility and management.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Reduced compliance burden",
        body: "Streamline compliance activities by addressing multiple requirements through unified controls.",
      },
      {
        title: "Enhanced risk management",
        body: "Gain a more comprehensive view of risks through integrated assessment methodologies.",
      },
      {
        title: "Improved collaboration",
        body: "Foster better cooperation between privacy, security, and risk management teams.",
      },
    ],
    cta: "If privacy, security, and enterprise risk still report in parallel, we can help you build one control story that leadership can govern.",
  },
  {
    slug: "privacy-reporting",
    title: "Privacy Reporting & Insights",
    short: "Privacy Reporting",
    summary:
      "We build dashboards and automation pipelines to track key KPIs.",
    icon: "reporting",
    image: "/images/privacy-reporting-dashboard.jpeg",
    imageAlt: "Privacy reporting dashboard",
    intro:
      "Build dashboards and automation pipelines to track key privacy metrics and derive actionable insights.",
    approachTitle: "Privacy metrics and KPIs",
    approach: [
      "Defining metrics that align with business objectives",
      "Implementing data collection mechanisms",
      "Creating executive dashboards and operational reports",
      "Establishing trend analysis and benchmarking",
      "Developing predictive privacy risk indicators",
    ],
    extras: [
      {
        title: "Reporting automation",
        items: [
          {
            title: "Data integration",
            body: "Connect privacy tools, GRC platforms, and other data sources for comprehensive reporting.",
          },
          {
            title: "Automated workflows",
            body: "Implement workflows for data collection, validation, and report generation.",
          },
          {
            title: "Visualization tools",
            body: "Deploy interactive dashboards and visualization tools for different stakeholders.",
          },
          {
            title: "Scheduled reporting",
            body: "Set up scheduled reports for regular distribution to key stakeholders.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Data-driven decisions",
        body: "Make informed decisions about privacy investments and program priorities based on data.",
      },
      {
        title: "Operational efficiency",
        body: "Reduce time spent on manual reporting and focus resources on addressing identified issues.",
      },
      {
        title: "Proactive risk management",
        body: "Identify emerging privacy risks through trend analysis before they become issues.",
      },
    ],
    cta: "If privacy reporting still means assembling last quarter's numbers by hand, we can help you build a view leadership will trust.",
  },
  {
    slug: "privacy-training",
    title: "Privacy Training & Awareness",
    short: "Privacy Training",
    summary:
      "We provide customized training programs to foster a culture of privacy.",
    icon: "training",
    image: "/images/privacy-training-session.png",
    imageAlt: "Privacy training and awareness session",
    intro:
      "Build a culture of privacy through customized training programs and ongoing awareness initiatives.",
    approachTitle: "Customized training programs",
    approach: [
      "Role-specific training for different functions (developers, marketers, HR, and similar)",
      "Interactive learning modules with real-world scenarios",
      "Microlearning content for ongoing reinforcement",
      "Knowledge assessments and certification",
      "Training effectiveness measurement",
    ],
    extras: [
      {
        title: "Privacy awareness initiatives",
        items: [
          {
            title: "Privacy champions network",
            body: "Establish a network of privacy advocates across departments to amplify your privacy message.",
          },
          {
            title: "Communication campaigns",
            body: "Develop engaging communication materials and campaigns to keep privacy top of mind.",
          },
          {
            title: "Privacy events",
            body: "Organize workshops, lunch-and-learns, and other events to promote privacy awareness.",
          },
          {
            title: "Executive engagement",
            body: "Develop strategies to engage leadership in privacy advocacy and messaging.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Reduced privacy incidents",
        body: "Well-trained employees make fewer privacy mistakes, reducing the risk of breaches and violations.",
      },
      {
        title: "Cultural transformation",
        body: "Build a privacy-aware culture where data protection becomes part of everyday decision-making.",
      },
      {
        title: "Regulatory compliance",
        body: "Meet training requirements under various privacy regulations and demonstrate due diligence.",
      },
    ],
    cta: "If staff still treat privacy as a policy PDF, we can help you build training that changes day-to-day handling of personal data.",
  },
  {
    slug: "ai-governance",
    title: "AI Governance & Automation",
    short: "AI Governance",
    summary: "We help you govern AI and automate privacy workflows.",
    icon: "ai",
    image: "/images/ethical-ai-framework.png",
    imageAlt: "Ethical AI governance framework",
    intro:
      "Implement responsible AI practices and leverage automation to enhance privacy operations.",
    approachTitle: "AI governance framework",
    approach: [
      "AI ethics principles and policies",
      "AI risk assessment methodologies",
      "Algorithmic impact assessments",
      "Model documentation and transparency requirements",
      "AI compliance with the EU AI Act, GDPR Article 22 automated decision-making duties, and related US state privacy obligations",
    ],
    benefits: [
      {
        title: "Responsible AI innovation",
        body: "Develop and deploy AI systems that respect privacy, fairness, and ethical principles.",
      },
      {
        title: "Operational efficiency",
        body: "Reduce manual effort and increase accuracy through intelligent automation of privacy processes.",
      },
      {
        title: "Future-ready compliance",
        body: "Prepare for emerging AI regulations and standards with proactive governance frameworks.",
      },
    ],
    cta: "If AI is already in production and the governance model is still catching up, we can help you put inventory, assessment, and accountability in place.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const approachSteps = [
  {
    title: "Assess",
    body: "We conduct a thorough assessment of your current privacy and compliance posture, identifying gaps and opportunities.",
    icon: "assess",
  },
  {
    title: "Plan",
    body: "We develop a tailored roadmap with prioritized initiatives based on risk, impact, and resource requirements.",
    icon: "plan",
  },
  {
    title: "Implement",
    body: "We execute the plan, implementing technologies, processes, and governance structures.",
    icon: "implement",
  },
  {
    title: "Optimize",
    body: "We continuously monitor, measure, and refine your privacy and compliance program to improve effectiveness.",
    icon: "optimize",
  },
];

export const industries = [
  {
    title: "Financial Services",
    body: "Banks, insurance companies, and fintech firms facing complex regulatory requirements.",
    icon: "finance",
  },
  {
    title: "Healthcare",
    body: "Hospitals, health tech, and life sciences organizations managing sensitive patient data.",
    icon: "health",
  },
  {
    title: "Technology",
    body: "SaaS, AI, and technology companies building privacy into their products.",
    icon: "tech",
  },
  {
    title: "Retail & E-commerce",
    body: "Retailers managing customer data across digital and physical channels.",
    icon: "retail",
  },
  {
    title: "Education",
    body: "Educational institutions balancing privacy with innovation in learning.",
    icon: "education",
  },
  {
    title: "Government",
    body: "Public sector organizations managing citizen data with high standards.",
    icon: "government",
  },
];
