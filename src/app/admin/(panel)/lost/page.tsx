import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import LostEditor from "@/components/lost/LostEditor/LostEditor";
import { requireAdmin } from "@/lib/auth/dal";
import { getLostItems } from "@/lib/lost/query";
import { todayKST } from "@/lib/schedule/calendar";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "유실물",
};

export default async function AdminLostPage() {
  await requireAdmin();
  await connection(); // 오늘 날짜를 매 요청마다 계산
  const items = await getLostItems();

  return (
    <>
      <div className={styles.top}>
        <h1 className={styles.title}>유실물</h1>
        <Link href="/community/lost" target="_blank" className={styles.preview}>
          홈페이지에서 보기 ↗
        </Link>
      </div>
      <p className={styles.help}>
        주인에게 돌려줬거나 보관기간(6개월)이 지난 물품은 삭제해 주세요.
      </p>
      <LostEditor items={items} today={todayKST()} />
    </>
  );
}
