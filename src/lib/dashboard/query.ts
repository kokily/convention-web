import "server-only";
import { prisma } from "@/lib/db";
import { BOARDS, type BoardKey } from "@/config/board";
import { SURVEYS, type SurveyKey } from "@/config/survey";
import type { Slot } from "@/config/schedule";
import { popupStatus } from "@/lib/popup/status";
import { addDays } from "@/lib/stats/period";
import { answerText } from "@/lib/survey/format";

const ENDING_DAYS = 3; // 종료 임박으로 볼 팝업 (오늘 포함 며칠 안에 끝나는지)
const SURVEY_SHORT: Record<SurveyKey, string> = {
  wedding: "웨딩",
  banquet: "연회",
};

/** 다가오는 일정: 스케줄 7일, 웨딩 잔여타임 14일 */
async function getUpcoming(today: string) {
  const [schedules, slots] = await Promise.all([
    prisma.schedule.findMany({
      where: { date: { gte: today, lte: addDays(today, 6) } },
      orderBy: { date: "asc" },
    }),
    prisma.weddingSlot.findMany({
      where: { date: { gte: today, lte: addDays(today, 13) } },
      select: { date: true, time: true, status: true },
      orderBy: [{ date: "asc" }, { time: "asc" }],
    }),
  ]);

  const slotDays: { date: string; slots: Slot[] }[] = [];
  for (const { date, time, status } of slots) {
    const last = slotDays.at(-1);
    if (last?.date === date) last.slots.push({ time, status });
    else slotDays.push({ date, slots: [{ time, status }] });
  }

  return {
    schedules: schedules.map(({ date, content }) => ({ date, content })),
    slotDays,
  };
}

/** 설문: 이번 달 응답 수, 최근 응답 5건 */
async function getSurveys(today: string) {
  const monthStart = new Date(`${today.slice(0, 7)}-01T00:00:00+09:00`);
  const [counts, recent] = await Promise.all([
    prisma.surveyResponse.groupBy({
      by: ["type"],
      where: { createdAt: { gte: monthStart } },
      _count: { _all: true },
    }),
    prisma.surveyResponse.findMany({ orderBy: { id: "desc" }, take: 5 }),
  ]);

  const keys = Object.keys(SURVEYS) as SurveyKey[];
  const keyOf = (type: string) => keys.find((k) => SURVEYS[k].type === type);

  return {
    monthCounts: keys.map((key) => ({
      key,
      label: SURVEY_SHORT[key],
      count: counts.find((c) => c.type === SURVEYS[key].type)?._count._all ?? 0,
    })),
    recent: recent.flatMap((row) => {
      const key = keyOf(row.type);
      if (!key) return [];
      // 목록 요약과 같이 첫 두 문항 (웨딩: 날짜·신분 / 연회: 행사·신분)
      const [first, second] = SURVEYS[key].questions;
      const answers = (row.answers ?? {}) as Record<string, unknown>;
      const summary = [
        answerText(second, answers[second.id]),
        answerText(first, answers[first.id]),
      ]
        .filter(Boolean)
        .join(" · ");
      return [
        {
          id: row.id,
          key,
          label: SURVEY_SHORT[key],
          summary,
          createdAt: row.createdAt,
        },
      ];
    }),
  };
}

/** 게시판 최근 글 5개, 유실물 최근 5개 */
async function getContents() {
  const [posts, lostItems] = await Promise.all([
    prisma.post.findMany({
      select: {
        id: true,
        board: true,
        title: true,
        views: true,
        createdAt: true,
      },
      orderBy: { id: "desc" },
      take: 5,
    }),
    prisma.lostItem.findMany({
      select: { id: true, name: true, place: true, foundDate: true },
      orderBy: { id: "desc" },
      take: 5,
    }),
  ]);

  const keys = Object.keys(BOARDS) as BoardKey[];
  return {
    posts: posts.flatMap((post) => {
      const key = keys.find((k) => BOARDS[k].type === post.board);
      return key ? [{ ...post, key, label: BOARDS[key].label }] : [];
    }),
    lostItems,
  };
}

/** 팝업·배너 게시 현황 */
async function getDisplays(today: string) {
  const [popups, activeBanners] = await Promise.all([
    prisma.popup.findMany({
      where: { active: true, endDate: { gte: today } },
      select: {
        id: true,
        title: true,
        active: true,
        startDate: true,
        endDate: true,
      },
      orderBy: { endDate: "asc" },
    }),
    prisma.banner.count({ where: { active: true } }),
  ]);

  const showing = popups.filter((p) => popupStatus(p, today) === "showing");
  const endingLimit = addDays(today, ENDING_DAYS - 1);
  return {
    showingPopups: showing.length,
    scheduledPopups: popups.length - showing.length,
    endingPopups: showing
      .filter((p) => p.endDate <= endingLimit)
      .map(({ id, title, endDate }) => ({ id, title, endDate })),
    activeBanners,
  };
}

/** 대시보드에 보일 정보 전체 */
export async function getDashboard(today: string) {
  const [upcoming, surveys, contents, displays] = await Promise.all([
    getUpcoming(today),
    getSurveys(today),
    getContents(),
    getDisplays(today),
  ]);
  return { upcoming, surveys, contents, displays };
}
