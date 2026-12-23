// 이전 페이지 주소(document.referrer) → 유입 경로·검색어

const SOURCES: { key: string; host: RegExp; query?: string }[] = [
  { key: "naver", host: /(^|\.)naver\.com$/, query: "query" },
  { key: "daum", host: /(^|\.)daum\.net$/, query: "q" },
  { key: "google", host: /(^|\.)google\.[a-z.]+$/, query: "q" },
  { key: "bing", host: /(^|\.)bing\.com$/, query: "q" },
  { key: "kakao", host: /(^|\.)kakao\.com$/ },
  { key: "instagram", host: /(^|\.)instagram\.com$/ },
  { key: "facebook", host: /(^|\.)facebook\.com$/ },
  { key: "youtube", host: /(^|\.)youtube\.com$/ },
];

/** 같은 사이트 안에서 이동했거나 주소가 없으면 직접 방문("") */
export function parseReferrer(referrer: string, siteHost: string) {
  let url: URL;
  try {
    url = new URL(referrer);
  } catch {
    return { source: "", keyword: "" };
  }
  if (!/^https?:$/.test(url.protocol)) return { source: "", keyword: "" };

  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (host === siteHost.replace(/^www\./, ""))
    return { source: "", keyword: "" };

  const known = SOURCES.find((s) => s.host.test(host));
  if (!known) return { source: host.slice(0, 100), keyword: "" };

  const keyword = known.query
    ? (url.searchParams.get(known.query) ?? "").trim()
    : "";
  return { source: known.key, keyword: keyword.slice(0, 100) };
}
