import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: "#1B4332",
          borderRadius: "14px",
          border: "3px solid #141615",
          color: "#FAF9F5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top-right rust registration indicator */}
        <div
          style={{
            position: "absolute",
            top: "7px",
            right: "7px",
            width: "8px",
            height: "8px",
            borderRadius: "9999px",
            backgroundColor: "#B5441C",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: "28px",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          MT
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}