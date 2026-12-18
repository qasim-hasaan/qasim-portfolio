import { ImageResponse } from "next/og";

export const alt = "Qasim Hasaan — IT student and creative developer, Bangkok";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F2F0EA", color: "#101010", padding: 64 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
          <span>Selected Works</span>
          <span>Bangkok, Thailand</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 190, fontWeight: 700, letterSpacing: -10, lineHeight: 0.85 }}>
          <span>QASIM</span>
          <span style={{ alignSelf: "flex-end" }}>HASAAN</span>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>
          <span>IT student &amp; creative developer</span>
          <span style={{ width: 18, height: 18, background: "#C65B36", marginLeft: 16, marginTop: 10 }} />
        </div>
      </div>
    ),
    size,
  );
}
