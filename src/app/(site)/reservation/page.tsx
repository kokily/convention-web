import type { Metadata } from "next";
import Link from "next/link";
import ContactBox from "@/components/sub/ContactBox/ContactBox";
import Notes from "@/components/sub/Notes/Notes";
import Section from "@/components/sub/Section/Section";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { HOURS, HOURS_NOTES } from "@/config/location";
import { CHANGE_NOTES, RESERVATION_STEPS } from "@/config/reservation";
import content from "@/styles/content.module.scss";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "웨딩예약",
  description:
    "국방컨벤션 웨딩 예약 안내 - 매월 1일 오전 9시 전화 선착순 접수, 예약 일정 변경 기준, 상담 운영시간과 문의 방법을 확인하세요.",
  alternates: { canonical: "/reservation" },
};

export default function ReservationPage() {
  return (
    <main>
      <SubHeader section="reservation" current="/reservation" />

      <div className={styles.inner}>
        <Section title="예약 접수 안내">
          <ol className={styles.steps}>
            {RESERVATION_STEPS.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.num}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <strong className={styles.title}>{step.title}</strong>
                <p className={styles.desc}>{step.desc}</p>
              </li>
            ))}
          </ol>
          <Link href="/wedding" className={styles.more}>
            이용대상 · 증빙서류 · 환불 기준 자세히 보기 →
          </Link>
        </Section>

        <Section title="예약 일정 변경 안내">
          <Notes items={CHANGE_NOTES} />
        </Section>

        <Section title="상담 운영시간">
          <div className={content.tableWrap}>
            <table className={`${content.table} ${content.side}`}>
              <caption className="sr-only">상담 운영시간</caption>
              <tbody>
                {HOURS.map((item) => (
                  <tr key={item.label}>
                    <th scope="row">{item.label}</th>
                    <td>{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Notes items={HOURS_NOTES} />

          <ContactBox
            title="예약 상담"
            text="잔여타임을 먼저 확인하신 뒤 전화 또는 카카오톡으로 문의해 주세요."
            withSchedule
          />
        </Section>
      </div>
    </main>
  );
}
