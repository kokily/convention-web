import styles from "./RankTable.module.scss";

type Row = { key: string; label: string; sub?: string; count: number };

type Props = {
  title: string;
  rows: Row[];
  total: number; // 비율 계산 기준 (기간 페이지뷰)
  empty?: string;
  note?: string;
};

/** 순위 표 (많이 본 페이지·유입 경로 등) */
export default function RankTable({
  title,
  rows,
  total,
  empty = "기록이 없습니다.",
  note,
}: Props) {
  return (
    <section className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      {rows.length === 0 ? (
        <p className={styles.empty}>{empty}</p>
      ) : (
        <ol className={styles.list}>
          {rows.map((row, i) => {
            const rate =
              total > 0 ? Math.round((row.count / total) * 1000) / 10 : 0;
            return (
              <li key={row.key} className={styles.row}>
                <span className={styles.rank}>{i + 1}</span>
                <span className={styles.label}>
                  {row.label}
                  {row.sub && <small>{row.sub}</small>}
                </span>
                <span className={styles.count}>
                  {row.count.toLocaleString()} <small>({rate}%)</small>
                </span>
              </li>
            );
          })}
        </ol>
      )}
      {note && <p className={styles.note}>{note}</p>}
    </section>
  );
}
