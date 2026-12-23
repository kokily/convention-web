import { ImageResponse } from "next/og";

/** 스케줄 홈 화면 아이콘 (512×512 PNG, 빌드할 때 한 번 만들어 둠) */
export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#222222",
        color: "#b89c6e",
      }}
    >
      <div style={{ fontSize: 190, fontWeight: 700, letterSpacing: 8 }}>
        MND
      </div>
      <div
        style={{
          marginTop: 8,
          fontSize: 56,
          letterSpacing: 12,
          color: "#ffffff",
        }}
      >
        SCHEDULE
      </div>
    </div>,
    { width: 512, height: 512 },
  );
}
