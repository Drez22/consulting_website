"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/*
  Signature hero: disorder to organization, told in three phases.
    Strategy     scattered, noisy data; a few signals are picked out
    Engineering  the data is routed into orderly streams
    Execution    the streams resolve into a connected system with one clear path
  It loops slowly and seamlessly: the system holds, then gently dissolves back
  into scatter. Canvas only, Ink / Ivory / Green only. Pauses offscreen and
  on request. Reduced motion draws the final state with no animation.
*/

const GREEN = "#43876F";
const IVORY = "245,243,237";
const INK = "#101820";

// One cycle, in seconds.
const CYCLE = 18;
const T = {
  scatter: [0, 3.2], // Strategy
  toStream: [3.2, 6.0], // Engineering
  toSystem: [7.6, 10.2], // Execution
  edges: [9.4, 11.0],
  accent: [10.6, 11.8],
  dissolve: [15.4, CYCLE],
} as const;
const PHASES = ["Strategy", "Engineering", "Execution"] as const;

const COLS = [0.08, 0.36, 0.64, 0.92];
const COL_COUNTS = [14, 12, 12, 10];
const LANES = 6;

type Node = {
  sx: number;
  sy: number;
  drift: number;
  speed: number;
  size: number;
  lane: number;
  s0: number;
  fx: number;
  fy: number;
  col: number;
  accent: boolean;
  signal: boolean; // picked out during the Strategy phase
};

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const seg = (t: number, [a, b]: readonly [number, number]) => ease(clamp01((t - a) / (b - a)));

function laneY(lane: number, s: number) {
  const spread = (lane - (LANES - 1) / 2) / ((LANES - 1) / 2);
  return 0.5 + spread * 0.38 * (1 - 0.6 * s) + 0.02 * Math.sin(s * Math.PI * 2 + lane);
}

function buildNodes() {
  const r = rng(20270101);
  const nodes: Node[] = [];
  let i = 0;
  COL_COUNTS.forEach((count, col) => {
    for (let k = 0; k < count; k++) {
      nodes.push({
        sx: 0.04 + r() * 0.92,
        sy: 0.04 + r() * 0.92,
        drift: r() * Math.PI * 2,
        speed: 0.5 + r() * 0.9,
        size: 0.6 + r() * 1.1,
        lane: i % LANES,
        s0: r(),
        fx: COLS[col],
        fy: 0.07 + (0.86 * (k + 0.5)) / count,
        col,
        accent: false,
        signal: false,
      });
      i++;
    }
  });

  const byCol = COLS.map((_, c) => nodes.map((n, idx) => ({ n, idx })).filter((o) => o.n.col === c));
  const edges: [number, number, boolean][] = [];
  for (let c = 0; c < COLS.length - 1; c++) {
    for (const a of byCol[c]) {
      const sorted = [...byCol[c + 1]].sort((p, q) => Math.abs(p.n.fy - a.n.fy) - Math.abs(q.n.fy - a.n.fy));
      edges.push([a.idx, sorted[0].idx, false]);
      if (r() > 0.55) edges.push([a.idx, sorted[1].idx, false]);
    }
  }
  const path = [byCol[0][9], byCol[1][7], byCol[2][5], byCol[3][4]];
  path.forEach((p) => {
    p.n.accent = true;
    p.n.signal = true;
  });
  for (let k = 0; k < path.length - 1; k++) edges.push([path[k].idx, path[k + 1].idx, true]);
  return { nodes, edges };
}

function phaseAt(c: number) {
  if (c < T.toStream[0] || c >= T.dissolve[0] + 1.2) return 0;
  if (c < T.toSystem[0]) return 1;
  return 2;
}

