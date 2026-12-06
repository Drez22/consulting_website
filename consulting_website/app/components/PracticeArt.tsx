"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/*
  Four blueprint-style illustrations, one per practice, drawn as chapters of
  the same story: decide what matters, build the foundation, turn it into
  decisions, ship the application. Linework is currentColor so they work on
  Ink and Ivory; Signature Green marks what is active or what matters.

  Each one is fully readable as a still image. With motion allowed, it builds
  itself once when scrolled into view; the data pipeline also keeps a few
  quiet dots moving through its connections. All figures are illustrative.
*/

const G = "#43876F";
const LABEL = {
  fontFamily: "var(--font-mono)",
  fontSize: 10,
  letterSpacing: 1.2,
  fill: "currentColor",
  stroke: "none",
} as const;

/*
  Lifecycle while in view: play the build, hold the finished picture, fade
  out, reset to the first frame while invisible, fade back in and play again.
  Off screen nothing runs; coming back starts from the beginning. Pausing
  shows the finished state. Reduced motion never animates.
*/
type Anim = "static" | "ready" | "reset" | "play" | "hold" | "out";

const BUILD_MS = 3700; // longest delay + duration across the four builds
const HOLD_MS = 4000;
const OUT_MS = 900; // matches the .pa svg opacity transition
const RESET_MS = 80;

// Per-element delay, plus optional start offset for .a-move.
const d = (ms: number, extra: Record<string, string | number> = {}) => ({ "--d": `${ms}ms`, ...extra }) as CSSProperties;

function useLifecycle() {
  const ref = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState<Anim>("static");
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const inView = useRef(false);
  const pausedRef = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const clear = () => window.clearTimeout(timer.current);
  const after = (ms: number, fn: () => void) => {
    clear();
    timer.current = window.setTimeout(fn, ms);
  };

  // One full cycle; each step schedules the next.
  const play = () => {
    setAnim("play");
    after(BUILD_MS, () => {
      setAnim("hold");
      after(HOLD_MS, () => {
        setAnim("out");
        after(OUT_MS, () => {
          setCycle((c) => c + 1); // remount the drawing so CSS and SMIL restart
          setAnim("reset");
          after(RESET_MS, play);
        });
      });
    });
  };
  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hold at the first frame until in view
    setAnim("ready");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.35 && !inView.current) {
          inView.current = true;
          if (!pausedRef.current) playRef.current();
        } else if (!e.isIntersecting && inView.current) {
          inView.current = false;
          clear();
          if (!pausedRef.current) {
            setCycle((c) => c + 1);
            setAnim("ready");
          }
        }
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  const toggle = () => {
    if (paused) {
      setPaused(false);
      pausedRef.current = false;
      if (inView.current) {
        setAnim("out");
        after(OUT_MS, () => {
          setCycle((c) => c + 1);
          setAnim("reset");
          after(RESET_MS, () => playRef.current());
        });
      } else {
        setCycle((c) => c + 1);
        setAnim("ready");
      }
    } else {
      clear();
      setPaused(true);
      pausedRef.current = true;
      setAnim("static");
    }
  };

  // Motion is on once the client has set a first frame; pausing keeps the control.
  const motion = anim !== "static" || paused;
  return { ref, anim, cycle, paused, motion, toggle };
}

type FrameProps = { children: ReactNode; label: string; anim: Anim; cycle: number; paused: boolean; motion: boolean; toggle: () => void; innerRef: React.RefObject<HTMLDivElement | null>; className: string };

function Frame({ children, anim, cycle, paused, motion, toggle, innerRef, className, label }: FrameProps) {
  return (
    <div ref={innerRef} className={`pa relative ${className}`} data-anim={anim === "static" ? undefined : anim}>
      <div role="img" aria-label={label}>
        <svg key={cycle} viewBox="0 0 360 280" className="w-full h-auto" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          {children}
        </svg>
      </div>
      {motion && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          className="link absolute right-0 top-full font-mono text-[0.6875rem] uppercase tracking-[0.12em] min-h-[44px] px-1 opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150"
        >
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> illustration animation</span>
        </button>
      )}
    </div>
  );
}

export default function PracticeArt({ id, className = "" }: { id: string; className?: string }) {
  const { ref, ...state } = useLifecycle();
  const common = { ...state, innerRef: ref, className };
  const flowing = state.anim === "play" || state.anim === "hold" || state.anim === "out";

  if (id === "strategy") return <Strategy {...common} />;
  if (id === "engineering") return <Engineering {...common} flowing={flowing} />;
  if (id === "intelligence") return <Intelligence {...common} />;
  return <Solutions {...common} />;
}

