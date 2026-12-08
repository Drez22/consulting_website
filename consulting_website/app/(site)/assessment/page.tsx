import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import Arrow from "../../components/Arrow";
import AssessmentDiagram from "../../components/AssessmentDiagram";
import SectionHead from "../../components/SectionHead";
import { site } from "../../content/site";
import JsonLd from "../../components/JsonLd";
import { assessmentGraph } from "../../lib/pageGraphs";

export const metadata: Metadata = pageMetadata("assessment");

const symptoms = [
  "Reports do not reconcile.",
  "Historical numbers are difficult to recreate.",
  "Teams disagree on KPI definitions.",
  "Business logic lives in spreadsheets, queries or people's heads.",
];

const assess = [
  "Business processes and operational friction",
  "Data infrastructure and accessibility",
  "Reporting reliability and metric governance",
  "Existing systems and integrations",
  "Automation and AI readiness",
  "Organizational priorities",
];

const review = [
  "Interviews with business, finance and data leaders",
  "Source systems and data flows",
  "Critical dashboards and recurring reports",
  "Embedded code, custom logic and manual workflows",
  "KPI definitions and metric inconsistencies",
  "Historical reporting gaps",
  "Documentation and ownership gaps",
  "AI and automation readiness constraints",
];

const deliverables = [
  "Current-state assessment across data, business logic and reporting",
  "Prioritized gaps and risks, with dependencies identified",
  "Historical reporting gap assessment",
  "Data architecture recommendation and roadmap",
  "AI-readiness implications",
  "Recommended first pilot",
  "Executive summary and detailed findings report",
  "Executive readout session",
];

const value = [
  "Less time reconciling numbers across teams, dashboards and spreadsheets",
  "Shared KPI definitions across data, finance, operations and leadership",
  "A clear first pilot instead of guessing what to build next",
  "Hidden logic, ownership gaps and manual workflows found before they become larger risks",
];

const weeks = [
  { week: "Week 1", items: ["Interviews with business and data leaders", "Source system and data flow review", "Dashboard, report and logic review"] },
  { week: "Week 2", items: ["Findings synthesis", "Risk assessment", "Architecture recommendation"] },
  { week: "Week 3", items: ["Executive readout", "Recommended first pilot", "Detailed findings report", "Implementation options"] },
];

const pathway = ["Assessment", "Prioritized roadmap", "Targeted implementation", "Ongoing partnership, where it fits"];

