import type { Metadata } from "next";
import Image from "next/image";
import Notes from "@/components/sub/Notes/Notes";
import Section from "@/components/sub/Section/Section";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import {
  DEPOSIT,
  DOCUMENTS,
  MEMBERSHIP,
  PARTNERS,
  PROCESS,
  REFUND,
  REFUND_LAW_URL,
  REFUND_NOTES,
  WEDDING_PARKING_NOTES,
  WEDDING_TIMES,
} from "@/config/wedding";
import content from "@/styles/content.module.scss";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "웨딩안내",
  description:
    "국방컨벤션 웨딩 이용대상, 예식·피로연 시간, 예약 절차와 계약금·환불 기준, 협력업체를 안내합니다.",
  alternates: { canonical: "/wedding" },
};

export default function WeddingPage() {
  return (
    <main>
      <SubHeader section="wedding" current="/wedding" />

      <div className={styles.inner}>
        <Section title="이용대상">
          <ul className={styles.members}>
            {MEMBERSHIP.map((member) => (
              <li key={member.grade} className={styles.member}>
                <p className={styles.memberEn}>{member.en}</p>
                <h3 className={styles.memberTitle}>{member.grade}</h3>
                <ul className={styles.memberList}>
                  {member.items.map((item) => (
                    <li key={item.text}>
                      {item.text}
                      {item.sub && (
                        <ul className={styles.memberSub}>
                          {item.sub.map((sub) => (
                            <li key={sub}>{sub}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="웨딩시간">
          <p className={styles.lead}>
            예식과 피로연은 <strong>토·일요일, 하루 5회</strong> 진행됩니다.
          </p>
          <div className={content.tableWrap}>
            <table className={content.table}>
              <caption className="sr-only">예식 및 피로연 시간</caption>
              <thead>
                <tr>
                  <th scope="col">예식 시간</th>
                  <th scope="col">피로연 시간</th>
                </tr>
              </thead>
              <tbody>
                {WEDDING_TIMES.map((time) => (
                  <tr key={time.wedding}>
                    <th scope="row">{time.wedding}</th>
                    <td>{time.reception}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Notes items={WEDDING_PARKING_NOTES} />
        </Section>

        <Section title="예약절차">
          <ol className={styles.process}>
            {PROCESS.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNum}>
                  STEP {String(i + 1).padStart(2, "0")}
                </span>
                <strong className={styles.stepTitle}>{step.title}</strong>
                <p className={styles.stepDesc}>{step.desc}</p>
              </li>
            ))}
          </ol>

          <h3 className={styles.subTitle}>
            증빙서류 제출 <small>(웨딩일 기준 적용)</small>
          </h3>
          <div className={content.tableWrap}>
            <table className={`${content.table} ${content.side}`}>
              <caption className="sr-only">대상별 증빙서류</caption>
              <tbody>
                {DOCUMENTS.map((doc) => (
                  <tr key={doc.target}>
                    <th scope="row">{doc.target}</th>
                    <td>{doc.docs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className={styles.subTitle}>계약금 (예약금)</h3>
          <dl className={styles.deposit}>
            <div>
              <dt>금액</dt>
              <dd>
                <strong>{DEPOSIT.amount}</strong> (예약 후 1주일 이내 입금)
              </dd>
            </div>
            <div>
              <dt>입금 계좌</dt>
              <dd>{DEPOSIT.account}</dd>
            </div>
          </dl>
          <p className={styles.warning}>{DEPOSIT.warning}</p>
        </Section>

        <Section title="계약 해제 시 환불 및 배상 기준">
          <p className={styles.lead}>
            예식장 이용 표준약관 제6조 제3항 및{" "}
            <a href={REFUND_LAW_URL} target="_blank" rel="noopener noreferrer">
              소비자분쟁해결기준
            </a>
            에 따릅니다.
          </p>
          <div className={content.tableWrap}>
            <table className={content.table}>
              <caption className="sr-only">
                계약 해제 시 환불 및 배상 기준
              </caption>
              <thead>
                <tr>
                  <th scope="col">계약 해제 통보 시점</th>
                  <th scope="col">보상 기준</th>
                </tr>
              </thead>
              <tbody>
                {REFUND.map((row) => (
                  <tr key={row.period}>
                    <th scope="row">{row.period}</th>
                    <td>{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Notes items={REFUND_NOTES} />
        </Section>

        <Section title="협력업체">
          {PARTNERS.map((group) => (
            <div key={group.category} className={styles.partnerGroup}>
              <h3 className={styles.subTitle}>{group.category}</h3>
              <ul className={styles.partners}>
                {group.items.map((partner) => (
                  <li key={partner.name}>
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.partner}
                    >
                      <Image
                        src={partner.image}
                        alt={partner.name}
                        width={350}
                        height={230}
                        sizes="(max-width: 768px) 100vw, 380px"
                        className={styles.partnerImg}
                      />
                      <div className={styles.partnerBody}>
                        <strong className={styles.partnerName}>
                          {partner.name}
                        </strong>
                        <p>{partner.address}</p>
                        {partner.contacts.map((contact) => (
                          <p key={contact}>{contact}</p>
                        ))}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      </div>
    </main>
  );
}
