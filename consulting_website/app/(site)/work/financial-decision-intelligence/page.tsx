import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../../lib/metadata";
import { CaseCapabilities, CaseDisclosure, CaseHero, CaseNarrative, CaseSectionHead, CaseStats } from "../../../components/CaseStudy";
import ClosingCta from "../../../components/ClosingCta";
import NpvDemo from "../../../components/NpvDemo";
import JsonLd from "../../../components/JsonLd";
import { caseStudyGraph } from "../../../lib/pageGraphs";

export const metadata: Metadata = pageMetadata("fdi");

const tags = ["Business Strategy", "Financial Modeling", "Data Engineering", "Software Engineering", "Cloud Architecture", "Data Governance"];

const narrative = [
  {
    label: "Context",
    body: "A private lender relied on institutional knowledge and manual financial modeling to evaluate distressed asset resolution strategies. Without a centralized evaluation framework, comparing alternatives, governing financial assumptions, and preserving historical decisions was difficult.",
  },
  {
    label: "Solution",
    body: "I designed and engineered a financial decision-support platform that evaluates 28 scenarios per asset, projecting monthly cash flow, net present value, and profitability. The platform centralizes financial assumptions, standardizes scenario evaluation, and preserves historical decisions through version-controlled inputs and automated portfolio snapshots.",
  },
  {
    label: "Outcome",
    body: "A standardized financial evaluation framework that allows teams to compare resolution strategies using consistent assumptions, evaluate financial trade-offs, and preserve the rationale behind decisions.",
  },
];

const stats = [
  { value: "28", label: "Comparable financial scenarios per asset, so every strategy is weighed on the same basis." },
  { value: "1,050+", label: "Automated tests guarding calculation logic and software reliability as the platform changes." },
  { value: "34", label: "Database tables supporting the platform's financial, operational, and governance requirements." },
  { value: "3", label: "Standardized assumption cases, best, base, and worst, applied consistently across assets." },
];

const capabilities = [
  {
    title: "Versioned assumptions and rate cards",
    body: "Centralized, version-controlled financial assumptions support consistent evaluations and the reproduction of historical analyses.",
  },
  {
    title: "Standardized scenario selection",
    body: "Best, base, and worst case assumptions provide a consistent framework for comparing resolution strategies across assets and analysts.",
  },
  {
    title: "Automated month-end snapshots",
    body: "Scheduled portfolio snapshots preserve historical financial evaluations and support period-over-period analysis.",
  },
  {
    title: "Documented REST API",
    body: "A documented interface makes scenario inputs and results available for integration with other business systems.",
  },
  {
    title: "Company-hosted Azure deployment",
    body: "The platform is designed to operate within the client's own Azure environment with a dedicated PostgreSQL database.",
  },
];

export default function CaseStudy() {
  return (
    <>
      <JsonLd data={caseStudyGraph()} />
      <CaseHero
        eyebrow={
          <>
            Case study /{" "}
            <Link href="/industries/private-lending" className="link">
              Private lending
            </Link>
          </>
        }
        title="Financial Decision Intelligence Platform"
        lede="Transforming the evaluation of distressed assets from manual financial modeling into a consistent, repeatable framework for comparing resolution strategies."
        metric={{ value: "28", label: "Comparable financial scenarios per asset" }}
        tags={tags}
        jump={{ label: "Explore the Interactive Demo", href: "#demo" }}
      />

      <CaseNarrative items={narrative} />

      {/* Interactive demonstration */}
      <section id="demo" className="surface-ink scroll-mt-16" aria-labelledby="demo-title" data-analytics-demo="npv-scenario-explorer">
        <div className="wrap section">
          <CaseSectionHead eyebrow="Interactive demonstration" title="One asset. Multiple strategies. A consistent basis for comparison." id="demo-title">
            <p className="muted">
              Should a lender modify a loan, negotiate a discounted payoff, sell the note, or pursue foreclosure? Explore
              how different resolution strategies and financial assumptions affect the projected value of a sample
              asset.
            </p>
            <p className="muted">The numbers are synthetic, but the comparison illustrates the principles behind the delivered platform.</p>
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] opacity-80">
              Select a case and resolution strategy to compare projected financial outcomes.
            </p>
          </CaseSectionHead>
          <NpvDemo />
        </div>
      </section>

      <CaseStats eyebrow="Engineering depth" title="Engineered for consistency, reliability, and scale." stats={stats} />

      <CaseCapabilities eyebrow="Architecture and governance" title="Decisions you can explain, reproduce and audit." items={capabilities} />

      <CaseDisclosure>
        Client details are anonymized. Figures describe the delivered platform; no operational or financial results are
        claimed here.
      </CaseDisclosure>

      <ClosingCta
        title="Making high-stakes decisions with spreadsheets and institutional knowledge?"
        body="I can help you translate that expertise into a governed, repeatable decision-support framework that your team can trust."
      />
    </>
  );
}
