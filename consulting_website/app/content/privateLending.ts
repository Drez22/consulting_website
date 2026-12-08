// Copy for /industries/private-lending. Draft for Drezdan's review: nothing
// here is published until Drezdan approves it. Every claim traces to verified site
// content (About, /work, the case study, the published JCU talk) or is
// labelled as an opportunity. Structured data is built from the same objects,
// so the JSON-LD always matches what the page shows.

export type Evidence = { kind: "client" | "inhouse"; text: string; href?: string; linkLabel?: string };

export const hero = {
  eyebrow: "Industries / Private Lending",
  title: "Data, AI and technology built for private lenders.",
  lede: "I understand private lending from the inside. From origination and underwriting to servicing, asset management and portfolio performance, I help lenders solve complex business problems with data, AI and custom technology.",
};

// Loan segments are published only after Drezdan confirms firsthand
// experience with each one (decision C3). All five confirmed 2026-12-08,
// both in-house and through the consultancy.
export const loanTypes = {
  segments: ["bridge", "fix-and-flip", "ground-up construction", "rental", "DSCR"],
  sentence: "I have worked with bridge, fix-and-flip, ground-up construction, rental, and DSCR lending, both inside a lender and through my consultancy.",
};

export const background = {
  eyebrow: "Why lenders work with me",
  title: "I learned lending from the inside.",
  items: [
    {
      label: "Inside a lender",
      body: "My career started at a private lender in 2021. Within months I was the only data person in the company, building much of the reporting logic its underwriting, sales and servicing teams relied on. When I went full time, I owned reporting for underwriting, sales, servicing and capital markets.",
    },
    {
      label: "Rebuilding the foundation",
      body: "I then helped rebuild that foundation in a new data warehouse and BI platform, working directly with business leaders to confirm the definition behind every metric before it moved.",
    },
    {
      label: "Through my consultancy",
      body: "Since founding Drezdan Analytics in 2026, my work in private lending has included a financial decision platform for distressed assets, an AI servicing workflow, a marketing data foundation, and credit risk analysis.",
    },
    {
      label: "Why it matters",
      body: "I understand the operational and financial problems behind a lender's data because I have worked inside the industry. And I can take the solution from the first conversation to a working system.",
    },
  ],
};

export type Stage = { n: string; id: string; name: string; summary: string; scope: string[]; evidence: Evidence[] };

