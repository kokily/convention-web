import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import ScheduleEditor from "@/components/schedule/ScheduleEditor/ScheduleEditor";
import { requireAdmin } from "@/lib/auth/dal";
import { parseMonth, todayKST } from "@/lib/schedule/calendar";
import { getSchedules } from "@/lib/schedule/events";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "스케줄",
};

export default async function AdminEventSchedulePage({
  searchParams,
}: PageProps<"/admin/event-schedule">) {
  await requireAdmin();
  const query = await searchParams;
  await connection(); // 오늘 날짜를 매 요청마다 계산
  const month = parseMonth(query.month);
  const items = await getSchedules(month);

  return (
    <>
      <div className={styles.top}>
        <h1 className={styles.title}>스케줄</h1>
        <Link
          href={`/schedule?month=${month}`}
          target="_blank"
          className={styles.preview}
        >
          공개 스케줄 페이지 보기 ↗
        </Link>
      </div>
      <p className={styles.help}>
        날짜를 누르면 일정을 입력·수정·삭제할 수 있습니다. 공개
        페이지(/schedule)는 홈페이지 메뉴에 없고, 주소를 아는 사람만 볼 수
        있습니다.
      </p>
      <ScheduleEditor month={month} today={todayKST()} items={items} />
    </>
  );
}
