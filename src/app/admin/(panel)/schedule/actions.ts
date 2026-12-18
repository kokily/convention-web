"use server";

import { updateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/dal";
import { SLOT_LABEL, SLOT_TIMES, type Slot } from "@/config/schedule";
import { isDateKey } from "@/lib/schedule/calendar";
import { WEDDING_SLOTS_TAG } from "@/lib/schedule/query";

type Result = { ok: true } | { ok: false; error: string };

/** 날짜 하나의 회차를 통째로 저장 (빈 배열이면 그 날짜 비우기) */
export async function saveWeddingSlots(
  date: string,
  slots: Slot[],
): Promise<Result> {
  await requireAdmin();

  if (!isDateKey(date)) {
    return { ok: false, error: "잘못된 날짜입니다." };
  }

  const times = new Set<string>();
  for (const slot of slots) {
    if (!SLOT_TIMES.includes(slot.time) || !(slot.status in SLOT_LABEL)) {
      return { ok: false, error: "잘못된 회차 정보입니다." };
    }
    if (times.has(slot.time)) {
      return { ok: false, error: "같은 시간이 두 번 들어있습니다." };
    }
    times.add(slot.time);
  }

  await prisma.$transaction([
    prisma.weddingSlot.deleteMany({ where: { date } }),
    prisma.weddingSlot.createMany({
      data: slots.map(({ time, status }) => ({ date, time, status })),
    }),
  ]);

  updateTag(WEDDING_SLOTS_TAG);
  return { ok: true };
}
