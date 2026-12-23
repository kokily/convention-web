import { isDateKey } from "@/lib/schedule/calendar";

export type Period = { from: string; to: string };

const MAX_DAYS = 366;

/** "YYYY-MM-DD"에서 days일 뒤 (음수면 앞) */
export function addDays(date: string, days: number) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** from부터 to까지 날짜 목록 */
export function daysBetween({ from, to }: Period) {
  const days: string[] = [];
  for (
    let day = from;
    day <= to && days.length <= MAX_DAYS;
    day = addDays(day, 1)
  ) {
    days.push(day);
  }
  return days;
}

/** 빠른 선택 버튼 */
export function presets(today: string): { label: string; period: Period }[] {
  const month = today.slice(0, 7);
  const lastMonthEnd = addDays(`${month}-01`, -1);
  return [
    { label: "최근 7일", period: { from: addDays(today, -6), to: today } },
    { label: "최근 30일", period: { from: addDays(today, -29), to: today } },
    { label: "이번 달", period: { from: `${month}-01`, to: today } },
    {
      label: "지난 달",
      period: { from: `${lastMonthEnd.slice(0, 7)}-01`, to: lastMonthEnd },
    },
  ];
}

/** ?from=&to= 검증. 없거나 잘못되면 최근 7일, 최대 1년 */
export function parsePeriod(
  raw: Record<string, string | string[] | undefined>,
  today: string,
): Period {
  const from =
    typeof raw.from === "string" && isDateKey(raw.from) ? raw.from : "";
  const to = typeof raw.to === "string" && isDateKey(raw.to) ? raw.to : "";
  if (!from || !to || from > to) return presets(today)[0].period;
  // 너무 길면 끝 날짜 기준으로 최근 1년만
  const earliest = addDays(to, -(MAX_DAYS - 1));
  return { from: from > earliest ? from : earliest, to };
}
