import { ImageResponse } from "next/og";
import { SITE } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Link-preview card for a single page (log entry, project). Same paper,
 * ink and accent dot as the site-wide card in app/opengraph-image.tsx, with
 * the page's own title front and centre.
 */
export function ogCard({
  eyebrow,
  title,
  byline,
}: {
  eyebrow: string;
  title: string;
  byline?: string;
}) {
  const titleSize = title.length > 70 ? 64 : title.length > 40 ? 76 : 92;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FAFAF7",
          color: "#1A1A1A",
          padding: "96px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 26,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#5A5A55",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#2D4A3E",
              marginRight: 24,
            }}
          />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "serif",
              fontSize: titleSize,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
            }}
          >
            {title}
          </div>
          {byline && (
            <div style={{ fontSize: 32, color: "#5A5A55", marginTop: 20 }}>{byline}</div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "monospace",
            fontSize: 24,
            color: "#5A5A55",
            letterSpacing: "0.02em",
          }}
        >
          {SITE.name}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
