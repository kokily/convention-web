"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV } from "@/config/nav";
import { SITE } from "@/config/site";
import { InstagramIcon, KakaoIcon, PhoneIcon } from "@/components/icons";
import styles from "./Header.module.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // 모바일 메뉴가 열려 있으면 뒤쪽 페이지 스크롤 막기
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      {/* 윗줄: SNS / 로고 / 유틸 */}
      <div className={styles.top}>
        <div className={styles.topInner}>
          <ul className={styles.sns}>
            <li>
              <a
                href={SITE.kakao}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="카카오톡 상담"
              >
                <KakaoIcon />
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="인스타그램"
              >
                <InstagramIcon />
              </a>
            </li>
          </ul>

          <Link href="/" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoEn}>{SITE.nameEn}</span>
            <span className={styles.logoKo}>{SITE.name}</span>
          </Link>

          <div className={styles.util}>
            <Link href="/reservation">웨딩예약</Link>
            <Link href="/reservation/schedule">잔여타임</Link>
            <a href={`tel:${SITE.tel}`} className={styles.tel}>
              <PhoneIcon />
              {SITE.tel}
            </a>
          </div>

          {/* 모바일 전용 */}
          <a
            href={`tel:${SITE.tel}`}
            className={styles.mCall}
            aria-label="전화 상담"
          >
            <PhoneIcon />
          </a>
          <button
            type="button"
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* 아랫줄: PC 메뉴 */}
      <nav className={styles.gnb} aria-label="주 메뉴">
        <ul className={styles.gnbList}>
          {NAV.map((item) => (
            <li key={item.href} className={styles.gnbItem}>
              <Link href={item.href} className={styles.gnbLink}>
                {item.label}
              </Link>
              <ul className={styles.sub}>
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link href={child.href} className={styles.subLink}>
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      {/* 모바일 메뉴 패널 */}
      <div
        id="mobile-menu"
        className={`${styles.mobile} ${menuOpen ? styles.mobileOpen : ""}`}
      >
        <nav aria-label="모바일 메뉴">
          {NAV.map((item) => (
            <div key={item.href} className={styles.mGroup}>
              <p className={styles.mTitle}>{item.label}</p>
              <ul className={styles.mList}>
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link href={child.href} onClick={closeMenu}>
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <a href={`tel:${SITE.tel}`} className={styles.mTel}>
          상담문의 {SITE.tel}
        </a>
      </div>
    </header>
  );
}
