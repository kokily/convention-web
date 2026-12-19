"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/dal";
import { SURVEYS, isSurveyKey, type SurveyKey } from "@/config/survey";

/** 응답 삭제 (장난·중복 응답 정리). back이 있으면 삭제 후 그 주소로 이동 */
export async function deleteResponse(
  key: SurveyKey,
  id: number,
  back: string | null,
) {
  await requireAdmin();
  if (!isSurveyKey(key)) return;

  await prisma.surveyResponse.deleteMany({
    where: { id, type: SURVEYS[key].type },
  });

  // 관리자 설문 화면 안에서만 이동
  if (back?.startsWith(`/admin/survey/${key}/`)) redirect(back);
  refresh();
}
