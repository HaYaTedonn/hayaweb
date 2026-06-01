import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        fontSize: 120,
        background: "#0a0a0a",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fafaf9",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontWeight: 600,
        letterSpacing: "-0.04em",
      }}
    >
      h
    </div>,
    {
      ...size,
    },
  );
}
