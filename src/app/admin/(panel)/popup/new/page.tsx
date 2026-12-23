import type { Metadata } from "next";
import { connection } from "next/server";
import PopupForm from "@/components/admin/PopupForm/PopupForm";
import { requireAdmin } from "@/lib/auth/dal";
import { todayKST } from "@/lib/schedule/calendar";
import styles from "../form.module.scss";

export const metadata: Metadata = {
  title: "팝업 등록",
};

/** "YYYY-MM-DD"에서 days일 뒤 */
function addDays(date: string, days: number) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export default async function NewPopupPage() {
  await requireAdmin();
  await connection();
  const today = todayKST();

  return (
    <>
      <h1 className={styles.title}>팝업 등록</h1>
      <PopupForm
        initial={{
          title: "",
          image: null,
          width: 400,
          linkUrl: "",
          newWindow: false,
          startDate: today,
          endDate: addDays(today, 30),
          active: true,
        }}
      />
    </>
  );
}
