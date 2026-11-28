import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#143028",
          color: "#faf7f2",
          fontSize: 22,
          letterSpacing: 1,
        }}
      >
        KS
      </div>
    ),
    size,
  );
}
