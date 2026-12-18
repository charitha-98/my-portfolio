import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Charitha Eranga — Full-Stack, AI/ML & Systems Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050711",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 45%), radial-gradient(circle at 80% 80%, rgba(167, 139, 250, 0.18), transparent 45%)",
          padding: "72px",
          fontFamily: "sans-serif",
          border: "2px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#67e8f9",
          }}
        >
          <span>PORTFOLIO</span>
          <span style={{ color: "#34d399" }}>•</span>
          <span>COLOMBO, LK</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Charitha Eranga
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#cbd5e1",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            Full-Stack Developer · AI/ML &amp; Guardrailed RAG · Systems Security
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <span style={{ color: "#34d399" }}>Next.js</span>
            <span style={{ color: "#22d3ee" }}>TypeScript</span>
            <span style={{ color: "#a78bfa" }}>AI / RAG</span>
            <span>SeekersCloud (3y)</span>
          </div>
          <span style={{ color: "#e2e8f0" }}>
            charitha-eranga-my-portfolio.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
