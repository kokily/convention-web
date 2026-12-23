/** 스케줄 전용 홈 화면 앱 정보 /schedule/manifest.webmanifest */
export function GET() {
  return Response.json(
    {
      id: "/schedule",
      name: "국방컨벤션 스케줄",
      short_name: "스케줄",
      description: "국방컨벤션 행사 스케줄 달력",
      lang: "ko",
      start_url: "/schedule",
      scope: "/schedule",
      display: "standalone",
      background_color: "#f2f2f2",
      theme_color: "#222222",
      icons: [
        {
          src: "/schedule/app-icon",
          sizes: "512x512",
          type: "image/png",
          purpose: "any",
        },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );
}
