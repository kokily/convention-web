import Link from "next/link";
import styles from "./Pagination.module.scss";

type Props = {
  page: number;
  lastPage: number;
  href: (page: number) => string; // 페이지 번호 → 주소
};

const WINDOW = 5; // 한 번에 보여줄 번호 개수

export default function Pagination({ page, lastPage, href }: Props) {
  if (lastPage <= 1) return null;

  const start = Math.floor((page - 1) / WINDOW) * WINDOW + 1;
  const end = Math.min(start + WINDOW - 1, lastPage);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <nav className={styles.pagination} aria-label="페이지">
      <PageLink href={href(1)} disabled={page === 1} label="처음 페이지">
        «
      </PageLink>
      <PageLink href={href(page - 1)} disabled={page === 1} label="이전 페이지">
        ‹
      </PageLink>

      {pages.map((n) => (
        <Link
          key={n}
          href={href(n)}
          className={`${styles.item} ${n === page ? styles.active : ""}`}
          aria-current={n === page ? "page" : undefined}
        >
          {n}
        </Link>
      ))}

      <PageLink
        href={href(page + 1)}
        disabled={page === lastPage}
        label="다음 페이지"
      >
        ›
      </PageLink>
      <PageLink
        href={href(lastPage)}
        disabled={page === lastPage}
        label="마지막 페이지"
      >
        »
      </PageLink>
    </nav>
  );
}

function PageLink({
  href,
  disabled,
  label,
  children,
}: {
  href: string;
  disabled: boolean;
  label: string;
  children: React.ReactNode;
}) {
  if (disabled) {
    return (
      <span className={`${styles.item} ${styles.disabled}`} aria-hidden="true">
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={styles.item} aria-label={label}>
      {children}
    </Link>
  );
}
