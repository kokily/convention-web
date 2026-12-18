import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import ContactBox from "@/components/sub/ContactBox/ContactBox";
import Notes from "@/components/sub/Notes/Notes";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import MonthCalendar from "@/components/schedule/MonthCalendar/MonthCalendar";
import { SCHEDULE_NOTES } from "@/config/schedule";
import { parseMonth, todayKST } from "@/lib/schedule/calendar";
import { getWeddingSlots } from "@/lib/schedule/query";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "웨딩잔여타임",
  description:
    "국방컨벤션 웨딩홀 날짜별 예식 잔여타임(11:30 ~ 17:30)을 달력으로 확인하세요.",
  alternates: { canonical: "/reservation/schedule" },
};

export default function SchedulePage({
  searchParams,
}: PageProps<"/reservation/schedule">) {
  return (
    <main>
      <SubHeader section="reservation" current="/reservation/schedule" />

      <div className={styles.inner}>
        <Suspense
          fallback={<p className={styles.loading}>달력을 불러오는 중…</p>}
        >
          <Calendar searchParams={searchParams} />
        </Suspense>

        <div className={styles.notes}>
          <Notes items={SCHEDULE_NOTES} />
        </div>

        <ContactBox
          title="예약 문의"
          text="원하시는 날짜의 예약 가능 여부는 전화 또는 카카오톡으로 문의해 주세요."
        />
      </div>
    </main>
  );
}

async function Calendar({
  searchParams,
}: Pick<PageProps<"/reservation/schedule">, "searchParams">) {
  const query = await searchParams;
  await connection(); // 오늘 날짜를 매 요청마다 계산
  const month = parseMonth(query.month);
  const slots = await getWeddingSlots(month);

  return (
    <MonthCalendar
      month={month}
      today={todayKST()}
      slots={slots}
      basePath="/reservation/schedule"
    />
  );
}
