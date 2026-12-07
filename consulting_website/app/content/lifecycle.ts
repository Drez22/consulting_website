export type Stage = { n: string; title: string; body: string; layer: string };

// The three brand pillars group the seven stages.
export type Pillar = { name: string; line: string; stages: string[] };

export const pillars: Pillar[] = [
  { name: "Strategy", line: "Identify the right problems.", stages: ["01", "02"] },
  { name: "Engineering", line: "Build the right solutions.", stages: ["03", "04", "05"] },
  { name: "Execution", line: "Deliver lasting capabilities.", stages: ["06", "07"] },
];

export const pillarOf = (n: string) => pillars.findIndex((p) => p.stages.includes(n));

// The seven-stage approach. `layer` labels the part of the architecture
// illustration that lights up for each stage.
export const lifecycle: Stage[] = [
  {
    n: "01",
    title: "Business Discovery",
    body: "Understand operations, identify friction and prioritize high-value opportunities.",
    layer: "Operations",
  },
  {
    n: "02",
    title: "Solution Architecture",
    body: "Translate business needs into scalable technical designs and implementation roadmaps.",
    layer: "Blueprint",
  },
  {
    n: "03",
    title: "Data Foundation",
    body: "Engineer reliable infrastructure, integrations and governed data assets.",
    layer: "Data",
  },
  {
    n: "04",
    title: "Analytics & AI",
    body: "Develop financial models, predictive insights and intelligent automation.",
    layer: "Models",
  },
  {
    n: "05",
    title: "Application Development",
    body: "Transform technical capabilities into intuitive, functional business applications.",
    layer: "Application",
  },
  {
    n: "06",
    title: "Enterprise Deployment",
    body: "Integrate, test and deploy solutions within existing technology environments.",
    layer: "Environment",
  },
  {
    n: "07",
    title: "Business Enablement",
    body: "Support adoption, communicate outcomes and continuously improve solutions.",
    layer: "People",
  },
];
