import { NextResponse, type NextRequest } from "next/server";
import { decrypt, SESSION_COOKIE } from "@/lib/auth/session";
import { oldUrlTarget } from "@/config/redirects";

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 옛 홈페이지 주소(/kor/…) → 새 주소로 영구 이동 (301, 옛 ?값은 버림)
  if (/^\/kor(\/|$)/i.test(pathname)) {
    return NextResponse.redirect(
      new URL(oldUrlTarget(pathname, searchParams), request.url),
      301,
    );
  }

  // 관리자 화면: 로그인 확인
  const session = await decrypt(request.cookies.get(SESSION_COOKIE)?.value);
  const isLoginPage = pathname === "/admin/login";

  if (!isLoginPage && !session) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  if (isLoginPage && session) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/kor", "/kor/:path*"],
};
