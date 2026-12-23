import Link from "next/link";
import { SITE } from "@/config/site";
import styles from "./NotFoundView.module.scss";

// 많이 찾는 페이지 바로가기
const LINKS = [
  { href: "/wedding", label: "웨딩 안내" },
  { href: "/reservation/schedule", label: "웨딩 잔여타임" },
  { href: "/about/location", label: "오시는 길" },
];

/** 없는 주소로 들어왔을 때 보여주는 내용 (헤더·푸터 제외) */
export default function NotFoundView() {
  return (
    <section className={styles.wrap}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>페이지를 찾을 수 없습니다</h1>
      <p className={styles.desc}>
        주소가 바뀌었거나 삭제된 페이지입니다.
        <br />
        입력하신 주소를 다시 한 번 확인해 주세요.
      </p>

      <Link href="/" className={styles.home}>
        메인으로 가기
      </Link>

      <ul className={styles.links}>
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>

      <p className={styles.tel}>
        문의 <a href={`tel:${SITE.tel}`}>{SITE.tel}</a>
      </p>
    </section>
  );
}
