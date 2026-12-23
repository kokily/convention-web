import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { decrypt, SESSION_COOKIE } from "@/lib/auth/session";
import { todayKST } from "@/lib/schedule/calendar";
import { parseReferrer } from "@/lib/stats/referrer";

// 검색엔진 수집 프로그램 등은 세지 않음
const BOT =
  /bot|crawl|spider|slurp|yeti|daumoa|bingpreview|facebookexternalhit|headless|python|curl|wget/i;

const done = () => new Response(null, { status: 204 });

function originHost(origin: string) {
  try {
    return new URL(origin).host;
  } catch {
    return "";
  }
}

/** 홈페이지 방문 기록 (VisitTracker가 페이지를 열 때마다 보냄) */
export async function POST(request: Request) {
  const headers = request.headers;
  const ua = headers.get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return done();

  // 다른 사이트에서 보낸 요청은 무시
  const host = headers.get("host") ?? "";
  const origin = headers.get("origin");
  if (origin && originHost(origin) !== host) return done();

  // 관리자가 로그인한 채로 본 화면은 세지 않음
  const cookieStore = await cookies();
  if (await decrypt(cookieStore.get(SESSION_COOKIE)?.value)) return done();

  let body: { path?: unknown; referrer?: unknown };
  try {
    body = JSON.parse(await request.text());
  } catch {
    return done();
  }

  const path = typeof body.path === "string" ? body.path : "";
  if (!path.startsWith("/") || path.startsWith("//") || path.length > 200)
    return done();
  if (/^\/(admin|api|schedule)(\/|$)/.test(path)) return done();

  const referrer =
    typeof body.referrer === "string" ? body.referrer.slice(0, 1000) : "";
  const { source, keyword } = parseReferrer(referrer, host.split(":")[0]);

  const ip =
    headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    headers.get("x-real-ip") ??
    "";
  const day = todayKST();
  // 하루 단위 익명 방문자 값: 같은 날 같은 IP·브라우저면 같은 값 (다음 날이면 달라짐)
  const visitor = createHash("sha256")
    .update(`${process.env.SESSION_SECRET}|${day}|${ip}|${ua}`)
    .digest("hex")
    .slice(0, 16);
  const device = /Mobi|Android|iPhone|iPad/i.test(ua) ? "mobile" : "pc";

  await prisma.pageView.create({
    data: { day, path, visitor, device, source, keyword },
  });
  return done();
}
