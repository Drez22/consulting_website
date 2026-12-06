export type Practice = {
  id: string;
  n: string;
  name: string;
  promise: string;
  capabilities: string[];
  work: { title: string; href: string }[];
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
      "Fractional leadership",
    ],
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
      "Data warehouses",
      "System integrations",
      "Semantic layers",
      "Data quality frameworks",
    ],
    work: [
      { title: "Data Architecture & BI Modernization", href: "/work#data-architecture-bi-modernization" },
      { title: "Marketing Attribution Ecosystem", href: "/work#marketing-attribution-ecosystem" },
    ],
  },
  {
    id: "intelligence",
    n: "03",
    name: "AI & Decision Intelligence",
    promise: "I turn data into automated workflows, predictive insights and better decisions.",
    capabilities: [
      "Intelligent automation",
      "AI agents",
      "Predictive modeling",
      "Financial modeling",
      "Business intelligence",
    ],
    work: [
      { title: "Intelligent Servicing Automation", href: "/work#intelligent-servicing-automation" },
      { title: "Lead Generation Engine", href: "/work#lead-generation-engine" },
    ],
  },
  {
    id: "solutions",
    n: "04",
    name: "Custom Enterprise Solutions",
    promise: "I engineer purpose-built applications around complex business needs.",
    capabilities: [
      "Full-stack applications",
      "Decision-support platforms",
      "APIs and backend services",
      "Cloud deployment",
      "Operational platforms",
    ],
    work: [
      { title: "Financial Decision Intelligence Platform", href: "/work/financial-decision-intelligence" },
      { title: "Real Estate Portfolio Platform", href: "/work#real-estate-portfolio-platform" },
    ],
  },
];
