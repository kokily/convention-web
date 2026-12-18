import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm/LoginForm";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "로그인",
};

export default function LoginPage() {
  return (
    <main className={styles.wrap}>
      <div className={styles.box}>
        <p className={styles.en}>MND CONVENTION</p>
        <h1 className={styles.title}>관리자 로그인</h1>
        <LoginForm />
      </div>
    </main>
  );
}
