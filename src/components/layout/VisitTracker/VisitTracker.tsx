"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// 처음 들어온 페이지만 이전 사이트 주소(유입 경로)를 보냄
let firstVisit = true;
let last = { path: "", at: 0 };

/** 페이지를 열 때마다 방문 기록을 보냄 (화면에는 아무것도 그리지 않음) */
export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // 같은 페이지가 1초 안에 두 번 기록되지 않게 (개발 모드의 중복 실행 등)
    const now = Date.now();
    if (last.path === pathname && now - last.at < 1000) return;
    last = { path: pathname, at: now };

    const body = JSON.stringify({
      path: pathname,
      referrer: firstVisit ? document.referrer : "",
    });
    firstVisit = false;

    if (!navigator.sendBeacon?.("/api/visit", body)) {
      fetch("/api/visit", { method: "POST", body, keepalive: true }).catch(
        () => {},
      );
    }
  }, [pathname]);

  return null;
}
