import Link from "next/link";
import { ADMIN_NAV } from "@/config/admin";
import { logout } from "@/app/admin/actions";
import styles from "./Sidebar.module.scss";

export default function Sidebar() {
  return (
    <aside className={styles.side}>
      <Link href="/admin" className={styles.logo}>
        <span>MND CONVENTION</span>
        관리자
      </Link>
      <nav>
        <ul className={styles.nav}>
          {ADMIN_NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.bottom}>
        <Link href="/" target="_blank">
          홈페이지 보기
        </Link>
        <form action={logout}>
          <button type="submit">로그아웃</button>
        </form>
      </div>
    </aside>
  );
}
