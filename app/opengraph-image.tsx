import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#161419",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 56,
            fontWeight: 600,
            color: "#f7f2e8",
          }}
        >
          studi
          <span style={{ color: "#19c9ff" }}>ø</span>37
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 40,
            lineHeight: 1.3,
            color: "#efe9df",
            maxWidth: 900,
          }}
        >
          Reformer Pilates in Bad Neuenahr-Ahrweiler
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 24,
            color: "#9c948a",
          }}
        >
          Poststraße 37 · Bad Neuenahr-Ahrweiler
        </div>
      </div>
    ),
    { ...size }
  );
}
