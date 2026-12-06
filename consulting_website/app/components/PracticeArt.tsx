// Original line illustrations, one per practice. Drawn in currentColor with
// one Signature Green accent so they work on Ink and Ivory surfaces.

const G = "#43876F";

export default function PracticeArt({ id, className = "" }: { id: string; className?: string }) {
  const common = {
    viewBox: "0 0 360 280",
    className: `w-full h-auto ${className}`,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    "aria-hidden": true,
  } as const;

  if (id === "strategy") {
    // Prioritization: opportunities plotted by value and effort; one chosen.
    const dots: [number, number, number][] = [
      [70, 210, 6], [110, 170, 8], [150, 220, 5], [200, 130, 7], [240, 190, 6], [95, 120, 5], [280, 230, 5], [170, 90, 6],
    ];
    return (
      <svg {...common}>
        <path d="M40 30V250H330" strokeOpacity="0.6" />
        <path d="M185 30V250M40 140H330" strokeOpacity="0.18" strokeDasharray="3 5" />
        {dots.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" fillOpacity="0.35" stroke="none" />
        ))}
        <circle cx="262" cy="70" r="11" fill={G} stroke="none" />
        <circle cx="262" cy="70" r="22" stroke={G} />
        <path d="M200 130L248 80" stroke={G} strokeDasharray="3 4" />
        <text x="40" y="270" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor" stroke="none" opacity="0.7" letterSpacing="1.2">EFFORT</text>
        <text x="14" y="34" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor" stroke="none" opacity="0.7" letterSpacing="1.2">VALUE</text>
      </svg>
    );
  }

  if (id === "engineering") {
    // Sources flowing through pipelines into a warehouse and a semantic layer.
    return (
      <svg {...common}>
        {[40, 95, 150, 205].map((y) => (
          <rect key={y} x="20" y={y} width="56" height="30" strokeOpacity="0.7" />
        ))}
        {[55, 110, 165, 220].map((y) => (
          <path key={y} d={`M76 ${y}C120 ${y} 120 140 160 140`} strokeOpacity="0.45" />
        ))}
        <g>
          <ellipse cx="200" cy="104" rx="40" ry="10" />
          <path d="M160 104v72c0 5.5 17.9 10 40 10s40-4.5 40-10v-72" />
          <path d="M160 128c0 5.5 17.9 10 40 10s40-4.5 40-10M160 152c0 5.5 17.9 10 40 10s40-4.5 40-10" strokeOpacity="0.4" />
        </g>
        <path d="M240 140H270" stroke={G} strokeWidth="2" />
        <rect x="270" y="80" width="70" height="120" stroke={G} strokeWidth="2" />
        {[100, 124, 148, 172].map((y) => (
          <path key={y} d={`M284 ${y}H326`} stroke={G} strokeOpacity="0.8" />
        ))}
        <text x="270" y="222" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor" stroke="none" opacity="0.7" letterSpacing="1.2">SEMANTIC</text>
      </svg>
    );
  }

  if (id === "intelligence") {
    // Observations, a fitted signal and an automated decision branch.
    const pts: [number, number][] = [
      [40, 210], [62, 190], [80, 200], [100, 170], [122, 176], [140, 150], [160, 158], [178, 128], [198, 134], [214, 110],
    ];
    return (
      <svg {...common}>
        <path d="M30 30V240H330" strokeOpacity="0.6" />
        {pts.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="currentColor" fillOpacity="0.45" stroke="none" />
        ))}
        <path d="M34 214C100 182 160 150 230 104" stroke={G} strokeWidth="2.5" />
        <path d="M230 104L268 70M230 104L268 138" strokeOpacity="0.7" />
        <rect x="268" y="54" width="54" height="30" stroke={G} strokeWidth="2" />
        <rect x="268" y="124" width="54" height="30" strokeOpacity="0.6" />
        <circle cx="230" cy="104" r="6" fill={G} stroke="none" />
        <text x="268" y="176" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor" stroke="none" opacity="0.7" letterSpacing="1.2">DECIDE</text>
      </svg>
    );
  }

  // solutions: an application shell with modules and an API edge.
  return (
    <svg {...common}>
      <rect x="20" y="30" width="250" height="200" />
      <path d="M20 54H270" strokeOpacity="0.6" />
      {[30, 42, 54].map((x) => (
        <circle key={x} cx={x} cy="42" r="3" fill="currentColor" fillOpacity="0.5" stroke="none" />
      ))}
      <rect x="34" y="68" width="60" height="148" strokeOpacity="0.4" />
      <rect x="106" y="68" width="150" height="70" stroke={G} strokeWidth="2" />
      <path d="M118 124l26-18 22 10 26-26 26 8 26-14" stroke={G} strokeWidth="2" />
      <rect x="106" y="150" width="70" height="66" strokeOpacity="0.4" />
      <rect x="186" y="150" width="70" height="66" strokeOpacity="0.4" />
      <path d="M270 130H306" strokeDasharray="3 4" />
      <rect x="306" y="110" width="40" height="40" strokeOpacity="0.7" />
      <text x="304" y="170" fontSize="10" fontFamily="var(--font-mono)" fill="currentColor" stroke="none" opacity="0.7" letterSpacing="1.2">API</text>
    </svg>
  );
}
