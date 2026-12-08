// Copy for /industries/private-lending. Draft for Drezdan's review: nothing
// here is published until Drezdan approves it. Every claim traces to verified site
// content (About, /work, the case study, the published JCU talk) or is
// labelled as an opportunity. Structured data is built from the same objects,
// so the JSON-LD always matches what the page shows.

export type Evidence = { kind: "client" | "inhouse"; text: string; href?: string; linkLabel?: string };

export const hero = {
  eyebrow: "Industries / Private Lending",
  title: "Data, AI and technology built for private lenders.",
  lede: [
    "Private lending is where my career began. I understand the economics of lending, the complexities of its operations, and the technology that connects them.",
    "Today, I partner with lenders to solve problems across origination, underwriting, servicing, asset management and capital markets, taking solutions from the initial business conversation through production.",
  ],
  ctaPrimary: "Discuss a Lending Problem",
  ctaSecondary: "Explore My Work",
};

// Loan segments are published only after Drezdan confirms firsthand
// experience with each one (decision C3). All five confirmed 2026-12-08,
// both in-house and through the consultancy.
// Not shown on the page: Drezdan removed the line from the hero 2026-12-08.
export const loanTypes = {
  segments: ["bridge", "fix-and-flip", "ground-up construction", "rental", "DSCR"],
  sentence: "Industry experience spanning bridge, fix-and-flip, ground-up construction, rental and DSCR lending.",
};

export const background = {
  eyebrow: "Why lenders work with me",
  title: "I understand lending beyond the data.",
  items: [
    {
      label: "Inside the business",
      body: [
        "I began my career at a private lender in 2021. Within months, I was the company's only data professional, working directly with the teams responsible for originating, underwriting, servicing and financing loans.",
        "That experience taught me how a lending business actually operates, how its departments depend on one another and how information influences decisions at every stage.",
      ],
    },
    {
      label: "Building the foundation",
      body: [
        "As my responsibilities grew, I helped rebuild the company's reporting infrastructure in a modern data warehouse and business intelligence platform. The challenge was not simply moving data. It was aligning business leaders on what their numbers meant and building a foundation they could trust.",
      ],
    },
    {
      label: "Through my consultancy",
      body: [
        "Since founding Drezdan Analytics, I have returned to the industry to solve increasingly complex problems, from financial decision intelligence and credit risk modeling to intelligent servicing automation and marketing attribution.",
      ],
    },
    {
      label: "Why it matters",
      body: [
        "You don't have to teach me how a lending business works before we can start solving its problems. I understand the industry, speak the language of its operators and executives, and can take a solution from the first conversation to a working system.",
      ],
    },
  ],
};

export type Stage = { n: string; id: string; name: string; summary: string; scope: string[]; evidence: Evidence[] };

