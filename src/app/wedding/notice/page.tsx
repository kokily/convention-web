import type { Metadata } from "next";
import { Fragment } from "react";
import { KakaoIcon, PhoneIcon } from "@/components/icons";
import Section from "@/components/sub/Section/Section";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { SITE } from "@/config/site";
import { ESSENTIALS } from "@/config/wedding";
import content from "@/styles/content.module.scss";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "필수사항",
  description:
    "국방컨벤션 웨딩 필수사항 - 뷔페, 음·주류, 웨딩홀 대관, 꽃장식, 폐백실, 시스템, 혼구용품, 편의시설 이용 안내입니다.",
  alternates: { canonical: "/wedding/notice" },
};

export default function WeddingNoticePage() {
  return (
    <main>
      <SubHeader section="wedding" current="/wedding/notice" />

      <div className={styles.inner}>
        <Section title="웨딩 필수사항">
          <p className={styles.lead}>
            웨딩 진행 시 기본으로 포함되는 항목입니다. 항목별 금액은 별도로
            문의해 주세요.
          </p>

          <div className={content.tableWrap}>
            <table className={`${content.table} ${content.wide}`}>
              <caption className="sr-only">웨딩 필수사항</caption>
              <colgroup>
                <col className={styles.colCategory} />
                <col className={styles.colName} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col">항목</th>
                  <th scope="col">내용</th>
                </tr>
              </thead>
              <tbody>
                {ESSENTIALS.map((group) => (
                  <Fragment key={group.category}>
                    {group.items.map((item, i) => (
                      <tr key={item.name}>
                        {/* 그룹의 첫 줄에만 구분 칸을 넣고, 항목 수만큼 세로로 합침 */}
                        {i === 0 && (
                          <th
                            scope="rowgroup"
                            rowSpan={group.items.length}
                            className={styles.category}
                          >
                            {group.category}
                          </th>
                        )}
                        <td>{item.name}</td>
                        <td className={styles.desc}>{item.desc}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.contact}>
            <p className={styles.contactText}>
              <strong>금액 문의</strong>
              예약 상담 시 자세히 안내해 드립니다.
            </p>
            <div className={styles.contactLinks}>
              <a href={`tel:${SITE.tel}`} className={styles.contactBtn}>
                <PhoneIcon />
                {SITE.tel}
              </a>
              <a
                href={SITE.kakao}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.contactBtn} ${styles.kakao}`}
              >
                <KakaoIcon />
                카카오톡 상담
              </a>
            </div>
          </div>
        </Section>
      </div>
    </main>
  );
}
