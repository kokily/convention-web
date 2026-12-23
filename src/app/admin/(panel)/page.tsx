import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/dal";
import styles from "./page.module.scss";
import { connection } from "next/server";
import { todayKST } from "@/lib/schedule/calendar";
import { getDaily } from "@/lib/stats/query";
import { addDays } from "@/lib/stats/period";
import Link from "next/link";

export const metadata: Metadata = {
  title: "대시보드",
};

export default async function AdminDashboardPage() {
  const admin = await requireAdmin();

  await connection();

  const today = todayKST();
  const [yesterday, todayRow] = await getDaily({
    from: addDays(today, -1),
    to: today,
  });

  return (
    <>
      <h1 className={styles.title}>대시보드</h1>
      <p className={styles.welcome}>
        <strong>{admin.username}</strong>님, 환영합니다.
      </p>

      <div className={styles.visits}>
        <div className={styles.visit}>
          <p>오늘 방문자</p>
          <strong>{todayRow.visitors.toLocaleString()}</strong>
          <span>페이지뷰 {todayRow.views.toLocaleString()}</span>
        </div>

        <div className={styles.visit}>
          <p>어제 방문자</p>
          <strong>{yesterday.visitors.toLocaleString()}</strong>
          <span>페이지뷰 {yesterday.views.toLocaleString()}</span>
        </div>

        <Link href="/admin/stats" className={styles.more}>
          방문자 통계 자세히 보기 →
        </Link>
      </div>
    </>
  );
}