export const lifecycle = {
  eyebrow: "The lending lifecycle",
  title: "Every stage of lending. One connected business.",
  lede: [
    "The most important problems in private lending rarely exist within a single department. Marketing influences origination. Underwriting influences portfolio performance. Servicing influences asset resolution. Every function depends on the quality of the information flowing between them.",
    "I work across the entire lending lifecycle, solving problems within individual functions while understanding their impact on the broader business.",
  ],
  stages: [
    {
      n: "01",
      id: "marketing-origination",
      name: "Marketing & Origination",
      summary: "Understand which activities generate borrowers, funded loans and profitable growth.",
      scope: ["Marketing attribution", "Borrower intelligence", "Lead conversion and funded loan analysis", "Sales and origination analytics"],
      evidence: [
        { kind: "client", text: "Marketing Attribution & Data Foundation", href: "/work#marketing-attribution-ecosystem" },
        { kind: "inhouse", text: "Owned sales reporting at a private lender" },
      ],
    },
    {
      n: "02",
      id: "underwriting-credit",
      name: "Underwriting & Credit",
      summary: "Make more informed credit decisions by understanding the relationship between borrower characteristics, loan structure and historical performance.",
      scope: ["Credit risk modeling", "Borrower characteristics", "Delinquency drivers", "Data-driven underwriting decisions"],
      evidence: [
        { kind: "client", text: "Credit Risk & Delinquency Modeling", href: "/work#credit-risk-delinquency-modeling" },
        { kind: "inhouse", text: "Owned underwriting reporting at a private lender" },
      ],
    },
    {
      n: "03",
      id: "loan-servicing",
      name: "Loan Servicing",
      summary: "Increase operational capacity, reduce repetitive work and give servicing teams better information.",
      scope: ["Intelligent document processing", "Workflow automation", "Servicing analytics", "Operational efficiency"],
      evidence: [
        { kind: "client", text: "Intelligent Servicing Automation", href: "/work#intelligent-servicing-automation" },
        { kind: "inhouse", text: "Owned servicing reporting at a private lender" },
      ],
    },
    {
      n: "04",
      id: "asset-management-resolution",
      name: "Asset Management & Resolution",
      summary: "Evaluate complex asset resolution strategies through consistent, transparent financial frameworks.",
      scope: ["Nonperforming loan analysis", "NPV modeling", "Financial scenario evaluation", "Resolution decision platforms"],
      evidence: [
        { kind: "client", text: "Financial Decision Intelligence Platform", href: "/work/financial-decision-intelligence" },
      ],
    },
    {
      n: "05",
      id: "portfolio-executive",
      name: "Portfolio & Executive Intelligence",
      summary: "Give leadership and capital partners a reliable understanding of portfolio health, financial performance and emerging risk.",
      scope: ["Portfolio performance analytics", "Delinquency trends", "Enterprise reporting", "Executive decision support"],
      evidence: [
        { kind: "inhouse", text: "Owned capital markets reporting at a private lender" },
        {
          kind: "client",
          text: "Automated portfolio snapshots in the Financial Decision Intelligence Platform",
          href: "/work/financial-decision-intelligence",
          linkLabel: "Financial Decision Intelligence Platform",
        },
      ],
    },
  ] satisfies Stage[],
  foundation: {
    eyebrow: "Supporting every stage",
    name: "Better decisions start with a better foundation.",
    summary: [
      "A lender's ability to grow, manage risk and adopt AI depends on the quality of its underlying data and systems.",
      "I help build the connected technology foundation that allows every department to operate from the same reliable information.",
    ],
    items: ["Data architecture", "Data engineering", "Data governance", "Business metric definitions", "System integration", "Applied artificial intelligence"],
    evidence: [
      { kind: "inhouse", text: "Rebuilt a private lender's reporting in a new data warehouse and BI platform" },
      { kind: "client", text: "Data Architecture & BI Modernization", href: "/work#data-architecture-bi-modernization" },
    ] satisfies Evidence[],
  },
};

export const evidenceLabel: Record<Evidence["kind"], string> = {
  client: "Client work",
  inhouse: "In-house experience",
};

// The four featured private lending engagements. Titles, subtitles and value
// statements come from app/content/work.ts so they never drift; `valueLabel`
// keeps "intended" value apart from delivered value, as /work does.
export const caseStudies = {
  eyebrow: "Private lending work",
  title: "Real lending problems. Real technology solutions.",
  lede: "A selection of work spanning financial decision-making, operational automation, growth intelligence and portfolio risk.",
  note: "Client names and proprietary details are withheld.",
  items: [
    { id: "fdi", stage: "04", kind: "Custom decision platform", status: "Completed", subtitle: "Bringing structure, transparency and financial rigor to complex asset resolution decisions.", valueLabel: "Business value" },
    { id: "intelligent-servicing-automation", stage: "03", kind: "Applied AI workflow", status: "Completed", subtitle: "Applying AI to document-intensive servicing workflows while keeping people in control of exceptions.", valueLabel: "Intended business value" },
    { id: "marketing-attribution-ecosystem", stage: "01", kind: "Data foundation", status: "Implemented", subtitle: "Connecting marketing investment to borrower acquisition, loan origination and funded loan performance.", valueLabel: "Intended business value" },
    { id: "credit-risk-delinquency-modeling", stage: "02", kind: "Statistical analysis", status: "Completed", subtitle: "Quantifying the relationships between borrower characteristics, loan attributes and portfolio performance.", valueLabel: "Business value" },
  ],
};

export type Opportunity = { title: string; body: string; related?: string };

