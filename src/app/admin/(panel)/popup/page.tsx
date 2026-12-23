import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import { connection } from "next/server";
import { listPopups } from "@/lib/popup/query";
import { todayKST } from "@/lib/schedule/calendar";
import { POPUP_STATUS_LABEL, popupStatus } from "@/lib/popup/status";
import DeleteButton from "@/components/admin/DeleteButton/DeleteButton";
import { deletePopup } from "./actions";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "팝업",
};

export default async function AdminPopupPage() {
  await requireAdmin();
  await connection();

  const popups = await listPopups();
  const today = todayKST();

  return (
    <>
      <div className={styles.top}>
        <h1 className={styles.title}>팝업</h1>
        <Link href="/admin/popup/new" className={styles.write}>
          팝업 등록
        </Link>
      </div>
      <p className={styles.help}>
        게시중인 팝업은 홈페이지 첫 화면에 등록한 순서대로 보입니다. 기간이 끝난
        팝업은 자동으로 사라집니다.
      </p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.thumb}>이미지</th>
            <th>이름</th>
            <th className={styles.period}>게시 기간</th>
            <th className={styles.status}>상태</th>
            <th className={styles.manage}>관리</th>
          </tr>
        </thead>
        <tbody>
          {popups.map((popup) => {
            const status = popupStatus(popup, today);
            return (
              <tr key={popup.id}>
                <td className={styles.thumb}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={popup.imageUrl}
                    alt=""
                    width={popup.imageWidth}
                    height={popup.imageHeight}
                  />
                </td>
                <td className={styles.name}>
                  <Link href={`/admin/popup/${popup.id}/edit`}>
                    {popup.title}
                  </Link>
                  {popup.linkUrl && (
                    <span className={styles.link}>{popup.linkUrl}</span>
                  )}
                </td>
                <td className={styles.period}>
                  {popup.startDate} ~ {popup.endDate}
                </td>
                <td className={styles.status}>
                  <span className={`${styles.badge} ${styles[status]}`}>
                    {POPUP_STATUS_LABEL[status]}
                  </span>
                </td>
                <td className={styles.manage}>
                  <Link href={`/admin/popup/${popup.id}/edit`}>수정</Link>
                  <DeleteButton
                    name={popup.title}
                    action={deletePopup.bind(null, popup.id)}
                  />
                </td>
              </tr>
            );
          })}
          {popups.length === 0 && (
            <tr>
              <td colSpan={5} className={styles.empty}>
                등록된 팝업이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
