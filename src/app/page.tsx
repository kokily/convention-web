import type { Metadata } from "next";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>국방컨벤션</h1>
      <p className={styles.desc}>새 홈페이지 준비 중입니다.</p>
    </main>
  );
}
