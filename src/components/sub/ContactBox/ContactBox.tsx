import Link from "next/link";
import { KakaoIcon, PhoneIcon } from "@/components/icons";
import { SITE } from "@/config/site";
import styles from "./ContactBox.module.scss";

type Props = {
  title: string;
  text: string;
  withSchedule?: boolean; // "잔여타임 확인" 버튼 표시 여부
};

export default function ContactBox({
  title,
  text,
  withSchedule = false,
}: Props) {
  return (
    <div className={styles.contact}>
      <p className={styles.text}>
        <strong>{title}</strong>
        {text}
      </p>
      <div className={styles.links}>
        {withSchedule && (
          <Link
            href="/reservation/schedule"
            className={`${styles.btn} ${styles.outline}`}
          >
            잔여타임 확인
          </Link>
        )}
        <a href={`tel:${SITE.tel}`} className={styles.btn}>
          <PhoneIcon />
          {SITE.tel}
        </a>
        <a
          href={SITE.kakao}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.btn} ${styles.kakao}`}
        >
          <KakaoIcon />
          카카오톡 상담
        </a>
      </div>
    </div>
  );
}
