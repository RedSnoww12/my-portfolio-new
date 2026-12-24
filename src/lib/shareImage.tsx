import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/resume";
import { ringRoad } from "@/data/ringRoad";
import type { Locale } from "@/i18n/translations";

export const shareImageSize = { width: 1200, height: 630 };

async function loadOverpass() {
  const css = await fetch("https://fonts.googleapis.com/css2?family=Overpass:wght@800");
  const url = (await css.text()).match(/url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error("Google Fonts did not return a TrueType file for Overpass");
  return (await fetch(url)).arrayBuffer();
}

/** The card shown when the page is shared on LinkedIn, Slack and the like. */
export async function renderShareImage(locale: Locale) {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 44px 0 64px",
          background: "#26262a",
          color: "#fbf5f6",
          fontSize: 68,
          lineHeight: 1.02,
          letterSpacing: "-0.03em",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 420 }}>
          <span style={{ whiteSpace: "nowrap" }}>{personalInfo.name},</span>
          <span>{personalInfo.title[locale]}</span>
        </div>
        <svg viewBox={ringRoad.viewBox} width={660} height={540}>
          <path d={ringRoad.path} fill="none" stroke="#fab8bf" strokeWidth={64} />
          <path
            d={ringRoad.path}
            fill="none"
            stroke="#26262a"
            strokeWidth={5}
            strokeDasharray="24 34"
          />
        </svg>
      </div>
    ),
    { ...shareImageSize, fonts: [{ name: "Overpass", data: await loadOverpass(), weight: 800 }] },
  );
}