type ArtProps = Omit<FrameProps, "children" | "label">;

/* 01 Strategy: initiatives start unranked on one line, are evaluated, then
   sorted by value and effort. Quick wins and one strategic bet stand out;
   low-value, high-effort work recedes. */
function Strategy(p: ArtProps) {
  const MID = 150;
  type Dot = { x: number; y: number; r: number; kind: "win" | "bet" | "fill" | "avoid" | "neutral" };
  const dots: Dot[] = [
    { x: 84, y: 82, r: 7, kind: "win" },
    { x: 128, y: 104, r: 6, kind: "win" },
    { x: 152, y: 64, r: 6, kind: "win" },
    { x: 272, y: 74, r: 7, kind: "bet" },
    { x: 226, y: 118, r: 5, kind: "neutral" },
    { x: 82, y: 206, r: 5, kind: "fill" },
    { x: 140, y: 182, r: 5, kind: "fill" },
    { x: 244, y: 214, r: 5, kind: "avoid" },
    { x: 298, y: 190, r: 6, kind: "avoid" },
  ];
  return (
    <Frame {...p} label="Value versus effort matrix. Unranked initiatives are evaluated and sorted; high-value, low-effort quick wins and one high-value strategic bet are highlighted.">
      {/* axes */}
      <g className="a-fade" style={d(0)}>
        <path d="M44 32V250H332" strokeOpacity="0.6" />
        <path d="M40 38l4-8 4 8M326 246l8 4-8 4" strokeOpacity="0.6" />
        <text {...LABEL} x="-150" y="30" transform="rotate(-90)" textAnchor="middle" opacity="0.7">
          VALUE
        </text>
        <text {...LABEL} x="332" y="268" textAnchor="end" opacity="0.7">
          EFFORT
        </text>
      </g>
      {/* quadrant dividers appear once the initiatives are evaluated */}
      <path className="a-fade" style={d(1500)} d="M188 36V250M44 143H330" strokeOpacity="0.22" strokeDasharray="3 5" />

      {dots.map((dot, i) => {
        const delay = 500 + i * 70;
        const dy = `${MID - dot.y}px`;
        const base = dot.kind === "avoid" ? 0.22 : dot.kind === "fill" ? 0.4 : 0.55;
        return (
          <g key={i} className="a-move" style={d(delay, { "--dy": dy })}>
            <circle cx={dot.x} cy={dot.y} r={dot.r} fill="currentColor" fillOpacity={base} stroke="none" />
            {dot.kind === "win" && <circle className="a-fade" style={d(2000 + i * 120)} cx={dot.x} cy={dot.y} r={dot.r} fill={G} stroke="none" />}
            {dot.kind === "bet" && <circle className="a-fade" style={d(2500)} cx={dot.x} cy={dot.y} r={dot.r + 7} stroke={G} />}
          </g>
        );
      })}

      <g className="a-fade" style={d(2200)}>
        <text {...LABEL} x="56" y="48" fill={G}>
          QUICK WINS
        </text>
      </g>
      <g className="a-fade" style={d(2600)}>
        <text {...LABEL} x="320" y="48" textAnchor="end" fill={G}>
          STRATEGIC BETS
        </text>
      </g>
    </Frame>
  );
}

/* 02 Engineering: disconnected sources are ingested and transformed into a
   central warehouse, governed in a semantic layer, then reused by reporting
   and applications downstream. Dots keep flowing once it is built. */
