import type { Metadata } from "next";
import Image from "next/image";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "국방컨벤션 소개",
  description:
    "용산·삼각지 교통 요지에 위치한 국방컨벤션은 웨딩, 연회, 세미나를 위한 시설입니다. 탁 트인 전망과 쾌적한 시설을 경험해 보세요.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <SubHeader section="about" current="/about" />

      <section className={styles.about}>
        <div className={styles.inner}>
          <div className={styles.photo}>
            <Image
              src="/images/sub/about-greeting.jpg"
              alt="국방컨벤션"
              width={688}
              height={688}
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="eager"
            />
          </div>

          <div>
            <p className={styles.eyebrow}>Responsible for your special time</p>
            <h2 className={styles.heading}>
              여러분들의 소중하고 특별한
              <br />
              시간을 책임지겠습니다.
            </h2>
            <div className={styles.text}>
              <p>반갑습니다. 국방컨벤션을 방문해 주셔서 감사합니다.</p>
              <p>
                최고 교통요지(용산, 삼각지)에 위치한 국방컨벤션은 여러분들의
                특별한 시간을 위해 마련된 시설(웨딩, 연회, 세미나)입니다. 탁
                트인 전망과 쾌적한 시설에서 느낄 수 있는 감동을 경험하시기
                바랍니다.
              </p>
              <p>
                국방컨벤션은 군 및 군 관계자들의 복지 향상은 물론 일반
                국민들에게도 새롭고 아름다운 경험을 드리기 위해 항상 최선을
                다하고 있습니다.
              </p>
              <p>
                고객님들의 많은 이용을 바라며 국방컨벤션 전 직원은 최상의
                서비스로 보답하기 위해 최선을 다하겠습니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
