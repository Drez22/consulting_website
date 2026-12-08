export type Practice = {
  id: string;
  n: string;
  name: string;
  promise: string;
  capabilities: string[];
  work: { title: string; href: string }[];
  // The case study linked as "See this capability in practice".
  proof: { title: string; href: string };
  // Industry pages where this practice has real work, linked on /capabilities.
  industries?: { label: string; href: string }[];
};

export const practices: Practice[] = [
  {
    id: "strategy",
    n: "01",
    name: "Data & AI Strategy",
    promise: "I help leadership determine where technology creates the greatest business value.",
    capabilities: [
      "Enterprise data strategy",
      "AI readiness and adoption",
      "Data governance",
      "Technology roadmaps",
      "Fractional Data & AI leadership",
    ],
    proof: { title: "Enterprise Data Modernization", href: "/work#enterprise-data-modernization" },
    work: [
      { title: "Enterprise Data Modernization", href: "/work#enterprise-data-modernization" },
      { title: "Data & AI Readiness Assessment", href: "/assessment" },
    ],
  },
  {
    id: "engineering",
    n: "02",
    name: "Data Engineering & Architecture",
    promise: "I build trusted data foundations that power reporting, analytics and intelligent applications.",
    capabilities: [
      "Modern data ecosystems",
      "Data warehouses and pipelines",
      "System integrations",
      "Semantic layers and metric governance",
      "Data quality frameworks",
    ],
    proof: { title: "Data Architecture & BI Modernization", href: "/work#data-architecture-bi-modernization" },
    work: [
      { title: "Data Architecture & BI Modernization", href: "/work#data-architecture-bi-modernization" },
      { title: "Marketing Attribution & Data Foundation", href: "/work#marketing-attribution-ecosystem" },
    ],
  },
  {
    id: "intelligence",
    n: "03",
    name: "AI & Decision Intelligence",
    promise: "I turn data into automated workflows, predictive insights and better business decisions.",
    capabilities: [
      "Intelligent workflow automation",
      "AI agents and applications",
      "Predictive modeling",
      "Financial and scenario modeling",
      "Business intelligence",
    ],
    proof: { title: "Intelligent Servicing Automation", href: "/work#intelligent-servicing-automation" },
    industries: [{ label: "In private lending", href: "/industries/private-lending" }],
    work: [
      { title: "Intelligent Servicing Automation", href: "/work#intelligent-servicing-automation" },
      { title: "Lead Generation Engine", href: "/work#lead-generation-engine" },
    ],
  },
  {
    id: "solutions",
    n: "04",
    name: "Custom Enterprise Solutions",
    promise: "I design and engineer purpose-built applications around complex business needs.",
    capabilities: [
      "Full-stack applications",
      "Decision-support platforms",
      "APIs and backend services",
      "Enterprise cloud deployment",
      "Custom operational systems",
    ],
    proof: { title: "Financial Decision Intelligence Platform", href: "/work/financial-decision-intelligence" },
    industries: [{ label: "In private lending", href: "/industries/private-lending" }],
    work: [
      { title: "Financial Decision Intelligence Platform", href: "/work/financial-decision-intelligence" },
      { title: "Real Estate Portfolio Platform", href: "/work#real-estate-portfolio-platform" },
    ],
  },
];
