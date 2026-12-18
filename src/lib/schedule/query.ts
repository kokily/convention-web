import "server-only";
import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import type { SlotMap } from "@/config/schedule";

export const WEDDING_SLOTS_TAG = "wedding-slots";

/** 해당 월("YYYY-MM")의 웨딩 잔여타임 */
export async function getWeddingSlots(month: string): Promise<SlotMap> {
  "use cache";
  cacheTag(WEDDING_SLOTS_TAG);

  const rows = await prisma.weddingSlot.findMany({
    where: { date: { startsWith: `${month}-` } },
    select: { date: true, time: true, status: true },
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });

  const map: SlotMap = {};
  for (const { date, time, status } of rows) {
    (map[date] ??= []).push({ time, status });
  }
  return map;
}
