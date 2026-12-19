import "server-only";
import type { SurveyType } from "@/generated/prisma/enums";
import { prisma } from "@/lib/db";
import { SURVEY_PAGE_SIZE, choicesOf, type Question } from "@/config/survey";

/** 응답 목록 (최신순) */
export async function listResponses(type: SurveyType, pageParam: number) {
  const where = { type };
  const total = await prisma.surveyResponse.count({ where });
  const lastPage = Math.max(1, Math.ceil(total / SURVEY_PAGE_SIZE));
  const page = Math.min(pageParam, lastPage);

  const rows = await prisma.surveyResponse.findMany({
    where,
    orderBy: { id: "desc" },
    take: SURVEY_PAGE_SIZE,
    skip: (page - 1) * SURVEY_PAGE_SIZE,
  });

  return { rows, total, page, lastPage };
}

/** 응답 하나 (다른 설문의 응답이면 null) */
export function getResponse(type: SurveyType, id: number) {
  return prisma.surveyResponse.findFirst({ where: { id, type } });
}

export type ChoiceStat = {
  value: string;
  label: string;
  count: number;
  etcs: string[]; // 기타 직접 입력
};

export type QuestionStat =
  | {
      question: Question;
      kind: "choice";
      answered: number;
      choices: ChoiceStat[];
      average: number | null;
    }
  | { question: Question; kind: "text"; answered: number; texts: string[] };

const TEXT_LIMIT = 30; // 통계 화면에서 보여줄 주관식 답 개수 (최신순)

/** 문항별 통계: 선택지별 응답 수, 만족도 평균, 주관식 최근 답 */
export async function getSurveyStats(type: SurveyType, questions: Question[]) {
  const rows = await prisma.surveyResponse.findMany({
    where: { type },
    select: { answers: true },
    orderBy: { id: "desc" },
  });
  const answersList = rows.map(
    (r) => (r.answers ?? {}) as Record<string, unknown>,
  );

  const stats: QuestionStat[] = questions.map((q) => {
    if (q.kind === "text" || q.kind === "textarea") {
      const texts = answersList
        .map((a) => a[q.id])
        .filter((v): v is string => typeof v === "string" && v.length > 0);
      return {
        question: q,
        kind: "text",
        answered: texts.length,
        texts: texts.slice(0, TEXT_LIMIT),
      };
    }

    const choices: ChoiceStat[] = choicesOf(q).map((c) => ({
      value: c.value,
      label: c.label,
      count: 0,
      etcs: [],
    }));
    let answered = 0;
    let sum = 0;

    for (const a of answersList) {
      const answer = a[q.id] as { value?: unknown; etc?: unknown } | undefined;
      const choice = choices.find((c) => c.value === answer?.value);
      if (!choice) continue;
      choice.count += 1;
      answered += 1;
      sum += Number(choice.value);
      if (typeof answer?.etc === "string" && answer.etc)
        choice.etcs.push(answer.etc);
    }

    const average =
      q.kind === "rating" && answered > 0
        ? Math.round((sum / answered) * 100) / 100
        : null;
    return { question: q, kind: "choice", answered, choices, average };
  });

  return { total: rows.length, stats };
}
