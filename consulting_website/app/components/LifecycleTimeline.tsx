"use client";

import { useEffect, useRef, useState } from "react";
import { lifecycle, pillarOf, pillars } from "../content/lifecycle";

/*
  Scroll-driven lifecycle. As the visitor scrolls, the connecting line fills,
  the active stage lights up and the architecture illustration gains a layer.
  No scroll hijacking: the page scrolls normally. Every stage is readable
  without JavaScript; reduced motion shows the completed state.
*/

export default function LifecycleTimeline() {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [progress, setProgress] = useState(1);
  const [active, setActive] = useState(lifecycle.length - 1);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    let raf = 0;
    let inView = false;
    const update = () => {
      raf = 0;
      const list = listRef.current;
      if (!list) return;
      const line = window.innerHeight * 0.55;
      const rect = list.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, (line - rect.top) / rect.height)));
      let idx = -1;
      itemRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) idx = i;
      });
      setActive(idx);
    };
    const onScroll = () => {
      if (inView && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView) onScroll();
    });
    if (listRef.current) io.observe(listRef.current);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- switch from the static (no-JS) state to the scroll-linked one
    setEnhanced(true);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="hidden lg:block lg:col-span-5">
        <div className="sticky top-28">
          <Architecture active={active} />
          <p className="mt-4 font-mono text-[0.75rem] uppercase tracking-[0.12em] opacity-70" aria-live="polite">
            {active >= 0
              ? `${pillars[pillarOf(lifecycle[active].n)].name} / ${lifecycle[active].n} ${lifecycle[active].title}`
              : "Scroll to build the system"}
          </p>
        </div>
      </div>

      <div className="lg:col-span-6 lg:col-start-7 lg:pb-[22vh]">
      <div ref={listRef} className="relative">
        {/* One continuous track and progressive line across all three pillars */}
        <span aria-hidden="true" className="absolute left-[11px] top-2 bottom-2 w-px bg-ink/15" />
        <span
          aria-hidden="true"
          className="absolute left-[11px] top-2 w-px bg-brand origin-top"
          style={{ height: "calc(100% - 1rem)", transform: `scaleY(${progress})` }}
        />
        <ol>
          {pillars.map((pillar, p) => {
            const activePillar = enhanced && active >= 0 && pillarOf(lifecycle[active].n) === p;
            const reached = !enhanced || (active >= 0 && pillarOf(lifecycle[active].n) >= p);
            return (
              <li key={pillar.name} className={p > 0 ? "pt-6 lg:pt-10" : ""}>
                <div className="relative pl-12 pb-10 lg:pb-14">
                  <span
                    aria-hidden="true"
                    className={`absolute left-[7px] top-[9px] h-[9px] w-[9px] transition-colors duration-300 ${
                      reached ? "bg-brand" : "bg-ivory border border-ink/30"
                    }`}
                  />
                  <h3 className="text-xl md:text-[1.375rem] font-bold tracking-[-0.02em] text-brand">{pillar.name}</h3>
                  <p
                    className={`mt-1 transition-opacity duration-300 ${
                      activePillar || !enhanced ? "opacity-100 font-medium" : "opacity-[0.74]"
                    }`}
                  >
                    {pillar.line}
                  </p>
                </div>
                <ol>
                  {lifecycle
                    .map((stage, i) => ({ stage, i }))
                    .filter(({ stage }) => pillar.stages.includes(stage.n))
                    .map(({ stage, i }) => {
                      const on = !enhanced || i <= active;
                      const current = enhanced && i === active;
                      const lastInGroup = stage.n === pillar.stages[pillar.stages.length - 1];
                      return (
                        <li
                          key={stage.n}
                          ref={(el) => {
                            itemRefs.current[i] = el;
                          }}
                          className={`relative pl-12 ${lastInGroup ? "pb-4" : "pb-12 lg:pb-20"}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 top-1 flex h-[23px] w-[23px] items-center justify-center rounded-full border transition-colors duration-300 ${
                              on ? "border-brand bg-ivory" : "border-ink/25 bg-ivory"
                            }`}
                          >
                            <span
                              className={`h-[9px] w-[9px] rounded-full transition-[background-color,transform] duration-300 ${
                                current ? "bg-brand scale-125" : on ? "bg-brand" : "bg-ink/20"
                              }`}
                            />
                          </span>
                          <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] opacity-70">Stage {stage.n}</p>
                          <h4 className="h3 mt-2">{stage.title}</h4>
                          <p className={`mt-3 max-w-md transition-opacity duration-300 ${current || !enhanced ? "opacity-100" : "opacity-[0.78]"}`}>
                            {stage.body}
                          </p>
                        </li>
                      );
                    })}
                </ol>
              </li>
            );
          })}
        </ol>
      </div>
      </div>
    </div>
  );
}

