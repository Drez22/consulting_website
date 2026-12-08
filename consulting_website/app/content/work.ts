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
      "Servicing staff did not have enough time to read through loan documents and check them against business requirements for a particular workflow.",
    solution:
      "Designed and built a multi-stage AI workflow: it ingests incoming email, classifies the attached documents, evaluates them against business rules, captures the extracted data in structured form, drafts the response and routes exceptions to a person for review.",
    value:
      "Designed to increase servicing capacity without proportionally increasing manual document review.",
    tags: ["Applied AI", "Document Intelligence", "Workflow Automation", "Human-in-the-Loop"],
  },
  {
    id: "enterprise-data-modernization",
    title: "Enterprise Data Modernization",
    subtitle: "Building the foundation for a scalable, trustworthy enterprise data ecosystem.",
    industry: "Financial Services",
    context:
      "Critical reporting depended on fragmented sources and legacy logic, departments defined the same metrics differently, and leadership could not see how key numbers were produced.",
    solution:
      "Ran discovery across departments, assessed data maturity, standardized business definitions with stakeholders and planned the enterprise data architecture and strategic reporting that will replace the legacy logic.",
    value:
      "Established the data foundation needed for reliable enterprise reporting, automation, and AI adoption.",
    tags: ["Data Strategy", "Data Architecture", "Governance", "Strategic Leadership"],
  },
  {
    id: "marketing-attribution-ecosystem",
    title: "Marketing Attribution & Data Foundation",
    subtitle: "Connecting marketing investment to measurable business outcomes.",
    industry: "Private Lending",
    context:
      "Advertising, website, CRM and loan origination data sat in separate platforms, so no one could trace which marketing activity led to applications and funded loans.",
    solution:
      "Designed and implemented a unified data foundation that connects advertising platforms, website analytics, the CRM and operational loan origination data, resolving customer identities across systems so marketing activity can be followed through to downstream outcomes.",
    value:
      "Designed to connect advertising spend to customer acquisition and downstream business outcomes.",
    tags: ["Marketing Attribution", "Identity Resolution", "Data Engineering", "Cross-System Integration"],
  },
  {
    id: "credit-risk-delinquency-modeling",
    title: "Credit Risk & Delinquency Modeling",
    subtitle: "Understanding the factors contributing to lending portfolio risk.",
    industry: "Private Lending",
    context:
      "Leadership needed to know which borrower and loan characteristics were associated with delinquency, and how strongly, before using them in lending decisions.",
    solution:
      "Ran statistical analysis of borrower credit scores, leverage, loan terms and delinquency outcomes, quantified which factors were significant risk drivers and translated the results into recommendations for the business.",
    value:
      "Identified which loan and borrower characteristics should receive greater attention in underwriting and portfolio monitoring.",
    tags: ["Predictive Analytics", "Statistical Modeling", "Credit Risk", "Decision Intelligence"],
  },
  {
    id: "enterprise-performance-reporting",
    title: "Enterprise Performance Reporting",
    subtitle: "Turning fragmented business metrics into actionable operational intelligence.",
    industry: "Financial Services",
    context:
      "Teams reported performance with inconsistent metric definitions and manual, disconnected processes, so leadership meetings were spent reconciling competing numbers.",
    solution:
      "Centralized KPI definitions with business stakeholders, engineered historical metric snapshots and automated reporting, built operational dashboards and presented the results and recommendations to leadership.",
    value:
      "Gave leadership a consistent view of business performance without repeatedly reconciling competing reports.",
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
          "Built a responsive property portfolio platform with a CMS, interactive maps, listing pages and lead capture, designed for the client to own and extend.",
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
          "Led the data team through the migration, moving reporting infrastructure to a new tool and rolling out a standardized metric layer.",
        outcome: "One unified source of truth that executives could rely on.",
      },
      {
        id: "data-architecture-bi-modernization",
        title: "Data Architecture & BI Modernization",
        context:
          "Critical KPIs were calculated separately across dashboards and reports, creating inconsistent definitions and duplicated logic.",
        solution:
          "Built a centralized metric layer and an automated pipeline that standardizes business logic and stores historical KPI snapshots.",
        outcome: "One governed source for business-critical metrics.",
      },
      {
        id: "customer-data-pipeline",
        title: "Customer Data Pipeline & Activation Engine",
        context:
          "Customer data was fragmented across several third-party platforms, which made targeted campaigns slow to execute.",
        solution:
          "Built an automated pipeline that ingests data from multiple APIs, standardizes it and delivers a unified, campaign-ready dataset.",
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
          "Built a clustering model on behavioral data and pricing elasticity that segmented customers into distinct cohorts.",
        outcome: "Six customer groups identified, enabling targeted pricing instead of one broad change.",
      },
      {
        id: "lead-generation-engine",
        title: "Lead Generation Engine",
        context: "An organization searched for leads by hand across fragmented sources and lost hours every week.",
        solution:
          "Built a pipeline that aggregates lead data, enriches eligibility and scores relevance with embeddings and LLM classification.",
        outcome: "About 25 high-fit opportunities surfaced each week from 1,800 active leads.",
      },
      {
        id: "campaign-automation",
        title: "Campaign Creation & Automation",
        context:
          "A regional bank built and refreshed a marketing campaign by hand, which limited targeting precision and slowed iteration.",
        solution:
          "Built an automated campaign system that refreshes every six weeks, using predictive segmentation to update targeting and offers.",
        outcome: "A self-refreshing campaign aimed at high-propensity customers.",
      },
    ],
  },
];
