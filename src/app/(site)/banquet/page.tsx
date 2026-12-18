import type { Metadata } from "next";
import { Fragment } from "react";
import MemberCards from "@/components/sub/MemberCards/MemberCards";
import Notes from "@/components/sub/Notes/Notes";
import Section from "@/components/sub/Section/Section";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import {
  BANQUET_HALLS,
  BANQUET_MEMBERSHIP,
  BANQUET_NOTES,
  BANQUET_REFUND,
  BANQUET_USAGE,
  BUFFET,
  COURSE_MENUS,
  MENU_NOTES,
  PRICE_TIERS,
} from "@/config/banquet";
import content from "@/styles/content.module.scss";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "연회안내",
  description:
    "국방컨벤션 연회장 10실 안내 - 대연회장, 소연회장 수용인원과 이용대상, 예약금 및 환불 규정, 뷔페·양정식·중정식 메뉴와 가격을 확인하세요.",
  alternates: { canonical: "/banquet" },
};

// 전체 연회장 수 (데이터에서 자동 계산)
const ROOM_COUNT = BANQUET_HALLS.reduce(
  (sum, floor) => sum + floor.rooms.length,
  0,
);

export default function BanquetPage() {
  return (
    <main>
      <SubHeader section="banquet" current="/banquet" />

      <div className={styles.inner}>
        <Section title={`연회장 (${ROOM_COUNT}실)`}>
          <div className={content.tableWrap}>
            <table className={`${content.table} ${content.wide}`}>
              <caption className="sr-only">층별 연회장 및 수용인원</caption>
              <thead>
                <tr>
                  <th scope="col">층</th>
                  <th scope="col">연회장</th>
                  <th scope="col">수용인원</th>
                  <th scope="col">구분</th>
                </tr>
              </thead>
              <tbody>
                {BANQUET_HALLS.map((floor) => (
                  <Fragment key={floor.floor}>
                    {floor.rooms.map((room, i) => (
                      <tr key={room.name}>
                        {i === 0 && (
                          <th
                            scope="rowgroup"
                            rowSpan={floor.rooms.length}
                            className={styles.group}
                          >
                            {floor.floor}
                          </th>
                        )}
                        <td>{room.name}</td>
                        <td>{room.capacity}</td>
                        <td>{room.type}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="이용대상">
          <MemberCards members={BANQUET_MEMBERSHIP} />
        </Section>

        <Section title="이용안내">
          <div className={content.tableWrap}>
            <table className={content.table}>
              <caption className="sr-only">메뉴별 이용 인원 및 예약금</caption>
              <thead>
                <tr>
                  <th scope="col">메뉴</th>
                  <th scope="col">인원</th>
                  <th scope="col">예약금</th>
                </tr>
              </thead>
              <tbody>
                {BANQUET_USAGE.map((row) => (
                  <tr key={row.menu}>
                    <th scope="row">{row.menu}</th>
                    <td>{row.people}</td>
                    {row.deposit && (
                      <td rowSpan={row.depositRows}>{row.deposit}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Notes items={BANQUET_NOTES} />
        </Section>

        <Section title="예약금 환불 규정">
          <div className={content.tableWrap}>
            <table className={`${content.table} ${content.wide}`}>
              <caption className="sr-only">
                취소 시기에 따른 예약금 환불 및 위약금
              </caption>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col">예약금</th>
                  <th scope="col">취소 시기</th>
                  <th scope="col">환불 및 위약금</th>
                </tr>
              </thead>
              <tbody>
                {BANQUET_REFUND.map((group) => (
                  <Fragment key={group.type}>
                    {group.rules.map((rule, i) => (
                      <tr key={rule.when}>
                        {i === 0 && (
                          <>
                            <th
                              scope="rowgroup"
                              rowSpan={group.rules.length}
                              className={styles.group}
                            >
                              {group.type}
                            </th>
                            <td rowSpan={group.rules.length}>
                              {group.deposit}
                            </td>
                          </>
                        )}
                        <td>{rule.when}</td>
                        <td>{rule.result}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="메뉴 및 가격">
          <h3 className={content.subTitle}>
            뷔페 <small>Buffet</small>
          </h3>
          <div className={content.tableWrap}>
            <table className={content.table}>
              <caption className="sr-only">뷔페 가격</caption>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  {PRICE_TIERS.map((tier) => (
                    <th key={tier.key} scope="col">
                      {tier.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BUFFET.types.map((type, i) => (
                  <tr key={type}>
                    <th scope="row">{type}</th>
                    {/* 두 줄이 같은 가격이라 첫 줄에서 세로로 합침 */}
                    {i === 0 &&
                      PRICE_TIERS.map((tier) => (
                        <td
                          key={tier.key}
                          rowSpan={BUFFET.types.length}
                          className={styles.price}
                        >
                          {BUFFET.prices[tier.key]}
                        </td>
                      ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {COURSE_MENUS.map((menu) => (
            <Fragment key={menu.cuisine}>
              <h3 className={content.subTitle}>
                {menu.cuisine} <small>{menu.en}</small>
              </h3>
              <div className={styles.courses}>
                {menu.courses.map((course) => (
                  <div key={course.name} className={styles.course}>
                    <h4 className={styles.courseName}>{course.name}</h4>
                    <dl className={styles.prices}>
                      {PRICE_TIERS.map((tier) => (
                        <div key={tier.key}>
                          <dt>{tier.label}</dt>
                          <dd>{course.prices[tier.key]}</dd>
                        </div>
                      ))}
                    </dl>
                    <ol className={styles.dishes}>
                      {course.dishes.map((dish) => (
                        <li key={dish}>{dish}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </Fragment>
          ))}

          <Notes items={MENU_NOTES} />
        </Section>
      </div>
    </main>
  );
}
