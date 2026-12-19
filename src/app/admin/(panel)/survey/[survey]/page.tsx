import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SurveyAdminHeader from "@/components/survey/SurveyAdminHeader/SurveyAdminHeader";
import SurveyStats from "@/components/survey/SurveyStats/SurveyStats";
import { SURVEYS, isSurveyKey } from "@/config/survey";
import { requireAdmin } from "@/lib/auth/dal";
import { getSurveyStats } from "@/lib/survey/query";

export async function generateMetadata({
  params,
}: PageProps<"/admin/survey/[survey]">): Promise<Metadata> {
  const { survey } = await params;
  return {
    title: isSurveyKey(survey) ? `${SURVEYS[survey].label} 통계` : "설문조사",
  };
}

export default async function AdminSurveyStatsPage({
  params,
}: PageProps<"/admin/survey/[survey]">) {
  await requireAdmin();
  const { survey } = await params;
  if (!isSurveyKey(survey)) notFound();

  const config = SURVEYS[survey];
  const { total, stats } = await getSurveyStats(config.type, config.questions);

  return (
    <>
      <SurveyAdminHeader survey={survey} current="stats" />
      <SurveyStats total={total} stats={stats} />
    </>
  );
}
