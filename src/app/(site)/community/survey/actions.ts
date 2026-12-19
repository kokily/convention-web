"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import { SURVEYS, type SurveyKey } from "@/config/survey";
import { validateAnswers } from "@/lib/survey/answers";
import { isRateLimited } from "@/lib/survey/rate-limit";

type Result = { ok: true } | { ok: false; error: string };

const MIN_SECONDS = 5; // 이보다 빨리 제출하면 자동 프로그램으로 봄

/** 설문 제출 (로그인 없이 누구나) */
export async function submitSurvey(
  key: SurveyKey,
  rawAnswers: unknown,
  check: { website: string; elapsed: number },
): Promise<Result> {
  if (!Object.hasOwn(SURVEYS, key))
    return { ok: false, error: "잘못된 설문입니다." };
  const survey = SURVEYS[key];

  // 스팸 방지: 사람에게는 안 보이는 칸이 채워졌거나, 너무 빨리 제출된 경우
  if (check?.website || !(check?.elapsed >= MIN_SECONDS * 1000)) {
    return {
      ok: false,
      error: "제출할 수 없습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  // 답을 먼저 검사 (빠뜨린 문항을 고쳐 다시 내는 것은 횟수에 넣지 않음)
  const result = validateAnswers(survey.questions, rawAnswers);
  if (!result.ok) return result;

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0].trim() ??
    requestHeaders.get("x-real-ip") ??
    "unknown";
  if (isRateLimited(ip)) {
    return { ok: false, error: "잠시 후 다시 제출해 주세요." };
  }

  await prisma.surveyResponse.create({
    data: { type: survey.type, answers: result.answers },
  });
  return { ok: true };
}
