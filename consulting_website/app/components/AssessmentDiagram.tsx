import { Fragment } from "react";

// Diagnostic diagram: how information moves through the business, where it
// breaks, and the roadmap that comes out of it. Static by design; it fades
// in with the page where scroll-driven animation is supported.

const chain = [
  { name: "Data", note: "Sources, pipelines, access" },
  { name: "Business logic", note: "Where definitions live" },
  { name: "Reporting", note: "What leaders see" },
  { name: "Workflows", note: "Manual work and handoffs" },
  { name: "AI readiness", note: "What can be automated" },
];

const roadmap = ["Fix first", "Build next", "Then automate"];

export default function AssessmentDiagram({ dark = false }: { dark?: boolean }) {
  const line = dark ? "bg-ivory/25" : "bg-ink/20";
  return (
    <figure className="m-0" aria-label="Assessment sequence: data, business logic, reporting, workflows and AI readiness, leading to a prioritized roadmap.">
      <ol className="grid gap-0 md:grid-cols-[repeat(5,minmax(0,1fr))]">
        {chain.map((step, i) => (
          <li key={step.name} className="relative reveal">
            <div className="flex items-center md:flex-col md:items-start gap-4 md:gap-0 py-3 md:py-0">
              <div className="flex md:w-full items-center">
                <span aria-hidden="true" className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center border-2 border-brand bg-transparent font-mono text-xs">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < chain.length - 1 && <span aria-hidden="true" className={`hidden md:block h-px flex-1 ${line}`} />}
              </div>
              <div className="md:mt-5 md:pr-4">
                <p className="font-semibold">{step.name}</p>
                <p className="text-sm muted mt-0.5">{step.note}</p>
              </div>
            </div>
            {i < chain.length - 1 && <span aria-hidden="true" className={`md:hidden absolute left-[17px] top-[calc(50%+18px)] h-[calc(100%-36px)] w-px ${line}`} />}
          </li>
        ))}
      </ol>

      <div className="mt-10 md:mt-14 grid md:grid-cols-12 items-center gap-6 reveal">
        <div className="md:col-span-3 flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-10 bg-brand" />
          <span className="eyebrow !opacity-100">Prioritized roadmap</span>
        </div>
        <ol className="md:col-span-9 grid grid-cols-3 border-t-2 border-brand">
          {roadmap.map((r, i) => (
            <Fragment key={r}>
              <li className="pt-3 pr-3">
                <span className="font-mono text-xs muted">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-semibold mt-1">{r}</p>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </figure>
  );
}
