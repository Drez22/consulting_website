"use client";

import type { CSSProperties } from "react";
import { useLifecycle } from "./useLifecycle";

/*
  What I assess, and what you receive. The five dimensions are read left to
  right while a rail underneath fills in green; the rail then drops into the
  prioritized roadmap, whose three stages follow in order.

  With `animate`, it runs the shared in-view lifecycle (.pa): play, hold,
  fade the green back out, replay; paused or reduced motion shows the
  finished state. Without it, or without JavaScript, it is static and
  complete. Text is always visible; only the green progression animates.
*/

const dimensions = [
  { name: "Data", note: "Sources, pipelines and accessibility" },
  { name: "Business Logic", note: "Where definitions and rules live" },
  { name: "Reporting", note: "What leadership sees and trusts" },
  { name: "Workflows", note: "Manual processes and handoffs" },
  { name: "AI Readiness", note: "Opportunities for intelligent automation" },
];

const roadmap = [
  { name: "Fix First", note: "Address foundational gaps." },
  { name: "Build Next", note: "Prioritize high-value capabilities." },
  { name: "Then Automate", note: "Scale on trusted infrastructure." },
];

const START = 300;
const STEP = 600;
const RAIL_MS = STEP * dimensions.length;
const DROP = START + RAIL_MS + 150;
const STAGES = DROP + 500;
const STAGE_STEP = 550;
const BUILD_MS = STAGES + STAGE_STEP * roadmap.length + 300;

const t = (ms: number, extra: Record<string, string> = {}) => ({ "--d": `${ms}ms`, ...extra }) as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

export default function AssessmentDiagram({ dark = false, animate = false }: { dark?: boolean; animate?: boolean }) {
  const { ref, anim, cycle, paused, motion, toggle } = useLifecycle(BUILD_MS, 4500, animate);
  const line = dark ? "bg-ivory/20" : "bg-ink/15";
  const border = dark ? "border-ivory/25" : "border-ink/20";
  const reveal = animate ? "" : "reveal";

  return (
    <figure
      ref={ref}
      className="pa m-0"
      data-anim={anim === "static" ? undefined : anim}
      aria-label="Assessment: data, business logic, reporting, workflows and AI readiness inform a prioritized roadmap: fix first, build next, then automate."
    >
      <p className="eyebrow">What I assess</p>

      <div key={cycle}>
        <ol className="mt-6 grid gap-0 md:grid-cols-[repeat(5,minmax(0,1fr))]">
          {dimensions.map((step, i) => (
            <li key={step.name} className={`relative ${reveal}`}>
              <div className="flex items-center md:flex-col md:items-start gap-4 md:gap-0 py-3 md:py-0">
                <div className="flex md:w-full items-center">
                  <span aria-hidden="true" className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center border-2 ${border} font-mono text-xs`}>
                    <span className="a-out absolute -inset-[2px]">
                      <span className="a-fade absolute inset-0 border-2 border-brand" style={t(START + i * STEP)} />
                    </span>
                    <span className="a-pulse absolute inset-0 bg-brand" style={t(START + i * STEP)} />
                    <span className="relative">{pad(i + 1)}</span>
                  </span>
                  {i < dimensions.length - 1 && <span aria-hidden="true" className={`hidden md:block h-px flex-1 ${line}`} />}
                </div>
                <div className="md:mt-5 md:pr-4">
                  <p className="font-semibold">{step.name}</p>
                  <p className="text-sm muted mt-0.5">{step.note}</p>
                </div>
              </div>
              {i < dimensions.length - 1 && <span aria-hidden="true" className={`md:hidden absolute left-[17px] top-[calc(50%+18px)] h-[calc(100%-36px)] w-px ${line}`} />}
            </li>
          ))}
        </ol>

        {/* The rail collects the five readings and drops into the roadmap. */}
        <div aria-hidden="true" className={`relative mt-10 md:mt-12 h-px ${line}`}>
          <span className="a-out absolute inset-0">
            <span className="a-grow absolute inset-0 bg-brand" style={t(START, { "--dur": `${RAIL_MS}ms`, "--ease": "linear" })} />
          </span>
          <span className="a-out absolute left-0 top-0 h-10 w-px">
            <span className="a-grow-y absolute inset-0 bg-brand" style={t(DROP)} />
          </span>
        </div>

        <div className={`pt-10 grid md:grid-cols-12 gap-6 md:gap-8 ${reveal}`}>
          <div className="md:col-span-3 pl-5">
            <p className="eyebrow">What you receive</p>
            <p className="mt-2 font-semibold">Prioritized roadmap</p>
          </div>
          <ol className="md:col-span-9 grid sm:grid-cols-3 gap-x-6">
            {roadmap.map((r, i) => (
              <li key={r.name} className={`relative border-t-2 ${border} pt-4 pb-2 sm:pb-0`}>
                <span aria-hidden="true" className="a-out absolute -top-[2px] left-0 right-0 h-[2px]">
                  <span className="a-grow absolute inset-0 bg-brand" style={t(STAGES + i * STAGE_STEP, { "--dur": "500ms" })} />
                </span>
                <div className="a-out">
                  <div className="a-rise" style={t(STAGES + i * STAGE_STEP + 150)}>
                    <span className="font-mono text-xs muted">{pad(i + 1)}</span>
                    <p className="font-semibold mt-1">{r.name}</p>
                    <p className="text-sm muted mt-1">{r.note}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {motion && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={paused}
            className="link font-mono text-[0.6875rem] uppercase tracking-[0.12em] min-h-[44px] px-1 opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150"
          >
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> assessment animation</span>
          </button>
        </div>
      )}
    </figure>
  );
}
