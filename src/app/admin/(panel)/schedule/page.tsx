import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import SlotEditor from "@/components/schedule/SlotEditor/SlotEditor";
import { requireAdmin } from "@/lib/auth/dal";
import { parseMonth, todayKST } from "@/lib/schedule/calendar";
import { getWeddingSlots } from "@/lib/schedule/query";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "웨딩잔여타임",
};

export default async function AdminSchedulePage({
  searchParams,
}: PageProps<"/admin/schedule">) {
  await requireAdmin();
  const query = await searchParams;
  await connection(); // 오늘 날짜를 매 요청마다 계산
  const month = parseMonth(query.month);
  const slots = await getWeddingSlots(month);

  return (
    <>
      <div className={styles.top}>
        <h1 className={styles.title}>웨딩잔여타임</h1>
        <Link
          href={`/reservation/schedule?month=${month}`}
          target="_blank"
          className={styles.preview}
        >
          홈페이지에서 보기 ↗
        </Link>
      </div>
      <p className={styles.help}>
        날짜를 누르면 회차별로 예약가능 · 예약완료를 지정할 수 있습니다.
      </p>
      <SlotEditor month={month} today={todayKST()} slots={slots} />
    </>
  );
}
