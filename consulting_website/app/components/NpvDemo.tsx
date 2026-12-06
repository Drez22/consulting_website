"use client";

import { useId, useMemo, useState } from "react";

/*
  Synthetic scenario demo for the flagship case study. Every number here is
  illustrative: a made-up asset with made-up assumptions. It shows how the
  platform compares resolution strategies, not client results.
*/

const STRATEGIES = ["Loan modification", "Discounted payoff", "Note sale", "Foreclosure and REO sale"] as const;
const CASES = ["Worst", "Base", "Best"] as const;
type Strategy = (typeof STRATEGIES)[number];
type Case = (typeof CASES)[number];

const MONTHS = 36;
const RATE = 0.1 / 12;

function flows(strategy: Strategy, c: Case): number[] {
  const k = CASES.indexOf(c); // 0 worst, 1 base, 2 best
  const cf = new Array(MONTHS + 1).fill(0);
  switch (strategy) {
    case "Loan modification": {
      const pay = [6, 6.5, 7][k];
      const last = [14, MONTHS, MONTHS][k];
      for (let m = 3; m <= last; m++) cf[m] += pay;
      if (k === 0) {
        for (let m = 15; m <= 34; m++) cf[m] -= 5;
        cf[34] += 600;
      } else cf[MONTHS] += [0, 760, 820][k];
      cf[1] -= 6;
      break;
    }
    case "Discounted payoff":
      cf[1] -= 10;
      cf[[6, 4, 3][k]] += [560, 650, 720][k];
      break;
    case "Note sale":
      cf[1] -= 6;
      cf[2] += [520, 590, 640][k];
      break;
    case "Foreclosure and REO sale": {
      const t = [30, 22, 16][k];
      for (let m = 1; m <= t; m++) cf[m] -= 8;
      cf[t] += [820, 880, 930][k];
      break;
    }
  }
  return cf;
}

function cumulativePv(cf: number[]) {
  let total = 0;
  return cf.map((v, m) => (total += v / Math.pow(1 + RATE, m)));
}

const W = 560;
const H = 300;
const PAD = { l: 44, r: 16, t: 16, b: 32 };
const Y_MIN = -100;
const Y_MAX = 900;
const x = (m: number) => PAD.l + (m / MONTHS) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * (H - PAD.t - PAD.b);

function pathFor(series: number[]) {
  return series.map((v, m) => `${m === 0 ? "M" : "L"}${x(m).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
}

const fmt = (v: number) => `$${Math.round(v).toLocaleString("en-US")}k`;

export default function NpvDemo() {
  const [strategy, setStrategy] = useState<Strategy>("Discounted payoff");
  const [scenario, setScenario] = useState<Case>("Base");
  const id = useId();

  const all = useMemo(
    () =>
      STRATEGIES.map((s) => {
        const series = cumulativePv(flows(s, scenario));
        return { s, series, npv: series[MONTHS] };
      }),
    [scenario],
  );
  const ranked = [...all].sort((a, b) => b.npv - a.npv);
  const selected = all.find((a) => a.s === strategy)!;

  return (
    <div className="border border-ivory/15">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/15 px-5 py-3 font-mono text-[0.75rem] uppercase tracking-[0.12em]">
        <span>Scenario explorer</span>
        <span className="opacity-70">Illustrative data. Synthetic asset, not client results.</span>
      </div>

      <div className="grid gap-0 lg:grid-cols-12">
        <div className="lg:col-span-4 border-b border-ivory/15 lg:border-b-0 lg:border-r p-5 flex flex-col gap-7">
          <fieldset>
            <legend className="eyebrow mb-3">Case</legend>
            <div className="grid grid-cols-3 border border-ivory/20">
              {CASES.map((c) => (
                <label
                  key={c}
                  className={`relative cursor-pointer text-center py-2.5 text-sm transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ivory ${
                    scenario === c ? "bg-ivory text-ink font-semibold" : "hover:bg-ivory/10"
                  }`}
                >
                  <input
                    type="radio"
                    name={`${id}-case`}
                    value={c}
                    checked={scenario === c}
                    onChange={() => setScenario(c)}
                    className="sr-only"
                  />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="eyebrow mb-3">Resolution strategy</legend>
            <div className="flex flex-col">
              {STRATEGIES.map((s) => {
                const npv = all.find((a) => a.s === s)!.npv;
                const on = s === strategy;
                return (
                  <label
                    key={s}
                    className={`flex cursor-pointer items-center justify-between gap-3 border-b border-ivory/12 py-3 text-[0.9375rem] transition-opacity duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ivory ${
                      on ? "opacity-100" : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${id}-strategy`}
                      value={s}
                      checked={on}
                      onChange={() => setStrategy(s)}
                      className="sr-only"
                    />
                    <span className="flex items-center gap-3">
                      <span aria-hidden="true" className={`h-2.5 w-2.5 ${on ? "bg-brand" : "border border-ivory/50"}`} />
                      {s}
                    </span>
                    <span className="font-mono text-[0.8125rem] tabular-nums">{fmt(npv)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="lg:col-span-8 p-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Net present value, {scenario.toLowerCase()} case</p>
              <p className="mt-2 text-4xl font-bold tracking-[-0.03em] tabular-nums" aria-live="polite">
                {fmt(selected.npv)}
              </p>
            </div>
            <p className="text-sm opacity-75">
              Ranked {ranked.findIndex((r) => r.s === strategy) + 1} of {STRATEGIES.length} for this case
            </p>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="mt-5 w-full h-auto" role="img" aria-label={`Cumulative discounted cash flow over ${MONTHS} months for each strategy, ${scenario.toLowerCase()} case. ${strategy} is highlighted.`}>
            {[0, 200, 400, 600, 800].map((v) => (
              <g key={v}>
                <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="#F5F3ED" strokeOpacity={v === 0 ? 0.35 : 0.1} />
                <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize="13" fill="#F5F3ED" fillOpacity="0.7" fontFamily="var(--font-mono)">
                  {v}
                </text>
              </g>
            ))}
            {[0, 12, 24, 36].map((m) => (
              <text key={m} x={x(m)} y={H - 10} textAnchor="middle" fontSize="13" fill="#F5F3ED" fillOpacity="0.7" fontFamily="var(--font-mono)">
                M{m}
              </text>
            ))}
            {all
              .filter((a) => a.s !== strategy)
              .map((a) => (
                <path key={a.s} d={pathFor(a.series)} fill="none" stroke="#F5F3ED" strokeOpacity="0.28" strokeWidth="1.25" style={{ transition: "d 300ms ease" }} />
              ))}
            <path d={pathFor(selected.series)} fill="none" stroke="#43876F" strokeWidth="3" style={{ transition: "d 300ms ease" }} />
            <circle cx={x(MONTHS)} cy={y(selected.npv)} r="5" fill="#43876F" style={{ transition: "cy 300ms ease" }} />
          </svg>
          <p className="mt-3 text-sm opacity-75">
            Cumulative discounted cash flow in thousands of dollars, 10% annual discount rate. This explorer shows 12
            illustrative scenarios. The production platform evaluates 28 per asset.
          </p>
        </div>
      </div>
    </div>
  );
}
