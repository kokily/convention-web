import Link from "next/link";
import styles from "./not-found.module.scss";

/** 관리자 화면에서 없는 글·항목을 열었을 때 */
export default function AdminNotFound() {
  return (
    <div className={styles.box}>
      <h1 className={styles.title}>찾을 수 없는 항목입니다</h1>
      <p className={styles.desc}>이미 삭제되었거나 주소가 잘못되었습니다.</p>
      <Link href="/admin" className={styles.link}>
        대시보드로 가기
      </Link>
    </div>
  );
}
