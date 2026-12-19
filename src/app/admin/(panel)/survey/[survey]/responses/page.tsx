import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteButton from "@/components/admin/DeleteButton/DeleteButton";
import Pagination from "@/components/board/Pagination/Pagination";
import SurveyAdminHeader from "@/components/survey/SurveyAdminHeader/SurveyAdminHeader";
import { SURVEYS, SURVEY_PAGE_SIZE, isSurveyKey } from "@/config/survey";
import { requireAdmin } from "@/lib/auth/dal";
import { listQuery, parseListParams } from "@/lib/board/params";
import { answerText, formatDateTime } from "@/lib/survey/format";
import { listResponses } from "@/lib/survey/query";
import { deleteResponse } from "../../actions";
import styles from "./page.module.scss";

export async function generateMetadata({
  params,
}: PageProps<"/admin/survey/[survey]/responses">): Promise<Metadata> {
  const { survey } = await params;
  return {
    title: isSurveyKey(survey) ? `${SURVEYS[survey].label} 응답` : "설문조사",
  };
}

export default async function AdminSurveyResponsesPage({
  params,
  searchParams,
}: PageProps<"/admin/survey/[survey]/responses">) {
  await requireAdmin();
  const { survey } = await params;
  if (!isSurveyKey(survey)) notFound();

  const config = SURVEYS[survey];
  const { page: pageParam } = parseListParams(await searchParams);
  const { rows, total, page, lastPage } = await listResponses(
    config.type,
    pageParam,
  );
  const base = `/admin/survey/${survey}/responses`;
  // 목록 요약: 첫 두 문항 (웨딩: 날짜·신분 / 연회: 행사·신분)
  const [first, second] = config.questions;

  return (
    <>
      <SurveyAdminHeader survey={survey} current="responses" />

      <p className={styles.count}>
        전체 <strong>{total.toLocaleString()}</strong>건
      </p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.num}>번호</th>
            <th className={styles.date}>제출일시</th>
            <th>요약</th>
            <th className={styles.manage}>관리</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const answers = (row.answers ?? {}) as Record<string, unknown>;
            const summary = [
              answerText(second, answers[second.id]),
              answerText(first, answers[first.id]),
            ]
              .filter(Boolean)
              .join(" · ");
            return (
              <tr key={row.id}>
                <td className={styles.num}>
                  {total - (page - 1) * SURVEY_PAGE_SIZE - i}
                </td>
                <td className={styles.date}>{formatDateTime(row.createdAt)}</td>
                <td className={styles.summary}>
                  <Link href={`${base}/${row.id}${listQuery({ page })}`}>
                    {summary || "(요약 없음)"}
                  </Link>
                </td>
                <td className={styles.manage}>
                  <DeleteButton
                    name={`${formatDateTime(row.createdAt)} 응답`}
                    action={deleteResponse.bind(null, survey, row.id, null)}
                  />
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className={styles.empty}>
                아직 제출된 응답이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <Pagination
        page={page}
        lastPage={lastPage}
        href={(n) => `${base}${listQuery({ page: n })}`}
      />
    </>
  );
}
