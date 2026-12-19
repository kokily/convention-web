import { choicesOf, type Question } from "@/config/survey";

/** 2026.12.19 18:56 (한국 시간) */
export function formatDateTime(date: Date) {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}.${get("month")}.${get("day")} ${get("hour")}:${get("minute")}`;
}

/** 저장된 답 → 화면에 보일 글 ("기타 (직접 입력)" 포함). 답이 없으면 "" */
export function answerText(question: Question, answer: unknown) {
  if (typeof answer === "string") return answer;
  if (!answer || typeof answer !== "object") return "";

  const { value, etc } = answer as { value?: unknown; etc?: unknown };
  const label = choicesOf(question).find((c) => c.value === value)?.label;
  if (!label) return "";
  return typeof etc === "string" && etc ? `${label} (${etc})` : label;
}
