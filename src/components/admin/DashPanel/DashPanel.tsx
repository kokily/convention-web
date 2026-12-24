import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./DashPanel.module.scss";

type Props = {
  title: string;
  more?: { href: string; label: string };
  children: ReactNode;
};

/** 대시보드의 상자 하나 (제목 + 바로가기 + 내용) */
export default function DashPanel({ title, more, children }: Props) {
  return (
    <section className={styles.panel}>
      <header className={styles.head}>
        <h2>{title}</h2>
        {more && <Link href={more.href}>{more.label} →</Link>}
      </header>
      {children}
    </section>
  );
}
