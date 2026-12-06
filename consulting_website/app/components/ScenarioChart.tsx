"use client";

import type { CSSProperties } from "react";
import { useLifecycle } from "./useLifecycle";

/*
  Illustrative scenario projections for the Proof of Work section. 28 synthetic
  curves of cumulative net value over 60 months are drawn one after another,
  then the base, best and worst cases are picked out in green while the rest
  recede. The data is generated from a fixed seed: it is not client data and
  not platform output. Uses the same in-view lifecycle as the practice
  illustrations (.pa), so it loops, resets off screen, pauses and respects
  reduced motion.
*/

const G = "#43876F";
const W = 420;
const H = 250;
const X0 = 34;
const X1 = 372;
const Y_TOP = 24;
const Y_BOT = 206;
const MONTHS = 60;
const MIN = -0.42;
const MAX = 1.08;

const x = (m: number) => X0 + (m / MONTHS) * (X1 - X0);
const y = (v: number) => Y_BOT - ((v - MIN) / (MAX - MIN)) * (Y_BOT - Y_TOP);

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 28 synthetic resolution paths: an early cost dip, then recovery toward a
// final value with its own shape and timing.
const SCENARIOS = (() => {
  const r = rng(28);
  return Array.from({ length: 28 }, (_, i) => {
    const final = -0.22 + (i / 27) * 1.2 + (r() - 0.5) * 0.08;
    const dip = 0.06 + r() * 0.24;
    const recover = 10 + r() * 22;
    const shape = 0.75 + r() * 1.4;
    const phase = r() * 6;
    const pts: [number, number][] = [];
    for (let m = 0; m <= MONTHS; m += 2) {
      const s = m / MONTHS;
      const cost = m < recover ? dip * Math.sin((Math.PI * m) / recover) : 0;
      const wiggle = 0.018 * Math.sin(m / 3.2 + phase) * s;
      pts.push([m, final * Math.pow(s, shape) - cost + wiggle]);
    }
    const d = pts.map(([m, v], k) => `${k ? "L" : "M"}${x(m).toFixed(1)} ${y(v).toFixed(1)}`).join("");
    return { d, final: pts[pts.length - 1][1] };
  });
})();

const ranked = SCENARIOS.map((s, i) => ({ i, f: s.final })).sort((a, b) => a.f - b.f);
const WORST = ranked[0].i;
const BEST = ranked[ranked.length - 1].i;
const BASE = ranked[Math.floor(ranked.length / 2)].i;

const DRAW_START = 500;
const STAGGER = 70;
const DRAW_MS = 1300;
const HIGHLIGHT = DRAW_START + 27 * STAGGER + DRAW_MS + 700; // let the range sit first
const LABELS = HIGHLIGHT + 700;
const BUILD_MS = LABELS + 700;

const LABEL = {
  fontFamily: "var(--font-mono)",
  fontSize: 10.5,
  letterSpacing: 1,
  fill: "currentColor",
  stroke: "none",
} as const;

const dl = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const HIGHLIGHTS = [
  { i: BEST, name: "BEST", dash: undefined, width: 2 },
  { i: BASE, name: "BASE", dash: undefined, width: 2.75 },
  { i: WORST, name: "WORST", dash: "5 4", width: 2 },
];

export default function ScenarioChart({ className = "" }: { className?: string }) {
  const { ref, anim, cycle, paused, motion, toggle } = useLifecycle(BUILD_MS);

  return (
    <figure className={className}>
      <div ref={ref} className="pa" data-anim={anim === "static" ? undefined : anim}>
        <div
          role="img"
          aria-label="Illustrative chart: 28 synthetic financial scenarios of cumulative net value over 60 months, with the base, best and worst cases highlighted."
        >
          <svg key={cycle} viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden="true">
            {/* Axes and the starting position */}
            <g className="a-fade" style={dl(0)}>
              <path d={`M${X0} ${Y_TOP - 8}V${Y_BOT + 16}H${X1 + 6}`} strokeOpacity="0.45" />
              <path d={`M${X0} ${y(0)}H${X1}`} strokeOpacity="0.22" strokeDasharray="2 4" />
              {[0, 12, 24, 36, 48, 60].map((m) => (
                <g key={m}>
                  <path d={`M${x(m)} ${Y_BOT + 16}v4`} strokeOpacity="0.45" />
                  <text {...LABEL} x={x(m)} y={Y_BOT + 34} textAnchor="middle" opacity="0.55">
                    {m === 0 ? "M0" : `M${m}`}
                  </text>
                </g>
              ))}
              <text {...LABEL} x={X0 - 14} y={(Y_TOP + Y_BOT) / 2} textAnchor="middle" opacity="0.55" transform={`rotate(-90 ${X0 - 14} ${(Y_TOP + Y_BOT) / 2})`}>
                NET VALUE
              </text>
            </g>
            <circle className="a-fade" style={dl(250)} cx={X0} cy={y(0)} r="3.5" fill={G} stroke="none" />

            {/* All 28 scenarios, drawn one after another, then receding */}
            <g className="a-dim" style={dl(HIGHLIGHT)}>
              {SCENARIOS.map((s, i) => (
                <path key={i} className="a-draw" style={dl(DRAW_START + i * STAGGER)} pathLength={1} d={s.d} strokeLinejoin="round" />
              ))}
            </g>

            {/* Base, best and worst picked out in green */}
            {HIGHLIGHTS.map((h) => (
              <path
                key={h.name}
                // The dashed worst case fades in: a dash pattern cannot share the draw-on stroke.
                className={h.dash ? "a-fade" : "a-draw"}
                style={dl(HIGHLIGHT)}
                pathLength={h.dash ? undefined : 1}
                d={SCENARIOS[h.i].d}
                stroke={G}
                strokeWidth={h.width}
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={h.dash}
              />
            ))}
            {HIGHLIGHTS.map((h) => (
              <text key={h.name} className="a-fade" style={{ ...dl(LABELS), fill: G }} {...LABEL} x={X1 + 4} y={y(SCENARIOS[h.i].final) + 3.5} opacity="1">
                {h.name}
              </text>
            ))}
          </svg>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] opacity-60">Illustrative scenario projections</span>
        {motion && (
          <button
            type="button"
            onClick={toggle}
            aria-pressed={paused}
            className="link font-mono text-[0.6875rem] uppercase tracking-[0.12em] min-h-[44px] px-1 opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150"
          >
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> chart animation</span>
          </button>
        )}
      </figcaption>
    </figure>
  );
}
