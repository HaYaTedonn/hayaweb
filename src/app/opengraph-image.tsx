import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt =
  "hayaweb — 鈴木 颯 / Hayate Suzuki — 現場業務に強い、Web・アプリ開発。";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "linear-gradient(135deg, #fafaf9 0%, #f1efeb 50%, #e7e4de 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#0a0a0a",
        position: "relative",
      }}
    >
      {/* Top eyebrow */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 20,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#6b6b6b",
          fontFamily: "ui-monospace, SFMono-Regular, monospace",
        }}
      >
        <span>/ hayaweb — 鈴木 颯 / Hayate Suzuki</span>
        <span>[ hayaweb.jp ]</span>
      </div>

      {/* Headline */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 124,
            fontWeight: 600,
            letterSpacing: "-0.045em",
            lineHeight: 0.94,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>現場業務に強い、</span>
          <span>Web・アプリ開発。</span>
        </div>
      </div>

      {/* Sub + EN tag */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "#0a0a0a",
            opacity: 0.85,
            maxWidth: 720,
            lineHeight: 1.55,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>建設業の紙・Excel・PDF業務を、</span>
          <span>Webシステム / iPadアプリ / Excel自動化 / AI活用で。</span>
          <span>現場で本当に使える仕組みを、一人で形に。</span>
        </div>
        <div
          style={{
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#6b6b6b",
            fontFamily: "ui-monospace, SFMono-Regular, monospace",
            textAlign: "right",
            lineHeight: 1.6,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Field-first.</span>
          <span>Web · iPad · Excel · AI.</span>
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
