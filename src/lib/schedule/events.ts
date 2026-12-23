import "server-only";
import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db";

export const SCHEDULES_TAG = "schedules";

// 해당 월("YYYY-MM")의 스케줄
export async function getSchedules(
  month: string,
): Promise<Record<string, string>> {
  "use cache";
  cacheTag(SCHEDULES_TAG);

  const rows = await prisma.schedule.findMany({
    where: { date: { startsWith: `${month}-` } },
    select: { date: true, content: true },
  });

  return Object.fromEntries(rows.map((row) => [row.date, row.content]));
}
