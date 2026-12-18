import type { Metadata } from "next";
import Image from "next/image";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { SITE } from "@/config/site";
import {
  BUS,
  CAR,
  HOURS,
  HOURS_NOTES,
  LOCATION_TEL,
  MAP_LINKS,
  PARKING_FEES,
  PARKING_NOTES,
  SUBWAY,
  VISITOR_NOTICE,
  type Note,
} from "@/config/location";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "오시는길",
  description:
    "국방컨벤션 오시는길 - 서울시 용산구 이태원로 22. 지하철 4·6호선 삼각지역, 버스, 자가용 이용 안내와 주차요금, 운영시간을 확인하세요.",
  alternates: { canonical: "/about/location" },
};

function Notes({ items }: { items: Note[] }) {
  return (
    <ul className={styles.notes}>
      {items.map((note) => (
        <li key={note.text}>
          {note.highlight ? <strong>{note.text}</strong> : note.text}
        </li>
      ))}
    </ul>
  );
}

export default function LocationPage() {
  return (
    <main>
      <SubHeader section="about" current="/about/location" />

      <div className={styles.inner}>
        {/* 약도 */}
        <section>
          <div className={styles.map}>
            <Image
              src="/images/sub/location-map.jpg"
              alt="국방컨벤션 약도"
              width={1398}
              height={588}
              sizes="(max-width: 1240px) 100vw, 1200px"
              loading="eager"
            />
          </div>
          <div className={styles.info}>
            <dl className={styles.infoList}>
              <div>
                <dt>Address</dt>
                <dd>{SITE.address}</dd>
              </div>
              <div>
                <dt>Tel</dt>
                <dd>{LOCATION_TEL}</dd>
              </div>
            </dl>
            <div className={styles.mapLinks}>
              {MAP_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapBtn}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 교통안내 */}
        <section className={styles.section}>
          <h2 className={styles.heading}>교통안내</h2>
          <dl>
            <div className={styles.row}>
              <dt>지하철</dt>
              <dd>
                <ul className={styles.items}>
                  {SUBWAY.map((item) => (
                    <li key={item.line}>
                      <span className={`${styles.badge} ${styles[item.color]}`}>
                        {item.line}
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>버스</dt>
              <dd>
                <ul className={styles.items}>
                  {BUS.map((item) => (
                    <li key={item.type}>
                      <span className={`${styles.badge} ${styles[item.color]}`}>
                        {item.type}
                      </span>
                      <div>
                        {item.lines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>자가용</dt>
              <dd>
                <ul className={styles.items}>
                  {CAR.map((item) => (
                    <li key={item.from}>
                      <strong className={styles.from}>{item.from}</strong>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>내비게이션</dt>
              <dd>
                &quot;국방컨벤션&quot; 또는 &quot;{SITE.address}&quot; 검색
              </dd>
            </div>
          </dl>
          <p className={styles.notice}>{VISITOR_NOTICE}</p>
        </section>

        {/* 주차요금 */}
        <section className={styles.section}>
          <h2 className={styles.heading}>주차요금</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <caption className="sr-only">주차요금 안내</caption>
              <thead>
                <tr>
                  <th scope="col" rowSpan={2}>
                    구분
                  </th>
                  <th scope="colgroup" colSpan={2}>
                    평일 (월~금)
                  </th>
                  <th scope="colgroup" colSpan={2}>
                    주말 (토·일) 및 공휴일
                  </th>
                </tr>
                <tr>
                  <th scope="col">시간</th>
                  <th scope="col">금액</th>
                  <th scope="col">시간</th>
                  <th scope="col">금액</th>
                </tr>
              </thead>
              <tbody>
                {PARKING_FEES.map((fee) => (
                  <tr key={fee.label}>
                    <th scope="row">{fee.label}</th>
                    <td>{fee.weekday.time}</td>
                    <td>{fee.weekday.price}</td>
                    <td>{fee.weekend.time}</td>
                    <td>{fee.weekend.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Notes items={PARKING_NOTES} />
        </section>

        {/* 운영시간 */}
        <section className={styles.section}>
          <h2 className={styles.heading}>운영시간</h2>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.hours}`}>
              <caption className="sr-only">운영시간 안내</caption>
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
        </section>
      </div>
    </main>
  );
}
