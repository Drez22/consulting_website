"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/*
  Signature hero: complexity to structure.
  Scattered data nodes converge into organized streams, then settle into a
  layered system. About 9 seconds, then it rests in a quiet final state.
  Canvas only, Ink / Ivory / Green only. Pauses offscreen. Reduced motion
  draws the final state with no animation.
*/

const INK = "#101820";
const GREEN = "#43876F";
const IVORY = "245,243,237";

const DURATION = 9.4; // seconds

const COLS = [0.1, 0.37, 0.63, 0.9];
const COL_COUNTS = [14, 12, 12, 10];
const LANES = 6;

type Node = {
  sx: number; // scattered
  sy: number;
  drift: number;
  lane: number;
  s0: number; // position along lane
  fx: number; // final system position
  fy: number;
  col: number;
  accent: boolean;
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
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

function laneY(lane: number, s: number) {
  const spread = (lane - (LANES - 1) / 2) / ((LANES - 1) / 2); // -1..1
  return 0.5 + spread * 0.36 * (1 - 0.62 * s) + 0.025 * Math.sin(s * Math.PI * 2 + lane);
}

function buildNodes(): { nodes: Node[]; edges: [number, number, boolean][] } {
  const r = rng(20270101);
  const nodes: Node[] = [];
  let i = 0;
  COL_COUNTS.forEach((count, col) => {
    for (let k = 0; k < count; k++) {
      const fy = 0.2 + (0.74 * (k + 0.5)) / count;
      nodes.push({
        sx: 0.05 + r() * 0.9,
        sy: 0.06 + r() * 0.88,
        drift: r() * Math.PI * 2,
        lane: i % LANES,
        s0: r(),
        fx: COLS[col],
        fy,
        col,
        accent: false,
      });
      i++;
    }
  });

  // Edges: each node links to the nearest one or two nodes in the next column.
  const byCol = COLS.map((_, c) => nodes.map((n, idx) => ({ n, idx })).filter((o) => o.n.col === c));
  const edges: [number, number, boolean][] = [];
  for (let c = 0; c < COLS.length - 1; c++) {
    for (const a of byCol[c]) {
      const sorted = [...byCol[c + 1]].sort((p, q) => Math.abs(p.n.fy - a.n.fy) - Math.abs(q.n.fy - a.n.fy));
      edges.push([a.idx, sorted[0].idx, false]);
      if (r() > 0.55) edges.push([a.idx, sorted[1].idx, false]);
    }
  }
  // One highlighted path through the system.
  const path = [byCol[0][9], byCol[1][7], byCol[2][5], byCol[3][4]];
  path.forEach((p) => (p.n.accent = true));
  for (let k = 0; k < path.length - 1; k++) edges.push([path[k].idx, path[k + 1].idx, true]);
  return { nodes, edges };
}

export default function HeroSystem() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const model = useRef(buildNodes());
  const elapsed = useRef(0);
  const visible = useRef(true);
  const [state, setState] = useState<"idle" | "playing" | "paused" | "done">("idle");

  const draw = useCallback((t: number) => {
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
    const appear = ease(seg(t, 0, 1.0));
    const toStream = ease(seg(t, 1.1, 3.6));
    const toSystem = ease(seg(t, 5.2, 7.6));
    const edgeIn = ease(seg(t, 6.9, 8.4));
    const accentIn = ease(seg(t, 8.0, 9.2));
    const flow = t * 0.07;
    const laneAlpha = toStream * (1 - toSystem);
    const radius = Math.max(2.4, Math.min(w, h) / 130);

    // Stream guides.
    if (laneAlpha > 0.01) {
      ctx.lineWidth = 1;
      for (let l = 0; l < LANES; l++) {
        ctx.strokeStyle = `rgba(${IVORY},${0.09 * laneAlpha})`;
        ctx.beginPath();
        for (let s = 0; s <= 1.001; s += 0.02) {
          const x = (0.05 + 0.9 * s) * w;
          const y = laneY(l, s) * h;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    const pos = nodes.map((n) => {
      const jx = Math.cos(n.drift + t * 0.7) * 0.012 * (1 - toStream);
      const jy = Math.sin(n.drift * 1.3 + t * 0.6) * 0.012 * (1 - toStream);
      const s = (n.s0 + flow) % 1;
      const streamX = 0.05 + 0.9 * s;
      const streamY = laneY(n.lane, s);
      const ax = n.sx + jx + (streamX - n.sx) * toStream;
      const ay = n.sy + jy + (streamY - n.sy) * toStream;
      return [(ax + (n.fx - ax) * toSystem) * w, (ay + (n.fy - ay) * toSystem) * h] as const;
    });

    // System edges.
    if (edgeIn > 0.01) {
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
          ctx.lineWidth = 2;
        } else {
          ctx.strokeStyle = `rgba(${IVORY},0.2)`;
          ctx.globalAlpha = edgeIn;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    // Column frames once the system has formed.
    if (edgeIn > 0.01) {
      ctx.strokeStyle = `rgba(${IVORY},${0.1 * edgeIn})`;
      ctx.lineWidth = 1;
      COLS.forEach((cx) => {
        const x = cx * w;
        ctx.beginPath();
        ctx.moveTo(x, h * 0.17);
        ctx.lineTo(x, h * 0.97);
        ctx.setLineDash([2, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      });
    }

    // Wordmark: rises into view with the green path.
    if (accentIn > 0.01) {
      const size = Math.max(18, Math.min(40, w / 14));
      const family = getComputedStyle(canvas).fontFamily || "sans-serif";
      ctx.save();
      ctx.globalAlpha = accentIn;
      ctx.fillStyle = `rgb(${IVORY})`;
      ctx.font = `700 ${size}px ${family}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-size * 0.03}px`;
      ctx.fillText("Drezdan Analytics", ((COLS[0] + COLS[3]) / 2) * w, h * 0.08 + (1 - accentIn) * 10);
      ctx.restore();
    }

    // Nodes.
    nodes.forEach((n, i) => {
      const [x, y] = pos[i];
      const accent = n.accent ? accentIn : 0;
      ctx.beginPath();
      ctx.arc(x, y, radius * (1 + 0.5 * accent), 0, Math.PI * 2);
      if (accent > 0.01) {
        ctx.fillStyle = GREEN;
        ctx.globalAlpha = appear;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        const base = n.lane % 3 === 0 ? 0.85 : 0.55;
        ctx.fillStyle = `rgba(${IVORY},${appear * (base * (1 - 0.25 * toSystem) + 0.25 * toSystem)})`;
        ctx.fill();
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
      draw(elapsed.current);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => ro.disconnect();
  }, [draw]);

  // Start, or draw the final state for reduced motion.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      elapsed.current = DURATION;
      draw(DURATION);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- choose animated or static once, after hydration
    setState(reduce ? "done" : "playing");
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
    if (state !== "playing") return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible.current && document.visibilityState === "visible") {
        elapsed.current = Math.min(DURATION, elapsed.current + dt);
        draw(elapsed.current);
      }
      if (elapsed.current >= DURATION) {
        setState("done");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state, draw]);

  const onControl = () => {
    if (state === "playing") setState("paused");
    else if (state === "paused") setState("playing");
    else {
      elapsed.current = 0;
      setState("playing");
    }
  };

  return (
    <figure className="relative m-0">
      <div
        ref={wrapRef}
        className="relative aspect-[5/4] w-full"
        role="img"
        aria-label="Animated diagram: scattered data points converge into organized streams, then form a structured, connected system labeled Drezdan Analytics."
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 font-mono text-[0.75rem] uppercase tracking-[0.12em]">
        <span className="opacity-70">Complexity to structure</span>
        <button
          type="button"
          onClick={onControl}
          disabled={state === "idle"}
          className="link opacity-80 hover:opacity-100 uppercase tracking-[0.12em] min-h-[44px] px-1"
        >
          {state === "playing" ? "Pause" : state === "paused" ? "Play" : "Replay"}
        </button>
      </figcaption>
    </figure>
  );
}
