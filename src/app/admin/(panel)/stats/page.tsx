import type { Metadata } from "next";
import styles from "./page.module.scss";
import { addDays, parsePeriod, presets } from "@/lib/stats/period";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import { connection } from "next/server";
import { todayKST } from "@/lib/schedule/calendar";
import { getDaily, getStats } from "@/lib/stats/query";
import StatsBars from "@/components/stats/StatsBars/StatsBars";
import RankTable from "@/components/stats/RankTable/RankTable";
import { pageLabel, SOURCE_LABEL } from "@/config/stats";

export const metadata: Metadata = {
  title: "방문자 통계",
};

export default async function AdminStatsPage({
  searchParams,
}: PageProps<"/admin/stats">) {
  await requireAdmin();

  const query = await searchParams;

  await connection();

  const today = todayKST();
  const period = parsePeriod(query, today);

  const [stats, recent] = await Promise.all([
    getStats(period),
    getDaily({ from: addDays(today, -1), to: today }),
  ]);

  const [yesterday, todayRow] = recent;
  const { totals } = stats;

  return (
    <>
      <h1 className={styles.title}>방문자 통계</h1>

      <div className={styles.cards}>
        <Card
          label="오늘"
          visitors={todayRow.visitors}
          views={todayRow.views}
        />
        <Card
          label="어제"
          visitors={yesterday.visitors}
          views={yesterday.views}
        />
        <Card
          label={`선택 기간 (${period.from} ~ ${period.to})`}
          visitors={totals.visitors}
          views={totals.views}
          wide
        />
      </div>

      <div className={styles.filter}>
        <div className={styles.presets}>
          {presets(today).map(({ label, period: p }) => (
            <Link
              key={label}
              href={`/admin/stats?from=${p.from}&to=${p.to}`}
              className={
                p.from === period.from && p.to === period.to
                  ? styles.active
                  : ""
              }
            >
              {label}
            </Link>
          ))}
        </div>

        <form className={styles.range}>
          <input
            type="date"
            name="from"
            defaultValue={period.from}
            aria-label="시작일"
            max={today}
          />
          ~
          <input
            type="date"
            name="to"
            defaultValue={period.to}
            aria-label="종료일"
            max={today}
          />
          <button type="submit">조회</button>
        </form>
      </div>

      <section className={styles.section}>
        <h2 className={styles.subTitle}>날짜별 방문자 / 페이지뷰</h2>
        <StatsBars rows={stats.daily} />
      </section>

      <div className={styles.grid}>
        <RankTable
          title="많이 본 페이지"
          total={totals.views}
          rows={stats.pages.map((row) => ({
            key: row.key,
            label: pageLabel(row.key) || row.key,
            sub: pageLabel(row.key) ? row.key : undefined,
            count: row.count,
          }))}
        />
        <RankTable
          title="유입 경로"
          total={totals.views}
          rows={stats.sources.map((row) => ({
            key: row.key || "direct",
            label: SOURCE_LABEL[row.key] ?? row.key,
            count: row.count,
          }))}
          note="사이트 안에서 이동한 페이지는 '직접 방문'으로 셉니다."
        />
        <RankTable
          title="검색어"
          total={totals.views}
          rows={stats.keywords.map((row) => ({
            key: row.key,
            label: row.key,
            count: row.count,
          }))}
          empty="알려진 검색어가 없습니다."
          note="네이버·다음 등이 검색어를 알려준 경우만 집계됩니다. (구글은 대부분 알려주지 않음)"
        />
        <RankTable
          title="기기"
          total={totals.views}
          rows={stats.devices.map((row) => ({
            key: row.key,
            label: row.key === "mobile" ? "모바일" : "PC",
            count: row.count,
          }))}
        />
      </div>

      <p className={styles.help}>
        방문자는 같은 날 같은 기기(IP·브라우저)를 한 명으로 셉니다. 관리자로
        로그인한 상태에서 본 화면과 검색엔진 수집 프로그램은 세지 않습니다.
      </p>
    </>
  );
}

function Card({
  label,
  visitors,
  views,
  wide,
}: {
  label: string;
  visitors: number;
  views: number;
  wide?: boolean;
}) {
  return (
    <div className={`${styles.card} ${wide ? styles.wide : ""}`}>
      <p className={styles.cardLabel}>{label}</p>
      <p className={styles.cardValue}>
        <strong>{visitors.toLocaleString()}</strong>명
        <span>페이지뷰 {views.toLocaleString()}</span>
      </p>
    </div>
  );
}
