"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { submitSurvey } from "@/app/(site)/community/survey/actions";
import {
  SURVEYS,
  SURVEY_INTRO,
  choicesOf,
  questionNumbers,
  type Question,
  type SurveyKey,
} from "@/config/survey";
import {
  isVisible,
  type Answers,
  type ChoiceAnswer,
} from "@/lib/survey/answers";
import styles from "./SurveyForm.module.scss";

export default function SurveyForm({ survey: key }: { survey: SurveyKey }) {
  const { questions } = SURVEYS[key];
  const numbers = questionNumbers(questions);

  const [answers, setAnswers] = useState<Answers>({});
  const [website, setWebsite] = useState(""); // 스팸 방지용 숨은 칸
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const setAnswer = (id: string, value: string | ChoiceAnswer) =>
    setAnswers((current) => ({ ...current, [id]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    startTransition(async () => {
      const res = await submitSurvey(key, answers, {
        website,
        elapsed: Date.now() - startedAt.current,
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  if (done) {
    return (
      <div className={styles.done} role="status">
        <p className={styles.doneTitle}>설문에 응해주셔서 감사합니다!</p>
        <p>보내주신 의견은 더 나은 국방컨벤션을 만드는 데 소중히 쓰겠습니다.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.intro}>
        <p className={styles.introTitle}>{SURVEY_INTRO.title}</p>
        <p className={styles.privacy}>{SURVEY_INTRO.privacy}</p>
      </div>

      {questions.map((q) =>
        isVisible(q, answers) ? (
          <QuestionField
            key={q.id}
            number={numbers[q.id]}
            question={q}
            value={answers[q.id]}
            onChange={(value) => setAnswer(q.id, value)}
          />
        ) : null,
      )}

      {/* 사람에게는 보이지 않는 칸: 자동 프로그램만 채움 */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          홈페이지
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.submitArea}>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "제출 중…" : "제출하기"}
        </button>
      </div>
    </form>
  );
}

function QuestionField({
  number,
  question: q,
  value,
  onChange,
}: {
  number: string;
  question: Question;
  value: string | ChoiceAnswer | undefined;
  onChange: (value: string | ChoiceAnswer) => void;
}) {
  const required = (q.kind === "choice" || q.kind === "rating") && q.required;
  const title = (
    <>
      <span className={styles.num}>{number}.</span> {q.title}
      {required && <span className={styles.required}> *</span>}
      {q.kind === "text" && q.hint && (
        <span className={styles.hint}>({q.hint})</span>
      )}
    </>
  );

  if (q.kind === "text" || q.kind === "textarea") {
    const text = typeof value === "string" ? value : "";
    return (
      <section className={styles.question}>
        <label className={styles.title} htmlFor={`q-${q.id}`}>
          {title}
        </label>
        {q.kind === "text" ? (
          <input
            id={`q-${q.id}`}
            className={styles.input}
            value={text}
            maxLength={q.maxLength}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <textarea
            id={`q-${q.id}`}
            className={styles.textarea}
            rows={5}
            value={text}
            maxLength={q.maxLength}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </section>
    );
  }

  const picked = typeof value === "object" ? value : undefined;
  const choices = choicesOf(q);

  return (
    <fieldset className={styles.question}>
      <legend className={styles.title}>{title}</legend>
      <ul className={q.kind === "rating" ? styles.rating : styles.choices}>
        {choices.map((c) => {
          const checked = picked?.value === c.value;
          return (
            <li key={c.value}>
              <label
                className={`${styles.choice} ${checked ? styles.checked : ""}`}
              >
                <input
                  type="radio"
                  name={q.id}
                  value={c.value}
                  checked={checked}
                  required={required}
                  onChange={() => onChange({ value: c.value })}
                />
                {c.label}
              </label>
              {c.etc && checked && (
                <input
                  className={styles.etc}
                  value={picked?.etc ?? ""}
                  maxLength={100}
                  placeholder="직접 입력"
                  aria-label={`${c.label} 직접 입력`}
                  autoFocus
                  onChange={(e) =>
                    onChange({ value: c.value, etc: e.target.value })
                  }
                />
              )}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