function Engineering(p: ArtProps & { flowing: boolean }) {
  const sources = [44, 92, 140, 188];
  const ingest = sources.map((y) => `M58 ${y + 12}C78 ${y + 12} 78 128 98 128`);
  const toWh = "M118 128H142";
  const toSem = "M206 128H226";
  const outs = [72, 128, 184].map((y) => `M262 128C278 128 278 ${y} 294 ${y}`);
  const flowPaths = ingest.map((s, i) => `${s}H${i % 2 ? 142 : 118}`);
  const longFlow = ["M118 128H262C278 128 278 72 294 72", "M118 128H262H294", "M118 128H262C278 128 278 184 294 184"];

  return (
    <Frame {...p} label="Data pipeline. Separate source systems are ingested and transformed into a central warehouse, governed in a semantic layer, and reused by reporting and applications.">
      {/* sources */}
      <g className="a-fade" style={d(0)}>
        {sources.map((y, i) => (
          <rect key={y} x={18} y={y} width={40} height={24} strokeOpacity="0.7" strokeDasharray={i === 2 ? "3 3" : undefined} />
        ))}
        <text {...LABEL} x="18" y="30" opacity="0.7">
          SOURCES
        </text>
      </g>
      {/* ingest + transform */}
      {ingest.map((path, i) => (
        <path key={i} className="a-draw" style={d(400 + i * 80)} pathLength={1} d={path} strokeOpacity="0.5" />
      ))}
      <g className="a-rise" style={d(900)}>
        <rect x="98" y="116" width="20" height="24" />
        <path d="M104 124l4 4-4 4M110 124l4 4-4 4" strokeOpacity="0.8" />
        <text {...LABEL} x="97" y="188" opacity="0.7">
          TRANSFORM
        </text>
      </g>
      <path className="a-draw" style={d(1150)} pathLength={1} d={toWh} />
      {/* warehouse */}
      <g className="a-rise" style={d(1350)}>
        <ellipse cx="174" cy="98" rx="32" ry="8" />
        <path d="M142 98v60c0 4.4 14.3 8 32 8s32-3.6 32-8V98" />
        <path d="M142 118c0 4.4 14.3 8 32 8s32-3.6 32-8M142 138c0 4.4 14.3 8 32 8s32-3.6 32-8" strokeOpacity="0.4" />
        <text {...LABEL} x="174" y="80" textAnchor="middle" opacity="0.7">
          WAREHOUSE
        </text>
      </g>
      <path className="a-draw" style={d(1650)} pathLength={1} d={toSem} stroke={G} strokeWidth="2" />
      {/* governed semantic layer */}
      <g className="a-rise" style={d(1850)}>
        <rect x="226" y="88" width="36" height="80" stroke={G} strokeWidth="2" />
        {[104, 120, 136, 152].map((y) => (
          <path key={y} d={`M234 ${y}H254`} stroke={G} />
        ))}
        <text {...LABEL} x="244" y="188" textAnchor="middle" fill={G}>
          SEMANTIC
        </text>
      </g>
      {/* downstream reuse */}
      {outs.map((path, i) => (
        <path key={i} className="a-draw" style={d(2150 + i * 100)} pathLength={1} d={path} strokeOpacity="0.6" />
      ))}
      <g className="a-rise" style={d(2450)}>
        {/* report */}
        <rect x="294" y="58" width="48" height="28" strokeOpacity="0.8" />
        <path d="M302 80v-6M310 80v-12M318 80v-8M326 80v-16M334 80v-10" strokeOpacity="0.8" />
        {/* app */}
        <rect x="294" y="114" width="48" height="28" strokeOpacity="0.8" />
        <path d="M294 121H342" strokeOpacity="0.5" />
        <rect x="300" y="126" width="12" height="10" fill="currentColor" fillOpacity="0.25" stroke="none" />
        {/* model / automation */}
        <rect x="294" y="170" width="48" height="28" strokeOpacity="0.8" />
        <circle cx="308" cy="184" r="3" fill="currentColor" fillOpacity="0.6" stroke="none" />
        <circle cx="328" cy="184" r="3" fill="currentColor" fillOpacity="0.6" stroke="none" />
        <path d="M311 184h14" strokeOpacity="0.6" />
        <text {...LABEL} x="342" y="222" textAnchor="end" opacity="0.7">
          REUSED
        </text>
      </g>

      {p.flowing &&
        [...flowPaths, ...longFlow].map((path, i) => (
          <circle key={i} r="2.4" fill={G} stroke="none" opacity="0">
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="3.2s" begin={`${2.8 + i * 0.55}s`} repeatCount="indefinite" />
            <animateMotion dur="3.2s" begin={`${2.8 + i * 0.55}s`} repeatCount="indefinite" path={path} />
          </circle>
        ))}
    </Frame>
  );
}

/* 03 Intelligence: historical observations appear, a model is fitted, it
   projects forward with an uncertainty band, and the forecast branches into
   decisions. The insight and the chosen action are green. */