export const lifecycle = {
  eyebrow: "The lending lifecycle",
  title: "I work across the whole lending business, not one function.",
  lede: "Problems usually show up in one team but start somewhere else. I help with each stage of the lifecycle, and I understand how the stages connect. Where I have already done the work, it is listed under the stage.",
  stages: [
    {
      n: "01",
      id: "marketing-origination",
      name: "Marketing & Origination",
      summary: "Knowing which marketing and sales activity actually produces funded loans.",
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
      summary: "Knowing which borrower and loan characteristics really drive risk, and by how much.",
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
      summary: "Growing servicing capacity without growing manual document review at the same rate.",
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
      summary: "Choosing how to resolve a nonperforming loan on a consistent, explainable basis.",
      scope: ["Nonperforming loan analysis", "NPV modeling", "Financial scenario evaluation", "Resolution decision platforms"],
      evidence: [
        { kind: "client", text: "Financial Decision Intelligence Platform", href: "/work/financial-decision-intelligence" },
      ],
    },
    {
      n: "05",
      id: "portfolio-executive",
      name: "Portfolio & Executive Intelligence",
      summary: "Giving leadership and capital partners numbers they can trust every month.",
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
    name: "An enterprise data and technology foundation",
    summary: "Each stage depends on the same foundation: trusted data, shared definitions and systems that talk to each other.",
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
  title: "Four engagements across the lifecycle.",
  note: "Client names and proprietary details are withheld.",
  items: [
    { id: "fdi", stage: "04", kind: "Custom decision platform", status: "Completed", valueLabel: "Business value" },
    { id: "intelligent-servicing-automation", stage: "03", kind: "Applied AI workflow", status: "Completed", valueLabel: "Intended business value" },
    { id: "marketing-attribution-ecosystem", stage: "01", kind: "Data foundation", status: "Implemented", valueLabel: "Intended business value" },
    { id: "credit-risk-delinquency-modeling", stage: "02", kind: "Statistical analysis", status: "Completed", valueLabel: "Business value" },
  ],
};

export type Opportunity = { title: string; body: string; related?: string };

export const opportunities = {
  eyebrow: "Opportunities",
  title: "More problems I can help lenders solve.",
  lede: "These are opportunities, not finished lending case studies. Where I have related experience, it is listed with the opportunity.",
  items: [
    {
      title: "Borrower intelligence",
      body: "Bring a borrower's applications, loans, payment history and conversations into one view, so originators and servicers see the whole relationship.",
    },
    {
      title: "Loan origination and servicing system integration",
      body: "Connect the loan origination system, servicing platform and CRM so data moves once, without re-keying or reconciling exports.",
      related: "Marketing Attribution & Data Foundation, which connects CRM and loan origination data.",
    },
    {
      title: "Portfolio performance reporting",
      body: "Give leadership and capital partners a consistent monthly view of the portfolio, built on governed definitions instead of spreadsheets.",
      related: "Capital markets reporting at a private lender; automated portfolio snapshots.",
    },
    {
      title: "Enterprise data modernization",
      body: "Move reporting off fragile legacy logic and onto a modern data warehouse and BI platform the business can trust.",
      related: "Rebuilding a private lender's reporting foundation; Enterprise Data Modernization.",
    },
    {
      title: "Data governance and metric standardization",
      body: "Agree on one definition for every number that matters and use it everywhere, so meetings stop reconciling competing reports.",
      related: "Metric definitions validated with lending leadership; Enterprise Performance Reporting.",
    },
    {
      title: "Sales and origination analytics",
      body: "Show sales leaders where the pipeline converts, where it stalls and which sources produce funded loans.",
      related: "Sales reporting at a private lender; Lead Generation Engine.",
    },
    {
      title: "Intelligent workflow automation",
      body: "Apply the servicing automation pattern to other document-heavy work: classify, extract, check against rules and route exceptions to a person.",
      related: "Intelligent Servicing Automation.",
    },
  ] satisfies Opportunity[],
};

export type Faq = { q: string; a: string; more?: { label: string; href: string } };

// Starting points chosen by Drezdan, not verbatim prospect questions.
export const faq = {
  eyebrow: "Questions",
  title: "Common questions about data and AI in private lending.",
  items: [
    {
      q: "How can private lenders use AI in their servicing operations?",
      a: "Start with the document-heavy work that takes up your servicers' time. In the servicing workflow I designed and built, AI reads incoming email, classifies the attached documents, checks them against business rules, captures the data in structured form and drafts the response. Anything that does not pass goes to a human for review. The aim is more servicing capacity without the same growth in manual review, with people still deciding the exceptions.",
      more: { label: "Intelligent Servicing Automation", href: "/work#intelligent-servicing-automation" },
    },
    {
      q: "How should a lender evaluate different resolution strategies for nonperforming loans?",
      a: "Compare every strategy on the same basis. For each asset, project monthly cash flow, net present value and profitability under each path, using one governed set of assumptions with best, base, and worst cases. Keep every version of those inputs so you can explain a decision months later. That is the approach behind the decision platform I built, which evaluates 28 scenarios per asset.",
      more: { label: "Financial Decision Intelligence Platform", href: "/work/financial-decision-intelligence" },
    },
    {
      q: "How can a lender connect marketing spend to funded loans?",
      a: "Connect the systems that each hold part of the story: advertising platforms, website analytics, the CRM, and the loan origination system. The hard part is identity resolution, recognizing the same borrower in every system so a click can be followed to an application and then to a funded loan. With that foundation in place, channels can be compared on funded loans rather than leads.",
      more: { label: "Marketing Attribution & Data Foundation", href: "/work#marketing-attribution-ecosystem" },
    },
    {
      q: "How can private lenders identify the drivers of delinquency?",
      a: "Test the characteristics you already collect, such as credit scores, leverage and loan terms, against actual delinquency outcomes, and measure which ones matter and how strongly. Statistical analysis separates real risk drivers from assumptions. The useful result is clear guidance on what deserves more attention in underwriting and portfolio monitoring.",
      more: { label: "Credit Risk & Delinquency Modeling", href: "/work#credit-risk-delinquency-modeling" },
    },
    {
      q: "What should a private lender do before investing heavily in AI?",
      a: "Make sure the foundation is ready. The data the AI will need should be accessible and trusted, the business definitions agreed, and the first problem specific enough to measure. AI projects usually stall on data and process rather than on the model. A short, fixed-scope assessment is a low-cost way to find out where you stand before committing a larger budget.",
      more: { label: "Data & AI Readiness Assessment", href: "/assessment" },
    },
  ] satisfies Faq[],
};

export const closing = {
  title: "Have a lending problem worth solving?",
  body: "Tell me where origination, servicing or portfolio decisions are getting stuck. We'll work out together whether data, AI or custom technology is the right answer.",
  cta: { label: "Start a Conversation", href: "/contact?topic=project" },
};
