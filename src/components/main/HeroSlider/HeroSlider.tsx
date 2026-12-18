"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./HeroSlider.module.scss";

const SLIDES = [
  {
    src: "/images/main/hero-1.jpg",
    alt: "국방컨벤션 웨딩홀",
    title: "Elegant Wedding Hall",
    desc: "용산의 중심에서 시작하는 두 사람의 가장 빛나는 순간",
  },
  {
    src: "/images/main/hero-2.jpg",
    alt: "국방컨벤션 연회장",
    title: "Your Special Day",
    desc: "정성을 다한 예식과 품격 있는 연회를 약속합니다",
  },
];
const INTERVAL = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // current 변경시마다 타이머 새로 시작
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, INTERVAL);

    return () => clearTimeout(timer);
  }, [current]);

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="메인 이미지"
    >
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className={`${styles.slide} ${i === current ? styles.active : ""}`}
          aria-hidden={i !== current}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            sizes="100vw"
            className={styles.image}
          />

          <div className={styles.caption}>
            <p className={styles.title}>{slide.title}</p>
            <p className={styles.desc}>{slide.desc}</p>
          </div>
        </div>
      ))}

      <div className={styles.dots}>
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
            aria-label={`${i + 1}번째 이미지 보기`}
            aria-current={i === current}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}