function Intelligence(p: ArtProps) {
  const pts: [number, number][] = [
    [44, 214], [58, 200], [72, 206], [86, 186], [100, 192], [114, 172], [128, 178], [142, 158], [156, 162], [170, 142],
  ];
  return (
    <Frame {...p} label="Predictive model. Historical observations are fitted with a model that forecasts forward and branches into two possible decisions; the selected action is highlighted.">
      <g className="a-fade" style={d(0)}>
        <path d="M34 36V236H230" strokeOpacity="0.6" />
        <text {...LABEL} x="44" y="256" opacity="0.7">
          HISTORY
        </text>
        <text {...LABEL} x="230" y="256" textAnchor="end" opacity="0.7">
          FORECAST
        </text>
        <path d="M184 236v-6" strokeOpacity="0.5" />
      </g>
      {pts.map(([x, y], i) => (
        <circle key={x} className="a-fade" style={d(200 + i * 90)} cx={x} cy={y} r="4" fill="currentColor" fillOpacity="0.5" stroke="none" />
      ))}
      {/* fitted model */}
      <path className="a-draw" style={d(1250)} pathLength={1} d="M40 216C90 192 130 170 184 140" stroke={G} strokeWidth="2.5" />
      {/* forecast with uncertainty band */}
      <g className="a-fade" style={d(1900)}>
        <path d="M184 140L222 104L222 132Z" fill={G} fillOpacity="0.12" stroke="none" />
        <path d="M184 140L222 118" stroke={G} strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="222" cy="118" r="5" fill={G} stroke="none" />
      </g>
      {/* decisions */}
      <path className="a-draw" style={d(2350)} pathLength={1} d="M227 118C246 118 246 74 266 74" stroke={G} strokeWidth="2" />
      <path className="a-draw" style={d(2350)} pathLength={1} d="M227 118C246 118 246 162 266 162" strokeOpacity="0.5" />
      <g className="a-rise" style={d(2650)}>
        <text {...LABEL} x="266" y="44" opacity="0.7">
          DECISIONS
        </text>
        <rect x="266" y="58" width="72" height="32" stroke={G} strokeWidth="2" />
        <text {...LABEL} x="302" y="78" textAnchor="middle" fill={G}>
          ACT
        </text>
        <rect x="266" y="146" width="72" height="32" strokeOpacity="0.5" />
        <text {...LABEL} x="302" y="166" textAnchor="middle" opacity="0.6">
          HOLD
        </text>
      </g>
    </Frame>
  );
}

/* 04 Solutions: data, then services and APIs, then the interface, its
   components and finally the connected enterprise systems come together as
   one working application. */
function Solutions(p: ArtProps) {
  return (
    <Frame {...p} label="Application assembly. A database, backend services and APIs, an application interface with charts and components, and connected enterprise systems form one working application.">
      {/* 1 data infrastructure */}
      <g className="a-rise" style={d(0)}>
        <ellipse cx="135" cy="232" rx="34" ry="7" />
        <path d="M101 232v24c0 3.9 15.2 7 34 7s34-3.1 34-7v-24" />
        <text {...LABEL} x="180" y="252" opacity="0.7">
          DATA
        </text>
      </g>
      {/* 2 services and APIs */}
      <path className="a-draw" style={d(450)} pathLength={1} d="M110 212V226M160 212V226" strokeOpacity="0.6" />
      <g className="a-rise" style={d(550)}>
        <rect x="20" y="186" width="230" height="26" />
        <text {...LABEL} x="135" y="203" textAnchor="middle" opacity="0.75">
          SERVICES / API
        </text>
      </g>
      {/* 3 application interface */}
      <path className="a-draw" style={d(950)} pathLength={1} d="M80 170V186M135 170V186M190 170V186" strokeOpacity="0.6" />
      <g className="a-rise" style={d(1050)}>
        <rect x="20" y="20" width="230" height="150" />
        <path d="M20 40H250" strokeOpacity="0.6" />
        {[30, 41, 52].map((x) => (
          <circle key={x} cx={x} cy="30" r="2.6" fill="currentColor" fillOpacity="0.5" stroke="none" />
        ))}
      </g>
      {/* 4 components and visualization */}
      <g className="a-fade" style={d(1500)}>
        <rect x="32" y="52" width="48" height="106" strokeOpacity="0.4" />
        {[66, 80, 94].map((y) => (
          <path key={y} d={`M40 ${y}H72`} strokeOpacity="0.35" />
        ))}
        <rect x="92" y="122" width="66" height="36" strokeOpacity="0.4" />
        <rect x="170" y="122" width="68" height="36" strokeOpacity="0.4" />
      </g>
      <rect className="a-fade" style={d(1750)} x="92" y="52" width="146" height="58" stroke={G} strokeWidth="2" />
      <path className="a-draw" style={d(1950)} pathLength={1} d="M102 98l24-16 20 9 24-24 22 7 24-12" stroke={G} strokeWidth="2" />
      {/* 5 connected enterprise systems */}
      <g className="a-fade" style={d(2400)}>
        <text {...LABEL} x="342" y="30" textAnchor="end" opacity="0.7">
          SYSTEMS
        </text>
        <path d="M250 60H292M250 120H292M250 199H272V172H292" strokeDasharray="3 4" strokeOpacity="0.7" />
        {[46, 106, 158].map((y) => (
          <rect key={y} x="292" y={y} width="50" height="28" strokeOpacity="0.75" />
        ))}
      </g>
    </Frame>
  );
}
