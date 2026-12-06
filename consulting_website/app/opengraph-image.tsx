import { ImageResponse } from "next/og";

export const alt = "Drezdan Analytics. Strategy. Engineering. Execution.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview: Ink canvas, Ivory type, one Green rule.
export default function OpenGraphImage() {
  const dots = [
    [120, 140], [210, 95], [300, 170], [390, 110], [470, 160],
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101820",
          color: "#F5F3ED",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        {dots.map(([x, y], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 1200 - 600 + x,
              top: y,
              width: 14,
              height: 14,
              borderRadius: 7,
              background: i === 2 ? "#43876F" : "rgba(245,243,237,0.35)",
            }}
          />
        ))}
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>Drezdan Analytics</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.04, maxWidth: 980 }}>
            From complex business problems to enterprise-ready solutions.
          </div>
          <div style={{ display: "flex", marginTop: 36, height: 6, width: 220, background: "#43876F" }} />
          <div style={{ display: "flex", marginTop: 28, fontSize: 28, opacity: 0.75 }}>Strategy. Engineering. Execution.</div>
        </div>
      </div>
    ),
    size,
  );
}
