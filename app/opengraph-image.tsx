import { ImageResponse } from "next/og";

export const alt = "Muhammad Anas, AI and Computer Vision Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#e6ebf2,#8fa0b8)", color: "#0d1a2c" }}>
        <div style={{ fontSize: 30, color: "#3aa0ff", marginBottom: 20 }}>Portfolio</div>
        <div style={{ fontSize: 92, fontWeight: 700 }}>Muhammad Anas</div>
        <div style={{ fontSize: 40, marginTop: 24 }}>AI and Computer Vision Developer</div>
      </div>
    ),
    size,
  );
}
