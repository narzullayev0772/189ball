import { ImageResponse } from "next/og";

import { dictionaries, type Locale } from "@/locales";

export const OG_SIZE = { width: 1200, height: 630 };

// Satori reads TTF/OTF/WOFF, not WOFF2. Google Fonts serves TTF to a request without a browser
// User-Agent, and `text=` keeps the file to the glyphs on the card (Uzbek ‘ and Cyrillic included).
async function loadFont(family: string, weight: number, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(
    /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
  )?.[1];
  if (!src) throw new Error(`OG image: no TTF for ${family} ${weight}`);
  return (await fetch(src)).arrayBuffer();
}

// Colours are the dark theme from app/globals.css (--background, --foreground, --brand).
// Home uses the hero title; other pages pass their own title and description.
export async function renderOgImage(
  locale: Locale,
  page?: { title: string; description: string; eyebrow?: string },
) {
  const t = dictionaries[locale];
  const heading = page?.title ?? t.hero.title;
  const text = page?.description ?? t.meta.description;
  const eyebrow = page?.eyebrow ?? t.hero.eyebrow;
  const display = "189" + heading;
  const body = eyebrow + text + "189ball.uz";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#121212",
        color: "#f5f5f5",
        fontFamily: "Onest",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            fontFamily: "Unbounded",
            fontSize: 64,
            color: "#5e9eff",
          }}
        >
          189
        </div>
        <div style={{ fontSize: 28, color: "#a3a3a3" }}>{eyebrow}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            fontFamily: "Unbounded",
            fontSize: 64,
            lineHeight: 1.15,
          }}
        >
          {heading}
        </div>
        <div style={{ fontSize: 30, lineHeight: 1.4, color: "#c7c7c7" }}>
          {text}
        </div>
      </div>
      <div style={{ fontSize: 28, color: "#5e9eff" }}>189ball.uz</div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        {
          name: "Unbounded",
          data: await loadFont("Unbounded", 700, display),
          weight: 700,
        },
        {
          name: "Onest",
          data: await loadFont("Onest", 400, body),
          weight: 400,
        },
      ],
    },
  );
}
