import type { Metadata } from "next";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import SurveyForm from "@/components/survey/SurveyForm/SurveyForm";
import { SURVEYS } from "@/config/survey";
import styles from "../page.module.scss";

const survey = SURVEYS.wedding;

export const metadata: Metadata = {
  title: survey.label,
  description: survey.description,
  alternates: { canonical: survey.path },
};

export default function WeddingSurveyPage() {
  return (
    <main>
      <SubHeader section="community" current={survey.path} />
      <div className={styles.inner}>
        <SurveyForm survey="wedding" />
      </div>
    </main>
  );
}
