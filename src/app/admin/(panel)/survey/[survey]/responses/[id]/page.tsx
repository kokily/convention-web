import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteButton from "@/components/admin/DeleteButton/DeleteButton";
import ResponseView from "@/components/survey/ResponseView/ResponseView";
import SurveyAdminHeader from "@/components/survey/SurveyAdminHeader/SurveyAdminHeader";
import { SURVEYS, isSurveyKey } from "@/config/survey";
import { requireAdmin } from "@/lib/auth/dal";
import { listQuery, parseId, parseListParams } from "@/lib/board/params";
import { formatDateTime } from "@/lib/survey/format";
import { getResponse } from "@/lib/survey/query";
import { deleteResponse } from "../../../actions";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "설문 응답",
};

export default async function AdminSurveyResponsePage({
  params,
  searchParams,
}: PageProps<"/admin/survey/[survey]/responses/[id]">) {
  await requireAdmin();
  const { survey, id: idParam } = await params;
  const id = parseId(idParam);
  if (!isSurveyKey(survey) || !id) notFound();

  const config = SURVEYS[survey];
  const response = await getResponse(config.type, id);
  if (!response) notFound();

  const { page } = parseListParams(await searchParams);
  const back = `/admin/survey/${survey}/responses${listQuery({ page })}`;
  const submittedAt = formatDateTime(response.createdAt);

  return (
    <>
      <SurveyAdminHeader survey={survey} current="responses" />

      <div className={styles.bar}>
        <p className={styles.date}>제출일시 {submittedAt}</p>
        <DeleteButton
          name={`${submittedAt} 응답`}
          action={deleteResponse.bind(null, survey, response.id, back)}
        />
      </div>

      <ResponseView
        questions={config.questions}
        answers={(response.answers ?? {}) as Record<string, unknown>}
      />

      <div className={styles.bottom}>
        <Link href={back} className={styles.list}>
          목록
        </Link>
      </div>
    </>
  );
}
