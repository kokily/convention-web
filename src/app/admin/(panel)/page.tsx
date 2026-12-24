import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import DashPanel from "@/components/admin/DashPanel/DashPanel";
import { SLOT_LABEL } from "@/config/schedule";
import { requireAdmin } from "@/lib/auth/dal";
import { formatDate } from "@/lib/board/format";
import { getDashboard } from "@/lib/dashboard/query";
import { todayKST } from "@/lib/schedule/calendar";
import { addDays } from "@/lib/stats/period";
import { getDaily } from "@/lib/stats/query";
import { formatDateTime } from "@/lib/survey/format";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "대시보드",
};

const WEEKDAY = "일월화수목금토";

/** "2026-12-26" → { text: "12.26 (토)", short: "26(토)", weekday: 6 } */
function shortDay(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return {
    text: `${m}.${d} (${WEEKDAY[weekday]})`,
    short: `${d}(${WEEKDAY[weekday]})`,
    weekday,
  };
}

export default async function AdminDashboardPage() {
  const admin = await requireAdmin();

  await connection();

  const today = todayKST();
  const [daily, { upcoming, surveys, contents, displays }] = await Promise.all([
    getDaily({ from: addDays(today, -6), to: today }),
    getDashboard(today),
  ]);

  const todayRow = daily[daily.length - 1];
  const yesterday = daily[daily.length - 2];
  const weekVisitors = daily.reduce((sum, row) => sum + row.visitors, 0);
  const maxVisitors = Math.max(1, ...daily.map((row) => row.visitors));

  const dayClass = (weekday: number) =>
    weekday === 0 ? styles.sun : weekday === 6 ? styles.sat : "";

  // 확인이 필요한 것: 곧 게시가 끝나는 팝업
  const alerts = displays.endingPopups.map((popup) => ({
    key: popup.id,
    href: `/admin/popup/${popup.id}/edit`,
    text: `팝업 "${popup.title}" 게시가 ${popup.endDate === today ? "오늘" : shortDay(popup.endDate).text} 끝납니다.`,
  }));

  return (
    <>
      <h1 className={styles.title}>대시보드</h1>
      <p className={styles.welcome}>
        <strong>{admin.username}</strong>님, 환영합니다.
      </p>

      {alerts.length > 0 && (
        <ul className={styles.alerts}>
          {alerts.map((alert) => (
            <li key={alert.key}>
              <Link href={alert.href}>{alert.text}</Link>
            </li>
          ))}
        </ul>
      )}

      {/* 방문자 */}
      <div className={styles.visits}>
        <div className={styles.visit}>
          <p>오늘 방문자</p>
          <strong>{todayRow.visitors.toLocaleString()}</strong>
          <span>페이지뷰 {todayRow.views.toLocaleString()}</span>
        </div>

        <div className={styles.visit}>
          <p>어제 방문자</p>
          <strong>{yesterday.visitors.toLocaleString()}</strong>
          <span>페이지뷰 {yesterday.views.toLocaleString()}</span>
        </div>

        <Link href="/admin/stats" className={styles.week}>
          <p>
            최근 7일 방문자 <b>{weekVisitors.toLocaleString()}</b>
            <span>자세히 보기 →</span>
          </p>
          <ul className={styles.chart}>
            {daily.map((row) => {
              const { text, short, weekday } = shortDay(row.day);
              return (
                <li key={row.day} title={`${text} 방문자 ${row.visitors}`}>
                  <em>{row.visitors}</em>
                  <span
                    className={styles.bar}
                    style={{ height: `${(row.visitors / maxVisitors) * 100}%` }}
                  />
                  <small className={dayClass(weekday)}>{short}</small>
                </li>
              );
            })}
          </ul>
        </Link>
      </div>

      <div className={styles.grid}>
        {/* 스케줄 */}
        <DashPanel
          title="이번 주 스케줄"
          more={{ href: "/admin/event-schedule", label: "스케줄" }}
        >
          {upcoming.schedules.length === 0 ? (
            <p className={styles.empty}>7일 안에 등록된 스케줄이 없습니다.</p>
          ) : (
            <ul className={styles.list}>
              {upcoming.schedules.map((item) => {
                const { text, weekday } = shortDay(item.date);
                return (
                  <li key={item.date} className={styles.scheduleRow}>
                    <span className={`${styles.day} ${dayClass(weekday)}`}>
                      {item.date === today ? "오늘" : text}
                    </span>
                    <p className={styles.content}>{item.content}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </DashPanel>

        {/* 웨딩 잔여타임 */}
        <DashPanel
          title="2주간 웨딩 잔여타임"
          more={{ href: "/admin/schedule", label: "웨딩잔여타임" }}
        >
          {upcoming.slotDays.length === 0 ? (
            <p className={styles.empty}>2주 안에 등록된 타임이 없습니다.</p>
          ) : (
            <ul className={styles.list}>
              {upcoming.slotDays.map(({ date, slots }) => {
                const { text, weekday } = shortDay(date);
                return (
                  <li key={date} className={styles.slotRow}>
                    <span className={`${styles.day} ${dayClass(weekday)}`}>
                      {text}
                    </span>
                    <span className={styles.slots}>
                      {slots.map((slot) => (
                        <span
                          key={slot.time}
                          className={
                            slot.status === "AVAILABLE"
                              ? styles.available
                              : styles.booked
                          }
                          title={SLOT_LABEL[slot.status]}
                        >
                          {slot.time}
                        </span>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          <p className={styles.legend}>
            <span className={styles.available}>예약가능</span>
            <span className={styles.booked}>예약완료</span>
          </p>
        </DashPanel>

        {/* 설문 */}
        <DashPanel title="설문 응답">
          <div className={styles.counts}>
            {surveys.monthCounts.map((item) => (
              <Link key={item.key} href={`/admin/survey/${item.key}/responses`}>
                <span>{item.label} 설문 · 이번 달</span>
                <strong>{item.count.toLocaleString()}</strong>
              </Link>
            ))}
          </div>
          {surveys.recent.length === 0 ? (
            <p className={styles.empty}>아직 응답이 없습니다.</p>
          ) : (
            <ul className={styles.list}>
              {surveys.recent.map((row) => (
                <li key={row.id} className={styles.linkRow}>
                  <span className={styles.tag}>{row.label}</span>
                  <Link
                    href={`/admin/survey/${row.key}/responses/${row.id}`}
                    className={styles.ellipsis}
                  >
                    {row.summary || "(요약 없음)"}
                  </Link>
                  <time className={styles.date}>
                    {formatDateTime(row.createdAt).slice(5)}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </DashPanel>

        {/* 게시판 */}
        <DashPanel title="최근 게시글">
          {contents.posts.length === 0 ? (
            <p className={styles.empty}>등록된 글이 없습니다.</p>
          ) : (
            <ul className={styles.list}>
              {contents.posts.map((post) => (
                <li key={post.id} className={styles.linkRow}>
                  <span className={styles.tag}>{post.label}</span>
                  <Link
                    href={`/admin/board/${post.key}/${post.id}/edit`}
                    className={styles.ellipsis}
                  >
                    {post.title}
                  </Link>
                  <span className={styles.date}>
                    조회 {post.views.toLocaleString()} ·{" "}
                    {formatDate(post.createdAt).slice(5)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </DashPanel>

        {/* 유실물 */}
        <DashPanel
          title="최근 유실물"
          more={{ href: "/admin/lost", label: "유실물" }}
        >
          {contents.lostItems.length === 0 ? (
            <p className={styles.empty}>등록된 유실물이 없습니다.</p>
          ) : (
            <ul className={styles.list}>
              {contents.lostItems.map((item) => (
                <li key={item.id} className={styles.linkRow}>
                  <span className={styles.ellipsis}>
                    <strong>{item.name}</strong> · {item.place}
                  </span>
                  <span className={styles.date}>
                    {shortDay(item.foundDate).text} 습득
                  </span>
                </li>
              ))}
            </ul>
          )}
        </DashPanel>

        {/* 팝업·배너 */}
        <DashPanel title="팝업 · 배너">
          <div className={styles.counts}>
            <Link href="/admin/popup">
              <span>게시 중인 팝업</span>
              <strong>{displays.showingPopups}</strong>
              {displays.scheduledPopups > 0 && (
                <small>예정 {displays.scheduledPopups}</small>
              )}
            </Link>
            <Link href="/admin/banner">
              <span>게시 중인 배너</span>
              <strong>{displays.activeBanners}</strong>
              {displays.activeBanners === 0 && <small>기본 이미지</small>}
            </Link>
          </div>
          {displays.endingPopups.length > 0 ? (
            <p className={styles.warn}>
              3일 안에 게시가 끝나는 팝업이 {displays.endingPopups.length}개
              있습니다.
            </p>
          ) : (
            <p className={styles.empty}>곧 끝나는 팝업이 없습니다.</p>
          )}
        </DashPanel>
      </div>
    </>
  );
}
