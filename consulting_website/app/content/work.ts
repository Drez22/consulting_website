// Selected work. Clients are anonymized. Keep claims to what is delivered
// and verified; no status labels or unverified adoption or ROI.

export type Featured = {
  id: string;
  title: string;
  summary: string;
  challenge: string;
  built: string;
  tags: string[];
};

export const featured: Featured[] = [
  {
    id: "intelligent-servicing-automation",
    title: "Intelligent Servicing Automation",
    summary: "Applied AI, document processing, workflow orchestration and human review.",
    challenge:
      "Loan servicing requests arrived by email with documents attached, and each one was read, keyed in and answered by hand.",
    built:
      "I built an AI workflow that retrieves incoming emails, processes the attached documents, stores the extracted data points and drafts a response back to the sender, with a person reviewing the work before it goes out.",
    tags: ["Applied AI", "Document processing", "Workflow orchestration", "Human review"],
  },
  {
    id: "enterprise-data-modernization",
    title: "Enterprise Data Modernization",
    summary: "Strategic leadership, discovery, governance and architecture.",
    challenge:
      "Critical reporting logic was spread across legacy code and tools, and few people could explain how the numbers were produced.",
    built:
      "I dissected the key reporting code, confirmed the logic with business leaders and mapped it into a new data warehouse and BI layer with defined ownership.",
    tags: ["Strategic leadership", "Discovery", "Governance", "Architecture"],
  },
  {
    id: "marketing-attribution-ecosystem",
    title: "Marketing Attribution Ecosystem",
    summary: "Cross-system integration, identity resolution and data engineering.",
    challenge:
      "Customer and campaign data lived in separate platforms, so no one could connect marketing activity to outcomes with confidence.",
    built:
      "I integrated the source systems, resolved customer identities across them and engineered a dataset that ties activity to results.",
    tags: ["Integration", "Identity resolution", "Data engineering"],
  },
  {
    id: "credit-risk-delinquency-modeling",
    title: "Credit Risk & Delinquency Modeling",
    summary: "Predictive analytics, risk drivers and decision science.",
    challenge: "Leadership needed to see delinquency risk earlier and understand what was driving it.",
    built:
      "I built predictive models that score delinquency risk and surface the drivers behind it, so the business can act before accounts fall behind.",
    tags: ["Predictive analytics", "Risk drivers", "Decision science"],
  },
  {
    id: "enterprise-performance-reporting",
    title: "Enterprise Performance Reporting",
    summary: "Trusted definitions, reporting infrastructure and business enablement.",
    challenge: "Teams reported the same metrics with different definitions and spent meetings debating the numbers.",
    built:
      "I defined the metrics with the business, built the reporting infrastructure behind them and presented results and recommendations to leadership each week.",
    tags: ["Metric definitions", "Reporting infrastructure", "Enablement"],
  },
];

export type CollectionItem = {
  id: string;
  title: string;
  context: string;
  solution: string;
  outcome?: string;
  link?: { label: string; href: string };
};

export type CollectionGroup = { practice: string; items: CollectionItem[] };

export const collection: CollectionGroup[] = [
  {
    practice: "Custom Enterprise Solutions",
    items: [
      {
        id: "real-estate-portfolio-platform",
        title: "Real Estate Portfolio Platform",
        context:
          "A real estate owner lacked a central, professional platform to showcase properties, capture leads and manage listings.",
        solution:
          "I built a responsive property portfolio platform with a CMS, interactive maps, listing pages and lead capture, designed for the client to own and extend.",
        link: { label: "View the live platform", href: "https://rent-quade-jet.vercel.app/" },
      },
    ],
  },
  {
    practice: "Data Engineering & Architecture",
    items: [
      {
        id: "bi-tooling-migration",
        title: "BI Tooling Migration",
        context:
          "An outdated BI tool was hard to maintain at a fast-growing organization, and reports were scattered across departments.",
        solution:
          "I led the data team through the migration, moving reporting infrastructure to a new tool and rolling out a standardized metric layer.",
        outcome: "One unified source of truth that executives could rely on.",
      },
      {
        id: "data-architecture-bi-modernization",
        title: "Data Architecture & BI Modernization",
        context:
          "Critical KPIs were calculated separately across dashboards and reports, creating inconsistent definitions and duplicated logic.",
        solution:
          "I built a centralized metric layer and an automated pipeline that standardizes business logic and stores historical KPI snapshots.",
        outcome: "One governed source for business-critical metrics.",
      },
      {
        id: "customer-data-pipeline",
        title: "Customer Data Pipeline & Activation Engine",
        context:
          "Customer data was fragmented across several third-party platforms, which made targeted campaigns slow to execute.",
        solution:
          "I built an automated pipeline that ingests data from multiple APIs, standardizes it and delivers a unified, campaign-ready dataset.",
        outcome: "Consistent, data-driven targeting from a single dataset.",
      },
    ],
  },
  {
    practice: "AI & Decision Intelligence",
    items: [
      {
        id: "customer-cohort-model",
        title: "Customer Cohort Model",
        context:
          "A regional bank's product team needed to understand how customer behavior varied across regions before a pricing change.",
        solution:
          "I built a clustering model on behavioral data and pricing elasticity that segmented customers into distinct cohorts.",
        outcome: "Six customer groups identified, enabling targeted pricing instead of one broad change.",
      },
      {
        id: "lead-generation-engine",
        title: "Lead Generation Engine",
        context: "An organization searched for leads by hand across fragmented sources and lost hours every week.",
        solution:
          "I built a pipeline that aggregates lead data, enriches eligibility and scores relevance with embeddings and LLM classification.",
        outcome: "About 25 high-fit opportunities surfaced each week from 1,800 active leads.",
      },
      {
        id: "campaign-automation",
        title: "Campaign Creation & Automation",
        context:
          "A regional bank built and refreshed a marketing campaign by hand, which limited targeting precision and slowed iteration.",
        solution:
          "I built an automated campaign system that refreshes every six weeks, using predictive segmentation to update targeting and offers.",
        outcome: "A self-refreshing campaign aimed at high-propensity customers.",
      },
    ],
  },
];
