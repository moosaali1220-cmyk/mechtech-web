/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "MechTech Careers — Practical Mechanical Engineering Mentorship";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

async function loadBrandLogo(): Promise<string | null> {
  try {
    const buffer = await readFile(join(process.cwd(), "public", "logo.png"));
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const logoSrc = await loadBrandLogo();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F3EE",
          padding: "56px 64px",
          border: "16px solid #1B4332",
          color: "#141615",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand Logo & Tag */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid #D8D6CD",
            paddingBottom: "28px",
          }}
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt="MechTech Careers"
              style={{
                width: "280px",
                height: "84px",
                objectFit: "contain",
                objectPosition: "left center",
              }}
            />
          ) : (
            <div
              style={{
                display: "flex",
                fontSize: "34px",
                fontWeight: 700,
                color: "#1B4332",
              }}
            >
              MechTech Careers
            </div>
          )}

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              backgroundColor: "#FAF9F5",
              border: "2px solid #D8D6CD",
              fontSize: "18px",
              fontWeight: 600,
              color: "#B5441C",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Live Small-Batch & 1:1
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#141615",
            }}
          >
            Learn how parts actually get designed, tolerated, and released at
            real OEMs.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#4A4E4C",
            }}
          >
            Product Design · Production CAD · Manufacturing &amp; VAVE · ASME
            Y14.5 GD&amp;T · Funded US MS Strategy
          </div>
        </div>

        {/* Bottom Credential Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #D8D6CD",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#1B4332",
            fontWeight: 600,
          }}
        >
          <div style={{ display: "flex" }}>
            Led by Sameer Abass (ex-Volvo Group / VECV, Force Motors, UNT NASA
            Research)
          </div>
          <div style={{ display: "flex", color: "#717572", fontWeight: 500 }}>
            mechtechcareers.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}