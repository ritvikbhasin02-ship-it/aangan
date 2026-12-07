import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const alt = "Aangan — Care, passed on. A children's welfare trust in formation.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const p = siteConfig.palette;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: p.indigo,
          color: p.paper,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: p.sage,
            opacity: 0.35,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            top: 90,
            width: 150,
            height: 150,
            borderRadius: 150,
            background: p.paper,
            display: "flex",
          }}
        />
        <div style={{ fontSize: 40, color: p.sage, display: "flex" }}>{siteConfig.name}</div>
        <div style={{ fontSize: 108, fontWeight: 700, marginTop: 16, display: "flex" }}>{siteConfig.tagline}</div>
        <div style={{ fontSize: 34, marginTop: 28, maxWidth: 820, display: "flex" }}>
          A children&apos;s welfare trust in formation
        </div>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 18, background: p.plum, display: "flex" }} />
      </div>
    ),
    size,
  );
}
