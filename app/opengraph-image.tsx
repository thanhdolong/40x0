import { ImageResponse } from "next/og";

export const alt = "40X0 Training — Move Better. Lift Heavier. Last Longer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          padding: "72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: "0.3em",
            color: "#A8A39B",
            textTransform: "uppercase",
          }}
        >
          <span>40</span>
          <span style={{ color: "#C8FF00" }}>X</span>
          <span>0&nbsp;·&nbsp;San Francisco</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.02 }}>
          <span style={{ fontSize: 104, fontWeight: 800, color: "#F0EDE8" }}>
            Move Better.
          </span>
          <span style={{ fontSize: 104, fontWeight: 800, color: "#F0EDE8" }}>
            Lift Heavier.
          </span>
          <span style={{ fontSize: 104, fontWeight: 800, color: "#C8FF00" }}>
            Last Longer.
          </span>
        </div>
        <div style={{ fontSize: 30, color: "#A8A39B" }}>
          Strength &amp; mobility coaching with A.J. Harper · DIAKADI
        </div>
      </div>
    ),
    size
  );
}
