import Image from "next/image";
import Link from "next/link";
import { NAV } from "@/config/nav";
import styles from "./SubHeader.module.scss";

type Props = {
  section: string; // nav.ts의 key
  current: string; // 현재 페이지 주소
};

export default function SubHeader({ section, current }: Props) {
  const item = NAV.find((nav) => nav.key === section);
  if (!item) return null;

  const page = item.children.find((child) => child.href === current);

  return (
    <>
      <section className={styles.visual}>
        <Image
          src={`/images/sub/${item.key}.jpg`}
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className={styles.image}
        />
        <div className={styles.slogan}>
          <p className={styles.en}>{item.en}</p>
          <h1 className={styles.title}>{page?.label ?? item.label}</h1>
        </div>
      </section>

      <nav className={styles.tabs} aria-label={`${item.label} 하위 메뉴`}>
        <ul className={styles.tabList}>
          {item.children.map((child) => {
            const active = child.href === current;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
