import type { DailyRow } from "@/lib/stats/query";
import styles from "./StatsBars.module.scss";

const WEEKDAY = "일월화수목금토";

/** 날짜별 방문자·페이지뷰 막대 (최근 날짜가 위) */
export default function StatsBars({ rows }: { rows: DailyRow[] }) {
  const max = Math.max(1, ...rows.map((row) => row.views));

  return (
    <div className={styles.wrap}>
      <div className={styles.legend}>
        <span className={styles.visitorsDot}>방문자</span>
        <span className={styles.viewsDot}>페이지뷰</span>
      </div>
      <ul className={styles.list}>
        {[...rows].reverse().map((row) => {
          const [y, m, d] = row.day.split("-").map(Number);
          const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
          return (
            <li key={row.day} className={styles.row}>
              <time
                dateTime={row.day}
                className={`${styles.day} ${weekday === 0 ? styles.sun : ""} ${weekday === 6 ? styles.sat : ""}`}
              >
                {row.day.slice(5).replace("-", ".")} ({WEEKDAY[weekday]})
              </time>
              <span className={styles.track}>
                <span
                  className={styles.views}
                  style={{ width: `${(row.views / max) * 100}%` }}
                />
                <span
                  className={styles.visitors}
                  style={{ width: `${(row.visitors / max) * 100}%` }}
                />
              </span>
              <span className={styles.count}>
                <strong>{row.visitors.toLocaleString()}</strong> /{" "}
                {row.views.toLocaleString()}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
