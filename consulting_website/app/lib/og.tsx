import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Social preview template: Ink canvas, Ivory type, one Green rule. The root
// image uses the brand line; page images swap in the page title.
export function ogImage({ eyebrow, title, footer = "Strategy. Engineering. Execution." }: { eyebrow?: string; title: string; footer?: string }) {
  const dots = [
    [120, 140], [210, 95], [300, 170], [390, 110], [470, 160],
  ];
  const size = title.length > 48 ? 60 : 72;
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
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>Drezdan Analytics</div>
          {eyebrow && (
            <div style={{ display: "flex", marginTop: 14, fontSize: 22, letterSpacing: 2, textTransform: "uppercase", opacity: 0.7 }}>
              {eyebrow}
            </div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: size, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.04, maxWidth: 980 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 36, height: 6, width: 220, background: "#43876F" }} />
          <div style={{ display: "flex", marginTop: 28, fontSize: 28, opacity: 0.75 }}>{footer}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
