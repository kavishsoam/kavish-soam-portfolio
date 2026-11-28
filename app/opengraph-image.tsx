import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Kavish Soam, Technical Solutions Lead";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#143028",
          color: "#faf7f2",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, textTransform: "uppercase", opacity: 0.7 }}>
          Technical Solutions Lead
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 0.95, fontWeight: 400 }}>Kavish Soam</div>
          <div style={{ marginTop: 28, fontSize: 28, maxWidth: 820, lineHeight: 1.35, opacity: 0.85 }}>
            Full-stack delivery with Node.js, TypeScript, Angular, React, Next.js, and AWS Lambda.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, opacity: 0.7 }}>Gurugram · Gemini Solutions</div>
      </div>
    ),
    size,
  );
}