function Cta({ className = "" }: { className?: string }) {
  return (
    <a href={site.calendly} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${className}`}>
      Discuss an Assessment <Arrow />
      <span className="sr-only">(opens scheduling in a new tab)</span>
    </a>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="border-t rule">
      {items.map((t) => (
        <li key={t} className="flex items-baseline gap-4 border-b rule py-3">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] bg-brand" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AssessmentPage() {
  return (
    <>
      <JsonLd data={assessmentGraph()} />
      {/* Hero */}
      <section className="surface-ivory">
        <div className="wrap pt-16 pb-20 md:pt-24 md:pb-28 grid gap-12 lg:grid-cols-12 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <SectionHead
              as="h1"
              eyebrow="Data & AI Readiness Assessment"
              title="You do not need to know what to build."
              lede="For organizations that know something needs to change but are unsure whether the answer is better data, improved reporting, AI automation or a custom application. I assess how information moves through your business, where it breaks down and what should be built first."
            />
            <Cta className="mt-10" />
          </div>
          <dl className="lg:col-span-4 border-t border-ink/15">
            {[
              ["Format", "Fixed scope"],
              ["Duration", "3 weeks"],
              ["Investment", "$14,000"],
              ["You receive", "A prioritized roadmap"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-ink/15 py-3">
                <dt className="muted">{k}</dt>
                <dd className="font-semibold text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Problem */}
      <section className="surface-ink" aria-labelledby="problem-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">The problem</p>
            <h2 id="problem-title" className="h3 mt-5">
              The symptoms show up before the problem is obvious.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ul>
              {symptoms.map((s) => (
                <li key={s} className="border-t border-ivory/15 py-5 text-[clamp(1.375rem,1.1rem+1.2vw,2.25rem)] font-semibold tracking-[-0.02em] leading-tight reveal">
                  {s}
                </li>
              ))}
            </ul>
            <p className="border-t-2 border-brand pt-6 lede">
              AI and automation cannot compensate for an untrusted data foundation.
            </p>
          </div>
        </div>
      </section>

      {/* Diagnostic */}
      <section className="surface-ivory" aria-labelledby="diag-title">
        <div className="wrap section">
          <SectionHead
            id="diag-title"
            eyebrow="The diagnostic"
            title="Follow the data through the business."
            lede="I trace how information moves today, from source systems and business logic through reporting, manual workflows and downstream automation. Each break in the chain becomes a prioritized item on the roadmap."
            className="mb-16"
          />
          <AssessmentDiagram />
        </div>
      </section>

      {/* What I assess */}
      <section className="surface-ink" aria-labelledby="assess-title">
        <div className="wrap section grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Scope</p>
            <h2 id="assess-title" className="h3 mt-5 mb-8">
              What I assess
            </h2>
            <List items={assess} />
          </div>
          <div>
            <p className="eyebrow">Method</p>
            <h2 className="h3 mt-5 mb-8">How I review it</h2>
            <List items={review} />
          </div>
        </div>
      </section>

      {/* What you receive */}
      <section className="surface-ivory" aria-labelledby="receive-title">
        <div className="wrap section">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="eyebrow">Deliverables</p>
              <h2 id="receive-title" className="h2 mt-5">
                What you receive
              </h2>
              <p className="lede mt-6 muted">
                A current-state assessment, prioritized gaps and risks, and a practical roadmap for what to build first.
                Every recommendation connects the data foundation to a business outcome.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <List items={deliverables} />
            </div>
          </div>

          <blockquote className="mt-20 md:mt-28 border-l-2 border-brand pl-6 md:pl-10 max-w-4xl reveal">
            <p className="eyebrow">Leadership gets a clear answer to</p>
            <p className="mt-4 text-[clamp(1.5rem,1.2rem+1.4vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.02em]">
              What foundation needs to exist so we can trust our numbers, recreate history, reduce manual work and build
              AI or automation on solid ground?
            </p>
          </blockquote>

          <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:gap-8">
            <h3 className="lg:col-span-5 eyebrow !opacity-100 pt-3">Why it matters</h3>
            <div className="lg:col-span-6 lg:col-start-7">
              <List items={value} />
            </div>
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="surface-ivory border-t border-ink/10" aria-labelledby="structure-title">
        <div className="wrap section">
          <SectionHead
            id="structure-title"
            eyebrow="Engagement structure"
            title="Three weeks. Fixed scope. $14,000."
            lede="Scope is confirmed before the engagement begins."
            className="mb-14"
          />
          <ol className="grid md:grid-cols-3 border-t-2 border-ink">
            {weeks.map((w, i) => (
              <li key={w.week} className={`py-8 md:pr-8 ${i > 0 ? "md:pl-8 md:border-l border-ink/15" : ""} border-b md:border-b-0 border-ink/15`}>
                <p className="font-mono text-xs uppercase tracking-[0.12em]">{w.week}</p>
                <ul className="mt-4 grid gap-2">
                  {w.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <h3 className="h3">Where it can lead</h3>
              <p className="mt-4 muted">
                The assessment stands on its own. If you want help building the recommended foundation, implementation
                options are part of the readout, with no obligation.
              </p>
            </div>
            <ol className="lg:col-span-6 lg:col-start-7 flex flex-col">
              {pathway.map((p, i) => (
                <li key={p} className="flex items-center gap-4 border-b border-ink/15 py-3">
                  <span className={`h-2.5 w-2.5 shrink-0 ${i === 0 ? "bg-brand" : "border border-ink/40"}`} aria-hidden="true" />
                  <span className={i === 0 ? "font-semibold" : ""}>{p}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="surface-ink" aria-labelledby="assess-cta">
        <div className="wrap section grid gap-10 lg:grid-cols-12 items-end">
          <div className="lg:col-span-8">
            <span aria-hidden="true" className="block h-1 w-16 bg-brand mb-10" />
            <h2 id="assess-cta" className="h2">
              Know something is off, but not sure what to fix first?
            </h2>
            <p className="lede mt-6 muted">Book a 30-minute call. We will talk through what you are seeing and whether an assessment fits.</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Cta />
          </div>
        </div>
      </section>
    </>
  );
}
