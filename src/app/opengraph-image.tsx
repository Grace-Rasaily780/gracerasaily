import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        backgroundColor: "#0a0a0a",
        backgroundImage:
          "linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        color: "#e6e9ed",
        fontFamily: "monospace",
      }}
    >
      <div style={{ display: "flex", color: "#3b82f6", fontSize: 28 }}>
        ~/{profile.github.split("/").pop()}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 24,
          fontSize: 80,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        {profile.name}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 16,
          fontSize: 32,
          color: "#9aa4b2",
        }}
      >
        {profile.role}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 48,
          fontSize: 26,
          color: "#5b6573",
        }}
      >
        {profile.location}
      </div>
    </div>,
    { ...size },
  );
}
