import { questionNumbers, type Question } from "@/config/survey";
import { isVisible, type Answers } from "@/lib/survey/answers";
import { answerText } from "@/lib/survey/format";
import styles from "./ResponseView.module.scss";

type Props = {
  questions: Question[];
  answers: Record<string, unknown>;
};

/** 응답 하나의 문항별 답 */
export default function ResponseView({ questions, answers }: Props) {
  const numbers = questionNumbers(questions);

  return (
    <dl className={styles.list}>
      {questions.map((q) => {
        const text = answerText(q, answers[q.id]);
        // 조건부 문항인데 조건에 맞지 않았던 경우 (예: 일반인 → 소속 문항 없음)
        const empty = isVisible(q, answers as Answers)
          ? "응답 없음"
          : "해당 없음";
        return (
          <div key={q.id} className={styles.item}>
            <dt className={styles.question}>
              <span className={styles.num}>{numbers[q.id]}.</span> {q.title}
            </dt>
            <dd className={text ? styles.answer : styles.none}>
              {text || empty}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
