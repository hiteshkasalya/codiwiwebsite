import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const screenshot = await readFile(path.join(process.cwd(), "public", "team-project-sync.png"));

  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", alignItems: "center",
        background: "#f8faf9", color: "#151c1b", padding: "64px", gap: "42px",
        fontFamily: "sans-serif",
      }}>
        <div style={{ width: "440px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#145e55", fontWeight: 700 }}>Codiwi</div>
          <div style={{ display: "flex", fontSize: 62, lineHeight: 1.05, fontWeight: 700 }}>Vibe code together on one project</div>
          <div style={{ display: "flex", fontSize: 25, lineHeight: 1.35, color: "#465653" }}>A practical guide for four developers using different AI tools.</div>
        </div>
        <div style={{
          display: "flex", width: "590px", height: "375px", overflow: "hidden",
          border: "2px solid #bdcfcb", borderRadius: "8px",
          alignItems: "flex-start", justifyContent: "flex-start",
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${screenshot.toString("base64")}`}
            alt="Codiwi example workspace"
            width={795}
            height={447}
            style={{ flexShrink: 0 }}
          />
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
