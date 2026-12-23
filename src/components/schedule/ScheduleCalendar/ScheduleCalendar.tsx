import Link from "next/link";
import { buildCells, shiftMonth } from "@/lib/schedule/calendar";
import styles from "./ScheduleCalendar.module.scss";

const WEEK = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

type Props = {
  month: string; // "YYYY-MM"
  today: string; // "YYYY-MM-DD"
  items: Record<string, string>; // { "YYYY-MM-DD": 내용 }
  basePath: string; // 이전·다음 달 링크 주소
  onSelect?: (date: string) => void; // 있으면 관리자 편집용
};

/**
 * 스케줄 달력
 * - onSelect가 있으면 편집용 (날짜 칸이 버튼, 모바일에서도 달력 유지)
 * - 없으면 보기용 (모바일에서는 일정 목록으로 전환)
 */
export default function ScheduleCalendar({
  month,
  today,
  items,
  basePath,
  onSelect,
}: Props) {
  const [year, mon] = month.split("-");
  const editable = !!onSelect;

  // 모바일 목록: 일정 있는 날 + (이번 달이면) 오늘
  const listDates = Object.keys(items);
  if (month === today.slice(0, 7) && !items[today]) listDates.push(today);
  listDates.sort();

  return (
    <div className={styles.calendar}>
      <div className={styles.head}>
        <Link
          href={`${basePath}?month=${shiftMonth(month, -1)}`}
          className={styles.arrow}
          aria-label="이전 달"
          scroll={false}
        >
          ‹
        </Link>
        <h2 className={styles.month}>
          {year}. {mon}
        </h2>
        <Link
          href={`${basePath}?month=${shiftMonth(month, 1)}`}
          className={styles.arrow}
          aria-label="다음 달"
          scroll={false}
        >
          ›
        </Link>
        <Link
          href={`${basePath}?month=${today.slice(0, 7)}`}
          className={styles.today}
          scroll={false}
        >
          오늘
        </Link>
      </div>

      <div className={`${styles.grid} ${editable ? styles.always : ""}`}>
        {WEEK.map((w, i) => (
          <div
            key={w}
            className={`${styles.week} ${i === 0 ? styles.sun : ""} ${i === 6 ? styles.sat : ""}`}
          >
            {w}
          </div>
        ))}

        {buildCells(month).map((date, i) => {
          if (!date) return <div key={i} className={styles.empty} />;

          const className = [
            styles.day,
            date === today ? styles.isToday : "",
          ].join(" ");
          const body = (
            <>
              <time
                dateTime={date}
                className={`${styles.date} ${i % 7 === 0 ? styles.sun : ""} ${i % 7 === 6 ? styles.sat : ""}`}
              >
                {Number(date.slice(8))}
              </time>
              {items[date] && (
                <span className={styles.content}>{items[date]}</span>
              )}
            </>
          );

          return editable ? (
            <button
              key={date}
              type="button"
              className={`${className} ${styles.button}`}
              onClick={() => onSelect(date)}
            >
              {body}
            </button>
          ) : (
            <div key={date} className={className}>
              {body}
            </div>
          );
        })}
      </div>

      {!editable && (
        <ul className={styles.list}>
          {listDates.length === 0 && (
            <li className={styles.none}>등록된 일정이 없습니다.</li>
          )}
          {listDates.map((date) => (
            <li
              key={date}
              className={`${styles.row} ${date === today ? styles.isToday : ""}`}
            >
              <time dateTime={date} className={styles.rowDate}>
                {date.slice(5).replace("-", ".")}
                <span>({dayName(date)})</span>
              </time>
              <p className={items[date] ? styles.rowContent : styles.rowNone}>
                {items[date] || "일정 없음"}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function dayName(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return "일월화수목금토"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}
