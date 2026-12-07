// Selected work. Clients are anonymized. Keep claims to what is delivered
// and verified; no status labels or unverified adoption or ROI.

export type Featured = {
  id: string;
  title: string;
  subtitle: string; // the transformation, in one line
  industry?: string;
  context: string;
  solution: string;
  value: string; // expected or delivered business value; no measured results unless documented
  tags: string[];
};

export const featured: Featured[] = [
  {
    id: "intelligent-servicing-automation",
    title: "Intelligent Servicing Automation",
    subtitle: "Turning a document-intensive servicing process into an intelligent, repeatable workflow.",
    industry: "Private Lending",
    context:
      "Servicing employees manually reviewed incoming loan documents, extracted critical information, evaluated findings against business requirements, and prepared responses.",
    solution:
      "I designed and built a multi-stage AI workflow that processes incoming documents, extracts structured information, evaluates findings, generates responses, and routes exceptions for human review.",
    value:
      "Designed to reduce manual processing, improve evaluation consistency, increase servicing capacity, and establish a structured audit trail.",
    tags: ["Applied AI", "Document Intelligence", "Workflow Automation", "Human-in-the-Loop"],
  },
  {
    id: "enterprise-data-modernization",
    title: "Enterprise Data Modernization",
    subtitle: "Building the foundation for a scalable, trustworthy enterprise data ecosystem.",
    context:
      "Critical reporting depended on fragmented data sources, legacy reporting logic, and inconsistent definitions. Leadership lacked visibility into how key business metrics were produced.",
    solution:
      "I assessed existing reporting logic, validated business definitions with stakeholders, and designed a path toward centralized data architecture, standardized metrics, and clearly defined data ownership.",
    value: "A foundation for trustworthy reporting, stronger data governance, scalable analytics, and future AI adoption.",
    tags: ["Data Strategy", "Data Architecture", "Governance", "Strategic Leadership"],
  },
  {
    id: "marketing-attribution-ecosystem",
    title: "Marketing Attribution & Data Foundation",
    subtitle: "Connecting marketing investment to measurable business outcomes.",
    context:
      "Marketing, customer, and transaction data lived across disconnected platforms, making it difficult to determine which marketing activities contributed to business outcomes.",
    solution:
      "I designed a unified data foundation to integrate advertising, website, CRM, and operational data, resolve customer identities across systems, and connect marketing activity to downstream outcomes.",
    value:
      "Designed to provide greater visibility into marketing effectiveness, customer acquisition, and return on marketing investment.",
    tags: ["Marketing Attribution", "Identity Resolution", "Data Engineering", "Cross-System Integration"],
  },
  {
    id: "credit-risk-delinquency-modeling",
    title: "Credit Risk & Delinquency Modeling",
    subtitle: "Understanding the factors contributing to lending portfolio risk.",
    industry: "Private Lending",
    context:
      "Leadership needed to understand which borrower, loan, and portfolio characteristics contributed to delinquency and how those relationships could inform lending decisions.",
    solution:
      "I developed statistical and predictive analyses to quantify the relationship between loan characteristics and delinquency, identify significant risk drivers, and translate the findings into actionable business insights.",
    value: "A more informed foundation for credit decisions, portfolio monitoring, and risk management.",
    tags: ["Predictive Analytics", "Statistical Modeling", "Credit Risk", "Decision Intelligence"],
  },
  {
    id: "enterprise-performance-reporting",
    title: "Enterprise Performance Reporting",
    subtitle: "Turning fragmented business metrics into actionable operational intelligence.",
    context:
      "Teams reported business performance using inconsistent metric definitions and disconnected reporting processes, making it difficult for leadership to confidently evaluate results.",
    solution:
      "I partnered with business stakeholders to standardize metric definitions, engineer reporting infrastructure, build performance dashboards, and translate results into leadership-level recommendations.",
    value:
      "More consistent performance measurement, clearer operational visibility, and less time spent reconciling competing numbers.",
    tags: ["Business Intelligence", "Metric Standardization", "Reporting Infrastructure", "Operational Analytics"],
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
