import { SITE } from "@/config/site";

/**
 * /robots.txt
 * - 관리자·API는 수집 제외 (/schedule 은 주소를 감추기 위해 여기에 적지 않고 페이지의 noindex로 막음)
 * - 다음 웹마스터도구 인증 줄(DAUM_SITE_VERIFICATION)은 이 파일 맨 위에 있어야 해서 직접 만듦
 */
export function GET() {
  const lines = [
    process.env.DAUM_SITE_VERIFICATION ?? "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    "",
    `Sitemap: ${SITE.url}/sitemap.xml`,
  ].filter((line, i) => i > 0 || line);

  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
