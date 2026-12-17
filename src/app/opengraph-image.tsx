import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${site.name}: product, e-commerce and analytics`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share image, drawn in the site's palette and typeface.
 * ImageResponse cannot read woff2 or variable fonts, so it uses static copies of
 * Overused Grotesk at 400 and 640, cut to Latin characters (src/app/fonts/og/).
 * Colours are the light-mode tokens in globals.css.
 */
const ink = "#272643";
const muted = "#4a4a68";
const accent = "#2c698d";
const surface = "#e3f6f5";

const fontDir = join(process.cwd(), "src/app/fonts/og");
const regular = readFile(join(fontDir, "OverusedGrotesk-400.ttf"));
const display = readFile(join(fontDir, "OverusedGrotesk-640.ttf"));

export default async function OpengraphImage() {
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
          background: "#ffffff",
          borderBottom: `24px solid ${surface}`,
          color: ink,
          fontFamily: "Overused Grotesk",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: accent }}>
          {site.name} · {site.location}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.06, maxWidth: 1000, letterSpacing: "-0.03em" }}>
          {site.tagline}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: muted }}>
          <div style={{ width: 48, height: 3, background: accent }} />
          {site.disciplines.join("  ×  ")}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Overused Grotesk", data: await regular, style: "normal", weight: 400 },
        { name: "Overused Grotesk", data: await display, style: "normal", weight: 600 }, // the 640 instance, registered as 600
      ],
    },
  );
}
