import { ImageResponse } from "next/og";
export const alt = "Muwon Lee | just_grassy — Research & Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#0b0d10",
        color: "#f2f1ec",
        width: "100%",
        height: "100%",
        padding: "70px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
        }}
      >
        <span>Muwon Lee / just_grassy.</span>
        <span style={{ color: "#ffb6c4", fontSize: 18 }}>
          RESEARCH / ENGINEERING
        </span>
      </div>
      <div
        style={{
          fontSize: 84,
          letterSpacing: "-5px",
          lineHeight: 1.05,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span>Built to understand.</span>
        <span style={{ color: "#a0a8b3" }}>Engineered to work.</span>
      </div>
      <div
        style={{
          fontSize: 19,
          color: "#a0a8b3",
          borderTop: "1px solid #343a40",
          paddingTop: 24,
        }}
      >
        FLIGHT DYNAMICS · EMBEDDED SYSTEMS · FIRST PRINCIPLES
      </div>
    </div>,
    size,
  );
}
