import { questionNumbers } from "@/config/survey";
import type { QuestionStat } from "@/lib/survey/query";
import styles from "./SurveyStats.module.scss";

type Props = {
  total: number;
  stats: QuestionStat[];
};

const percent = (count: number, answered: number) =>
  answered > 0 ? Math.round((count / answered) * 1000) / 10 : 0;

/** 문항별 통계 */
export default function SurveyStats({ total, stats }: Props) {
  if (total === 0) {
    return <p className={styles.empty}>아직 제출된 응답이 없습니다.</p>;
  }

  const numbers = questionNumbers(stats.map((s) => s.question));

  return (
    <>
      <p className={styles.total}>
        전체 응답 <strong>{total.toLocaleString()}</strong>건
      </p>

      {stats.map((stat) => (
        <section key={stat.question.id} className={styles.card}>
          <div className={styles.head}>
            <h2 className={styles.title}>
              <span className={styles.num}>{numbers[stat.question.id]}.</span>{" "}
              {stat.question.title}
            </h2>
            <p className={styles.answered}>
              응답 {stat.answered.toLocaleString()}명
              {stat.kind === "choice" && stat.average !== null && (
                <strong className={styles.average}>
                  평균 {stat.average.toFixed(2)} / 5
                </strong>
              )}
            </p>
          </div>

          {stat.kind === "choice" ? (
            <ul className={styles.bars}>
              {stat.choices.map((c) => {
                const rate = percent(c.count, stat.answered);
                return (
                  <li key={c.value}>
                    <div className={styles.row}>
                      <span className={styles.label}>{c.label}</span>
                      <span className={styles.track}>
                        <span
                          className={styles.bar}
                          style={{ width: `${rate}%` }}
                        />
                      </span>
                      <span className={styles.count}>
                        {c.count.toLocaleString()}명 <small>({rate}%)</small>
                      </span>
                    </div>
                    {c.etcs.length > 0 && (
                      <details className={styles.etcs}>
                        <summary>직접 입력 {c.etcs.length}건 보기</summary>
                        <ul>
                          {c.etcs.map((etc, i) => (
                            <li key={i}>{etc}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : stat.texts.length > 0 ? (
            <details className={styles.texts}>
              <summary>
                답변 보기
                {stat.answered > stat.texts.length &&
                  ` (최근 ${stat.texts.length}건, 전체는 응답 목록에서 확인)`}
              </summary>
              <ul>
                {stat.texts.map((text, i) => (
                  <li key={i}>{text}</li>
                ))}
              </ul>
            </details>
          ) : (
            <p className={styles.none}>작성된 답변이 없습니다.</p>
          )}
        </section>
      ))}
    </>
  );
}
