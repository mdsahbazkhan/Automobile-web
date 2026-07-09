import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #14161a 0%, #0b0d10 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 32,
            fontWeight: 700,
            color: "#ef4a52",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#c81624",
              color: "white",
              fontSize: 28,
            }}
          >
            KA
          </div>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 60, fontWeight: 800, marginTop: 40, maxWidth: 900 }}>
          {siteConfig.tagline}
        </div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 28, color: "#c7cad0" }}>
          Genuine Parts · Skilled Mechanics · Honest Pricing
        </div>
      </div>
    ),
    { ...size }
  );
}
