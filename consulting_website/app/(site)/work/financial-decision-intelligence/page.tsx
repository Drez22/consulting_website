import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "../../../components/Arrow";
import ClosingCta from "../../../components/ClosingCta";
import NpvDemo from "../../../components/NpvDemo";

export const metadata: Metadata = {
  title: "Financial Decision Intelligence Platform",
  description:
    "Case study: an enterprise decision-support platform that evaluates 28 financial scenarios per asset for a private lender.",
};

const tags = ["Business Strategy", "Financial Modeling", "Data Engineering", "Software Engineering", "Cloud Architecture", "Data Governance"];

const proof = [
  { k: "28", v: "financial scenarios per loan" },
  { k: "1,069", v: "automated tests" },
  { k: "~30", v: "database tables" },
  { k: "3", v: "case selections: base, best and worst" },
];

const capabilities = [
  { title: "Versioned assumptions and rate cards", body: "Every financial assumption is centralized and version-controlled, so any past evaluation can be reproduced exactly." },
  { title: "Standardized scenario selection", body: "Base, best and worst case selections make strategies comparable across assets and across analysts." },
  { title: "Automated month-end snapshots", body: "Portfolio state is captured automatically each month, preserving the history behind every decision." },
  { title: "Documented REST API", body: "Scenario results and inputs are available to other systems through a documented interface." },
  { title: "Company-hosted Azure deployment", body: "The platform runs inside the client's own Azure environment with a dedicated PostgreSQL database." },
];

export default function CaseStudy() {
  return (
    <>
      {/* Hero */}
      <section className="surface-ink">
        <div className="wrap pt-12 pb-20 md:pt-16 md:pb-28">
          <Link href="/work" className="link font-mono text-xs uppercase tracking-[0.12em] opacity-80 hover:opacity-100">
            Selected Work
          </Link>
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Case study / Private lending</p>
              <h1 className="display mt-6">Financial Decision Intelligence Platform</h1>
              <p className="lede mt-8 max-w-2xl muted">
                From unstructured, judgment-led evaluation to a defined, repeatable, data-driven decision-making
                framework.
              </p>
            </div>
            <div className="lg:col-span-4 border-l-2 border-brand pl-6">
              <p className="font-bold leading-none tracking-[-0.06em] text-[clamp(6rem,4rem+8vw,10rem)] text-brand">28</p>
              <p className="mt-3 font-semibold">comparable financial scenarios per asset</p>
            </div>
          </div>
          <p className="mt-14 font-mono text-xs uppercase tracking-[0.1em] opacity-70">{tags.join(" / ")}</p>
        </div>
      </section>

      {/* Narrative */}
      <section className="surface-ivory" aria-label="Context, solution and outcome">
        <div className="wrap section grid gap-16">
          {[
            {
              label: "Context",
              body: "A private lender relied on institutional knowledge and manual financial modeling to evaluate distressed asset resolution strategies. There was no central framework for comparing outcomes, governing assumptions or preserving historical decisions.",
            },
            {
              label: "Solution",
              body: "I designed and engineered an enterprise decision-support platform that evaluates 28 financial scenarios per asset, projecting monthly cash flow, NPV and profitability. It centralizes financial assumptions, standardizes scenario selection and preserves historical decisions through version-controlled inputs and automated portfolio snapshots.",
            },
            {
              label: "Outcome",
              body: "A defined, repeatable, data-driven decision-making framework in place of unstructured, judgment-led evaluation, with 28 comparable financial scenarios for every asset.",
            },
          ].map((s) => (
            <div key={s.label} className="grid gap-4 lg:grid-cols-12 lg:gap-8 reveal">
              <h2 className="lg:col-span-3 eyebrow !opacity-100 pt-2">{s.label}</h2>
              <p className="lg:col-span-8 text-[clamp(1.25rem,1.1rem+0.7vw,1.75rem)] leading-[1.45] tracking-[-0.01em]">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo */}
      <section className="surface-ink" aria-labelledby="demo-title">
        <div className="wrap section">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-8 mb-12">
            <div className="lg:col-span-6">
              <p className="eyebrow">Synthetic demonstration</p>
              <h2 id="demo-title" className="h2 mt-5">
                Compare strategies the way the platform does.
              </h2>
            </div>
            <p className="lg:col-span-5 lg:col-start-8 self-end muted">
              Pick a case and a resolution strategy. The numbers are invented for a sample asset, but the comparison
              works the way the real platform does: every strategy, every case, on the same basis.
            </p>
          </div>
          <NpvDemo />
        </div>
      </section>

      {/* Proof points */}
      <section className="surface-ivory" aria-labelledby="proof-title">
        <div className="wrap section">
          <h2 id="proof-title" className="eyebrow !opacity-100">
            Built to enterprise standards
          </h2>
          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-ink/15">
            {proof.map((p, i) => (
              <div key={p.v} className={`py-8 pr-6 border-b lg:border-b-0 border-ink/15 ${i % 2 === 1 ? "pl-6 border-l" : ""} ${i > 0 ? "lg:pl-6 lg:border-l" : ""}`}>
                <dt className="sr-only">{p.v}</dt>
                <dd>
                  <span className="block text-5xl md:text-6xl font-bold tracking-[-0.04em]">{p.k}</span>
                  <span className="block mt-3 muted">{p.v}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Architecture and governance */}
      <section className="surface-ivory border-t border-ink/10" aria-labelledby="arch-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">Architecture and governance</p>
            <h2 id="arch-title" className="h3 mt-5">
              Decisions you can explain, reproduce and audit.
            </h2>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6 border-t border-ink/15">
            {capabilities.map((c) => (
              <li key={c.title} className="grid gap-2 md:grid-cols-7 md:gap-8 border-b border-ink/15 py-6 reveal">
                <h3 className="md:col-span-3 font-semibold">{c.title}</h3>
                <p className="md:col-span-4 muted">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-ivory border-t border-ink/10">
        <div className="wrap py-12 flex flex-wrap items-center justify-between gap-6">
          <p className="text-sm muted max-w-xl">
            Client details are anonymized. Figures describe the delivered platform; no operational or financial results
            are claimed here.
          </p>
          <Link href="/work" className="btn btn-secondary">
            More selected work <Arrow />
          </Link>
        </div>
      </section>

      <ClosingCta title="Making high-stakes decisions on spreadsheets and judgment?" body="I can help you turn that knowledge into a governed, repeatable framework your team can trust." />
    </>
  );
}