export const opportunities = {
  eyebrow: "Additional opportunities",
  title: "What else could technology solve for your lending business?",
  lede: [
    "Every lender operates differently. The right solution depends on your business model, growth objectives, existing systems and operational challenges.",
    "Here are additional areas where I can help.",
  ],
  items: [
    {
      title: "Borrower intelligence",
      body: "Understand the complete borrower relationship by connecting applications, historical loans, payment behavior and interactions across your systems.",
    },
    {
      title: "Connected lending systems",
      body: "Integrate your loan origination system, servicing platform, CRM and financial systems to reduce manual work and improve information flow.",
      related: "Marketing Attribution & Data Foundation, which connects CRM and loan origination data.",
    },
    {
      title: "Portfolio performance intelligence",
      body: "Give leadership a consistent understanding of portfolio health, exposure, delinquency, profitability and emerging risk.",
      related: "Capital markets reporting at a private lender; automated portfolio snapshots.",
    },
    {
      title: "Enterprise data modernization",
      body: "Build a scalable data foundation that supports reliable reporting, operational applications and future AI initiatives.",
      related: "Rebuilding a private lender's reporting foundation; Enterprise Data Modernization.",
    },
    {
      title: "Data governance and metric standardization",
      body: "Establish a common language across departments so leadership can make decisions instead of reconciling competing numbers.",
      related: "Metric definitions validated with lending leadership; Enterprise Performance Reporting.",
    },
    {
      title: "Sales and origination intelligence",
      body: "Understand where the pipeline converts, where opportunities are lost and which activities generate funded loans.",
      related: "Sales reporting at a private lender; Lead Generation Engine.",
    },
    {
      title: "Intelligent workflow automation",
      body: "Identify repetitive, document-intensive or rule-based processes that can be automated without sacrificing oversight and accountability.",
      related: "Intelligent Servicing Automation.",
    },
  ] satisfies Opportunity[],
};

export type Faq = { q: string; a: string; more?: { label: string; href: string } };

// Starting points chosen by Drezdan, not verbatim prospect questions.
export const faq = {
  eyebrow: "Perspectives",
  title: "Questions lending executives are asking.",
  items: [
    {
      q: "How can private lenders use AI in their servicing operations?",
      a: "The best starting point is often repetitive, document-intensive work. AI can classify incoming correspondence, extract information, evaluate documents against business requirements and prepare recommended actions. Combined with workflow automation, it can increase servicing capacity while preserving human oversight for exceptions and consequential decisions.",
      more: { label: "Intelligent Servicing Automation", href: "/work#intelligent-servicing-automation" },
    },
    {
      q: "How should a lender evaluate different resolution strategies for nonperforming loans?",
      a: "Start by establishing a consistent financial evaluation framework. Project the timing and magnitude of cash flows, expenses and recoveries under each available strategy, then compare net present value, profitability and uncertainty. The objective is not to replace asset managers' judgment, but to give them a more rigorous foundation for exercising it.",
      more: { label: "Financial Decision Intelligence Platform", href: "/work/financial-decision-intelligence" },
    },
    {
      q: "How can a lender connect marketing spend to funded loans?",
      a: "Marketing attribution requires connecting the entire borrower journey, from the first marketing interaction through application, origination and funding. This means integrating advertising platforms, website analytics, CRM data and loan origination systems. Once those relationships are established, leadership can evaluate marketing performance against actual lending outcomes rather than simply leads or clicks.",
      more: { label: "Marketing Attribution & Data Foundation", href: "/work#marketing-attribution-ecosystem" },
    },
    {
      q: "How can private lenders identify the drivers of delinquency?",
      a: "Historical loan performance provides an opportunity to better understand risk. By analyzing borrower characteristics, credit attributes, loan structures and servicing activity, lenders can quantify which factors are associated with delinquency. These insights can inform underwriting policies, portfolio monitoring and proactive risk management.",
      more: { label: "Credit Risk & Delinquency Modeling", href: "/work#credit-risk-delinquency-modeling" },
    },
    {
      q: "What should a private lender do before investing heavily in AI?",
      a: "Understand your data, systems and business processes first. Identify where critical information lives, whether it can be trusted and which operational problems are worth solving. The most valuable AI implementations are built around specific business objectives and reliable information, not around the technology itself.",
      more: { label: "Data & AI Readiness Assessment", href: "/assessment" },
    },
  ] satisfies Faq[],
};

export const closing = {
  title: "Tell me your lending business problems.",
  body: [
    "Where is your business experiencing friction? What decisions are difficult to make? What opportunities are you struggling to pursue?",
    "I'd love to understand the problem and explore how technology could help solve it.",
  ],
  cta: { label: "Start a Conversation", href: "/contact?topic=project" },
};
