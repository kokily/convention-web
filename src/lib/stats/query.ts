import "server-only";
import { prisma } from "@/lib/db";
import { daysBetween, type Period } from "./period";

export type DailyRow = { day: string; visitors: number; views: number };
export type RankRow = { key: string; count: number };

/** 날짜별 방문자 수(하루 단위 중복 제외)·페이지뷰 */
export async function getDaily(period: Period): Promise<DailyRow[]> {
  const rows = await prisma.$queryRaw<
    { day: string; visitors: bigint; views: bigint }[]
  >`
    SELECT day, COUNT(DISTINCT visitor) AS visitors, COUNT(*) AS views
    FROM page_views
    WHERE day >= ${period.from} AND day <= ${period.to}
    GROUP BY day`;
  const map = new Map(rows.map((r) => [r.day, r]));

  // 기록이 없는 날도 0으로 채움
  return daysBetween(period).map((day) => ({
    day,
    visitors: Number(map.get(day)?.visitors ?? 0),
    views: Number(map.get(day)?.views ?? 0),
  }));
}

type RankField = "path" | "source" | "keyword" | "device";

/** 많이 본 페이지·유입 경로·검색어·기기 순위 (방문자 기준) */
async function rank(
  field: RankField,
  period: Period,
  limit: number,
): Promise<RankRow[]> {
  const where = { day: { gte: period.from, lte: period.to } };
  const rows = await prisma.pageView.groupBy({
    by: [field],
    where: field === "keyword" ? { ...where, keyword: { not: "" } } : where,
    _count: { _all: true },
    orderBy: { _count: { [field]: "desc" } },
    take: limit,
  });
  return rows.map((row) => ({ key: row[field], count: row._count._all }));
}

/** 기간 통계 전체 */
export async function getStats(period: Period) {
  const [daily, pages, sources, keywords, devices] = await Promise.all([
    getDaily(period),
    rank("path", period, 15),
    rank("source", period, 15),
    rank("keyword", period, 20),
    rank("device", period, 2),
  ]);

  const totals = daily.reduce(
    (sum, row) => ({
      visitors: sum.visitors + row.visitors,
      views: sum.views + row.views,
    }),
    { visitors: 0, views: 0 },
  );
  return { daily, totals, pages, sources, keywords, devices };
}
