import { ImageResponse } from "next/og";
import { getBlogArticle } from "@/lib/blog-data";

export const alt = "Codiwi Engineering Blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CODIWI_PATH =
  "M 55.9 1.1 Q 59 0 63.0 0.0 L 131 0 L 103 29 L 68.0 29.9 Q 64 30 61.2 32.8 L 39.8 54.2 Q 37 57 37.0 58.0 L 37.0 59.0 Q 37 60 39.8 62.8 L 58.2 81.2 Q 61 84 65.0 84.0 L 76.0 84.0 Q 80 84 82.8 81.1 L 127.2 35.9 Q 130 33 131.8 32.3 L 133.2 31.7 Q 135 31 139.0 31.0 L 169.0 31.0 Q 173 31 175.4 32.0 L 177.6 33.0 Q 180 34 182.8 36.9 L 202.2 57.1 Q 205 60 205.7 61.8 L 206.3 63.2 Q 207 65 207.0 67.1 L 207.0 68.9 Q 207 71 206.3 72.8 L 205.7 74.2 Q 205 76 202.1 78.8 L 179.9 100.2 Q 177 103 174.1 105.7 L 161.9 117.3 Q 159 120 156.9 120.7 L 155.1 121.3 Q 153 122 149.0 122.0 L 110 122 L 133 99 L 142.0 98.3 Q 146 98 148.8 95.2 L 173.2 70.8 Q 176 68 173.2 65.2 L 166.8 58.8 Q 164 56 160.0 55.8 L 149.0 55.2 Q 145 55 143.6 55.7 L 142.4 56.3 Q 141 57 138.2 59.8 L 94.8 103.2 Q 92 106 89.9 106.7 L 88.1 107.3 Q 86 108 82.0 108.1 L 52.0 108.9 Q 48 109 44.9 107.6 L 42.1 106.4 Q 39 105 36.2 102.1 L 3.8 68.9 Q 1 66 0.7 62.5 L 0.3 59.5 Q 0 56 2.6 52.9 L 12.4 41.1 Q 15 38 17.8 35.2 L 47.2 5.8 Q 50 3 53.1 1.9 Z";

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  const title = article?.title ?? "Codiwi Engineering Blog";
  const category = article?.category ?? "Engineering";
  const readTime = article?.readTime ?? "Guide";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "72px 84px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #E4E4E7",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#09090B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="28" height="17" viewBox="0 0 207 122" fill="none">
                <path d={CODIWI_PATH} fill="#FFFFFF" />
              </svg>
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                color: "#09090B",
              }}
            >
              Codiwi Blog
            </span>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #E4E4E7",
              backgroundColor: "#FAFAFA",
              fontSize: "20px",
              color: "#3F3F46",
              fontWeight: 500,
            }}
          >
            {category} · {readTime}
          </div>
        </div>

        <div
          style={{
            fontSize: title.length > 62 ? "50px" : "58px",
            fontWeight: 600,
            letterSpacing: "-0.035em",
            color: "#09090B",
            lineHeight: 1.12,
            maxWidth: "1000px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E4E4E7",
            paddingTop: "24px",
            fontSize: "21px",
            color: "#52525B",
          }}
        >
          <span>codiwi.com/blog</span>
          <span style={{ color: "#09090B", fontWeight: 500 }}>
            One project. Every AI. Your entire team.
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
