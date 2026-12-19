import { choicesOf, questionNumbers, type Question } from "@/config/survey";

// 선택형 답: 고른 선택지 value + (기타 선택 시) 직접 입력
export type ChoiceAnswer = { value: string; etc?: string };
// { 문항id: 글 | 선택형 답 }
export type Answers = Record<string, string | ChoiceAnswer>;

const ETC_MAX = 100;

/** 조건부 문항이 지금 보여야 하는지 */
export function isVisible(question: Question, answers: Answers) {
  if (question.kind !== "choice" || !question.showIf) return true;
  const parent = answers[question.showIf.question];
  return (
    typeof parent === "object" && question.showIf.values.includes(parent.value)
  );
}

/** 보낸 답을 문항 정의에 맞춰 검사하고, 정해진 모양으로만 다시 만듦 */
export function validateAnswers(
  questions: Question[],
  raw: unknown,
): { ok: true; answers: Answers } | { ok: false; error: string } {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  const numbers = questionNumbers(questions);
  const answers: Answers = {};

  for (const q of questions) {
    if (!isVisible(q, answers)) continue; // 숨은 문항의 답은 버림
    const value = input[q.id];

    if (q.kind === "text" || q.kind === "textarea") {
      const text = typeof value === "string" ? value.trim() : "";
      if (text.length > q.maxLength) {
        return {
          ok: false,
          error: `${numbers[q.id]}번은 ${q.maxLength}자까지 입력할 수 있습니다.`,
        };
      }
      if (text) answers[q.id] = text;
      continue;
    }

    const picked = value as Partial<ChoiceAnswer> | undefined;
    const choice = choicesOf(q).find((c) => c.value === picked?.value);
    if (!choice) {
      if (q.required)
        return { ok: false, error: `${numbers[q.id]}번 문항을 선택해 주세요.` };
      continue;
    }

    const etc =
      typeof picked?.etc === "string"
        ? picked.etc.trim().slice(0, ETC_MAX)
        : "";
    answers[q.id] =
      choice.etc && etc
        ? { value: choice.value, etc }
        : { value: choice.value };
  }

  return { ok: true, answers };
}
