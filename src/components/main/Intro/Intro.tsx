import Link from "next/link";
import styles from "./Intro.module.scss";

export default function Intro() {
  return (
    <section className={styles.intro}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <p className={styles.eyebrow}>About us</p>
          <h2 className={styles.title}>
            품격 있는 예식,
            <br />
            국방컨벤션
          </h2>

          <p className={styles.text}>
            서울 용산의 중심, 국방컨벤션에서 두 사람의 새로운 시작을 함께
            합니다.
            <br />
            정성 어린 서비스와 품격 있는 공간으로 모두에게 기억에 남는 하루를
            선사하겠습니다.
          </p>

          <Link href="/about" className={styles.more}>
            View more
          </Link>
        </div>

        <Link
          href="/reservation/schedule"
          className={`${styles.quick} ${styles.quickLight}`}
        >
          <span className={styles.plus} aria-hidden="true" />
          <span className={styles.quickEn}>
            Available
            <br />
            Time
          </span>
          <span className={styles.quickKo}>웨딩 잔여타임 확인</span>
        </Link>

        <Link
          href="/reservation"
          className={`${styles.quick} ${styles.quickGold}`}
        >
          <span className={styles.plus} aria-hidden="true" />
          <span className={styles.quickEn}>
            Reservation
            <br />
            Now
          </span>
          <span className={styles.quickKo}>웨딩 예약 상담</span>
        </Link>
      </div>
    </section>
  );
}
