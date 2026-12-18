import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/dal";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "대시보드",
};

export default async function AdminDashboardPage() {
  const admin = await requireAdmin();

  return (
    <>
      <h1 className={styles.title}>대시보드</h1>
      <p className={styles.welcome}>
        <strong>{admin.username}</strong>님, 환영합니다.
      </p>
    </>
  );
}
