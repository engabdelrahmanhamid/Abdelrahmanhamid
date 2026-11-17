import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/siteConfig";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [fontBlack, fontMedium, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/thmanyahserifdisplay-Black.otf")),
    readFile(join(process.cwd(), "public/fonts/thmanyahserifdisplay-Medium.otf")),
    readFile(join(process.cwd(), "public/logo.png"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "Thmanyah",
        }}
      >
        <img src={`data:image/png;base64,${logo}`} width={96} height={96} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: 6, color: "#ff6b00" }}>
            WEB DESIGNER & DEVELOPER
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 112,
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: -4,
              textTransform: "uppercase",
            }}
          >
            Abdelrahman Hamid
          </div>
          <div style={{ marginTop: 28, fontSize: 30, fontWeight: 500, color: "rgba(255,255,255,0.75)" }}>
            Business websites · Salla & Zid stores · UI/UX · Landing pages · SEO
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Thmanyah", data: fontBlack, weight: 900, style: "normal" },
        { name: "Thmanyah", data: fontMedium, weight: 500, style: "normal" },
      ],
    },
  );
}