export default function HeroSystem() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const model = useRef(buildNodes());
  const elapsed = useRef(0);
  const visible = useRef(true);
  const phaseRef = useRef(2);
  const [mode, setMode] = useState<"idle" | "playing" | "paused" | "static">("idle");
  const [phase, setPhase] = useState(2);

  // `time` is total elapsed seconds; the cycle repeats every CYCLE seconds.
  const draw = useCallback((time: number, still = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const { nodes, edges } = model.current;
    const c = still ? 13 : time % CYCLE;
    const appear = still ? 1 : clamp01(time / 1.2);
    const dissolve = seg(c, T.dissolve);
    // Streams are switched off once the system has fully formed, so the
    // dissolve runs straight from system back to scatter.
    const toStream = c < T.dissolve[0] ? seg(c, T.toStream) : 0;
    const toSystem = seg(c, T.toSystem) * (1 - dissolve);
    const edgeIn = seg(c, T.edges) * Math.pow(1 - dissolve, 2);
    const accentIn = seg(c, T.accent) * Math.pow(1 - dissolve, 2);
    const chaos = 1 - Math.max(toStream, toSystem); // 1 = full disorder
    const signalIn = still ? 0 : clamp01((c - 1.2) / 1.2) * (1 - toSystem) * (c < T.toSystem[1] ? 1 : 0);
    const laneAlpha = toStream * (1 - toSystem);
    const radius = Math.max(3, Math.min(w, h) / 105);
    const jt = still ? 0 : time; // jitter uses absolute time so the loop is seamless

    // Stream guides.
    if (laneAlpha > 0.01) {
      ctx.lineWidth = 1.25;
      for (let l = 0; l < LANES; l++) {
        ctx.strokeStyle = `rgba(${IVORY},${0.14 * laneAlpha})`;
        ctx.beginPath();
        for (let s = 0; s <= 1.001; s += 0.02) {
          const x = (0.04 + 0.92 * s) * w;
          const y = laneY(l, s) * h;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    const flow = jt * 0.06;
    const pos = nodes.map((n) => {
      const amp = 0.035 * chaos;
      const jx = Math.cos(n.drift + jt * 0.55 * n.speed) * amp;
      const jy = Math.sin(n.drift * 1.7 + jt * 0.45 * n.speed) * amp;
      const s = (n.s0 + flow) % 1;
      const streamX = 0.04 + 0.92 * s;
      const streamY = laneY(n.lane, s);
      const ax = n.sx + jx + (streamX - n.sx) * toStream;
      const ay = n.sy + jy + (streamY - n.sy) * toStream;
      return [(ax + (n.fx - ax) * toSystem) * w, (ay + (n.fy - ay) * toSystem) * h] as const;
    });

    // Disorder: faint tangled links between nearby scattered points.
    if (chaos > 0.05) {
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 2) {
        const j = (i * 7 + 5) % nodes.length;
        ctx.strokeStyle = `rgba(${IVORY},${0.07 * chaos * appear})`;
        ctx.beginPath();
        ctx.moveTo(pos[i][0], pos[i][1]);
        ctx.lineTo(pos[j][0], pos[j][1]);
        ctx.stroke();
      }
    }

    // Column frames and system edges.
    if (edgeIn > 0.01) {
      ctx.strokeStyle = `rgba(${IVORY},${0.12 * edgeIn})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 5]);
      COLS.forEach((cx) => {
        ctx.beginPath();
        ctx.moveTo(cx * w, h * 0.02);
        ctx.lineTo(cx * w, h * 0.98);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      for (const [a, b, accent] of edges) {
        const [x1, y1] = pos[a];
        const [x2, y2] = pos[b];
        const mx = (x1 + x2) / 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(mx, y1, mx, y2, x2, y2);
        if (accent) {
          ctx.strokeStyle = GREEN;
          ctx.globalAlpha = accentIn;
          ctx.lineWidth = 3;
        } else {
          ctx.strokeStyle = `rgba(${IVORY},0.26)`;
          ctx.globalAlpha = edgeIn;
          ctx.lineWidth = 1.25;
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    // Nodes.
    nodes.forEach((n, i) => {
      const [x, y] = pos[i];
      const accent = n.accent ? accentIn : 0;
      const signal = n.signal ? signalIn : 0;
      const sizeMix = n.size * chaos + 1 * (1 - chaos); // varied sizes in disorder, uniform in order
      const r = radius * sizeMix * (1 + 0.6 * accent + 0.4 * signal);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      if (accent > 0.01 || signal > 0.01) {
        ctx.fillStyle = GREEN;
        ctx.globalAlpha = appear * Math.max(accent, signal);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (signal > 0.01) {
          ctx.strokeStyle = GREEN;
          ctx.globalAlpha = 0.5 * signal;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (accent > 0.01) {
          ctx.strokeStyle = INK;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      if (accent < 0.99 && signal < 0.99) {
        const base = 0.45 + 0.5 * (1 - chaos);
        const flicker = chaos * 0.25 * Math.sin(jt * 1.3 * n.speed + n.drift);
        ctx.globalAlpha = appear * clamp01(base + flicker) * (1 - Math.max(accent, signal));
        ctx.fillStyle = `rgb(${IVORY})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
  }, []);

  // Size the canvas to its box; redraw on resize.
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      draw(elapsed.current, mode === "static");
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => ro.disconnect();
  }, [draw, mode]);

  // Start the loop, or draw the organized end state for reduced motion.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) draw(0, true);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- choose animated or static once, after hydration
    setMode(reduce ? "static" : "playing");
  }, [draw]);

  // Pause when offscreen.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const io = new IntersectionObserver(([entry]) => (visible.current = entry.isIntersecting), { threshold: 0.05 });
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // Animation loop.
  useEffect(() => {
    if (mode !== "playing") return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible.current && document.visibilityState === "visible") {
        elapsed.current += dt;
        draw(elapsed.current);
        const p = phaseAt(elapsed.current % CYCLE);
        if (p !== phaseRef.current) {
          phaseRef.current = p;
          setPhase(p);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, draw]);

  const toggle = () => setMode((m) => (m === "playing" ? "paused" : m === "paused" ? "playing" : m));
  const allOn = mode === "static" || mode === "idle";

  return (
    <figure className="relative m-0">
      <div
        ref={wrapRef}
        className="relative aspect-square sm:aspect-[6/5] w-full"
        role="img"
        aria-label="Animated diagram in three phases. Strategy: scattered data with a few signals picked out. Engineering: the data is routed into orderly streams. Execution: the streams form a connected system with one clear path."
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      </div>
      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <ol className="flex items-center gap-1.5 sm:gap-3 font-mono text-[0.6875rem] sm:text-[0.8125rem] uppercase tracking-[0.08em] sm:tracking-[0.12em]" aria-label="Strategy, Engineering, Execution">
          {PHASES.map((label, i) => {
            const on = allOn || i === phase;
            return (
              <li key={label} className="flex items-center gap-1.5 sm:gap-3">
                <span
                  className={`border-b-2 pb-1 transition-[opacity,border-color] duration-500 ${
                    on ? "opacity-100 border-brand" : "opacity-50 border-transparent"
                  }`}
                >
                  {label}
                </span>
                {i < PHASES.length - 1 && (
                  <span aria-hidden="true" className="opacity-50">
                    &rarr;
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        {mode !== "static" && (
          <button
            type="button"
            onClick={toggle}
            disabled={mode === "idle"}
            className="link shrink-0 opacity-80 hover:opacity-100 font-mono text-[0.75rem] uppercase tracking-[0.12em] min-h-[44px] px-1"
          >
            {mode === "paused" ? "Play" : "Pause"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
