import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { SURVEYS } from "@/config/survey";
import { Metadata } from "next";
import styles from "../page.module.scss";
import SurveyForm from "@/components/survey/SurveyForm/SurveyForm";

const survey = SURVEYS.banquet;

export const metadata: Metadata = {
  title: survey.label,
  description: survey.description,
  alternates: { canonical: survey.path },
};

export default function BanquetSurveyPage() {
  return (
    <main>
      <SubHeader section="community" current={survey.path} />
      <div className={styles.inner}>
        <SurveyForm survey="banquet" />
      </div>
    </main>
  );
}
