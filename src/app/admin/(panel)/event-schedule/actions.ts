"use server";

import { updateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/dal";
import { isDateKey } from "@/lib/schedule/calendar";
import { SCHEDULES_TAG } from "@/lib/schedule/events";

type Result = { ok: true } | { ok: false; error: string };

const MAX_LENGTH = 1000;

/** 스케줄 저장 (없으면 추가, 있으면 수정) */
export async function saveSchedule(
  date: string,
  content: string,
): Promise<Result> {
  await requireAdmin();

  if (!isDateKey(date)) return { ok: false, error: "잘못된 날짜입니다." };

  const text = String(content ?? "").trim();
  if (!text) return { ok: false, error: "일정 내용을 입력해 주세요." };
  if (text.length > MAX_LENGTH) {
    return {
      ok: false,
      error: `일정은 ${MAX_LENGTH}자까지 입력할 수 있습니다.`,
    };
  }

  await prisma.schedule.upsert({
    where: { date },
    create: { date, content: text },
    update: { content: text },
  });

  updateTag(SCHEDULES_TAG);
  return { ok: true };
}

/** 스케줄 삭제 */
export async function deleteSchedule(date: string): Promise<Result> {
  await requireAdmin();

  if (!isDateKey(date)) return { ok: false, error: "잘못된 날짜입니다." };

  await prisma.schedule.deleteMany({ where: { date } });

  updateTag(SCHEDULES_TAG);
  return { ok: true };
}
