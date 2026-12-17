import Link from "next/link";
import { SITE } from "@/config/site";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <p className={styles.logo}>{SITE.nameEn}</p>
          <ul className={styles.links}>
            <li>
              <Link href="/privacy" className={styles.privacy}>
                개인정보처리방침
              </Link>
            </li>
            <li>
              <Link href="/about/location">오시는길</Link>
            </li>
          </ul>
        </div>

        <address className={styles.info}>
          <span>{SITE.address}</span>
          <span>
            일반 <a href={`tel:${SITE.tel}`}>{SITE.tel}</a>
          </span>
          <span>군 {SITE.telMilitary}</span>
        </address>

        <ul className={styles.sns}>
          <li>
            <a href={SITE.kakao} target="_blank" rel="noopener noreferrer">
              카카오톡 상담
            </a>
          </li>
          <li>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
        </ul>

        <p className={styles.copy}>© {SITE.nameEn}. All rights reserved.</p>
      </div>
    </footer>
  );
}
