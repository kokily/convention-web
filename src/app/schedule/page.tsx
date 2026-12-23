import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import ScheduleCalendar from "@/components/schedule/ScheduleCalendar/ScheduleCalendar";
import { getSession } from "@/lib/auth/session";
import { parseMonth, todayKST } from "@/lib/schedule/calendar";
import { getSchedules } from "@/lib/schedule/events";
import styles from "./page.module.scss";

// 홈페이지 메뉴에 없는 페이지: 검색엔진에 올리지 않음
export const metadata: Metadata = {
  title: "스케줄",
  robots: { index: false, follow: false },
  manifest: "/schedule/manifest.webmanifest",
  appleWebApp: { capable: true, title: "스케줄" },
  icons: { apple: "/schedule/app-icon" },
};

/** /schedule - 행사 스케줄 달력 (로그인 없이 주소로 열람) */
export default function SchedulePage({ searchParams }: PageProps<"/schedule">) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.brand}>
          MND CONVENTION <span>스케줄</span>
        </p>
      </header>
      <main className={styles.inner}>
        <Suspense
          fallback={<p className={styles.loading}>달력을 불러오는 중…</p>}
        >
          <Calendar searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

async function Calendar({
  searchParams,
}: Pick<PageProps<"/schedule">, "searchParams">) {
  const query = await searchParams;
  await connection(); // 오늘 날짜를 매 요청마다 계산
  const month = parseMonth(query.month);
  const [items, session] = await Promise.all([
    getSchedules(month),
    getSession(),
  ]);

  return (
    <>
      {session && (
        <div className={styles.tools}>
          <Link
            href={`/admin/event-schedule?month=${month}`}
            className={styles.edit}
          >
            일정 편집
          </Link>
        </div>
      )}
      <ScheduleCalendar
        month={month}
        today={todayKST()}
        items={items}
        basePath="/schedule"
      />
    </>
  );
}
