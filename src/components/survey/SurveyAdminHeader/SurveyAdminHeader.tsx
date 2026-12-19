import Link from "next/link";
import { SURVEYS, type SurveyKey } from "@/config/survey";
import styles from "./SurveyAdminHeader.module.scss";

type Props = {
  survey: SurveyKey;
  current: "stats" | "responses";
};

/** 설문 관리 화면 위쪽: 제목 + 통계/응답 목록 탭 */
export default function SurveyAdminHeader({ survey, current }: Props) {
  const config = SURVEYS[survey];
  const base = `/admin/survey/${survey}`;
  const tabs = [
    { key: "stats", label: "통계", href: base },
    { key: "responses", label: "응답 목록", href: `${base}/responses` },
  ] as const;

  return (
    <>
      <div className={styles.top}>
        <h1 className={styles.title}>{config.label}</h1>
        <Link href={config.path} target="_blank" className={styles.preview}>
          설문 페이지 보기 ↗
        </Link>
      </div>
      <nav className={styles.tabs}>
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            href={tab.href}
            className={`${styles.tab} ${tab.key === current ? styles.active : ""}`}
            aria-current={tab.key === current ? "page" : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