/* Evolving technical illustration: each stage adds one layer. */
function Architecture({ active }: { active: number }) {
  const layer = (i: number) => ({
    opacity: i <= active ? 1 : 0.12,
    transition: "opacity 400ms ease",
  });
  const tone = (i: number) => (i === active ? "#43876F" : "#101820");

  return (
    <svg viewBox="0 0 420 500" className="w-full h-auto" role="img" aria-label="Architecture illustration that gains a layer for each lifecycle stage.">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#101820" strokeOpacity="0.08" />
        </pattern>
      </defs>

      {/* 02 Blueprint: drafting grid */}
      <g style={layer(1)}>
        <rect x="30" y="80" width="360" height="330" fill="url(#grid)" />
        <rect x="30" y="80" width="360" height="330" fill="none" stroke={tone(1)} strokeDasharray="4 5" />
      </g>

      {/* 06 Environment: enterprise boundary. The label sits in a gap in the
          top edge, like a legend, so no line ever runs through it. */}
      <g style={layer(5)}>
        <path d="M24 62H14V426H406V62H200" fill="none" stroke={tone(5)} strokeWidth="2" />
        <text x="32" y="62" dominantBaseline="central" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill={tone(5)}>
          ENTERPRISE ENVIRONMENT
        </text>
      </g>

      {/* 01 Operations: business processes */}
      <g style={layer(0)}>
        {[0, 1, 2, 3, 4].map((k) => (
          <rect key={k} x={44 + k * 70} y="446" width="52" height="26" fill="none" stroke={tone(0)} strokeWidth="1.5" />
        ))}
        <text x="44" y="490" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill={tone(0)}>
          OPERATIONS
        </text>
      </g>

      {/* 03 Data: governed stores fed by operations */}
      <g style={layer(2)}>
        {[0, 1, 2].map((k) => {
          const cx = 105 + k * 105;
          return (
            <g key={k} stroke={tone(2)} strokeWidth="1.5" fill="none">
              <ellipse cx={cx} cy="338" rx="30" ry="8" />
              <path d={`M${cx - 30} 338v34c0 4.4 13.4 8 30 8s30-3.6 30-8v-34`} />
            </g>
          );
        })}
        <path d="M70 446V400M140 446V385M210 446V400M280 446V385M350 446V400" stroke={tone(2)} strokeOpacity="0.5" />
        <text x="44" y="310" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill={tone(2)}>
          DATA
        </text>
      </g>

      {/* 04 Models: analytics and AI */}
      <g style={layer(3)}>
        <path d="M105 328L160 262M210 328L160 262M210 328L260 262M315 328L260 262M160 262L210 236M260 262L210 236" stroke={tone(3)} strokeOpacity="0.6" />
        {[
          [160, 262],
          [260, 262],
          [210, 236],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={tone(3)} />
        ))}
        <text x="44" y="240" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill={tone(3)}>
          MODELS
        </text>
      </g>

      {/* 05 Application */}
      <g style={layer(4)}>
        <rect x="110" y="130" width="200" height="84" fill="#F5F3ED" stroke={tone(4)} strokeWidth="1.5" />
        <path d="M110 146H310" stroke={tone(4)} />
        <rect x="124" y="160" width="60" height="40" fill={tone(4)} fillOpacity="0.14" />
        <path d="M196 196l22-14 18 8 22-20 22 6" fill="none" stroke={tone(4)} strokeWidth="1.5" />
        <path d="M210 214V236" stroke={tone(4)} />
        <text x="44" y="118" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill={tone(4)}>
          APPLICATION
        </text>
      </g>

      {/* 07 People: adoption loop */}
      <g style={layer(6)}>
        {[150, 210, 270].map((x) => (
          <g key={x} fill="none" stroke={tone(6)} strokeWidth="1.5">
            <circle cx={x} cy="22" r="7" />
            <path d={`M${x - 11} 46c0-7 5-12 11-12s11 5 11 12`} />
          </g>
        ))}
        <path d="M210 52V128" stroke={tone(6)} strokeDasharray="3 4" />
        <path d="M300 34c40 10 60 50 40 96" fill="none" stroke={tone(6)} strokeDasharray="3 4" />
      </g>
    </svg>
  );
}
