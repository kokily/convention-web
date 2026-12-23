"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { HeroSlide } from "@/config/hero";
import styles from "./HeroSlider.module.scss";

const INTERVAL = 5000;

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [current, setCurrent] = useState(0);

  // current 변경시마다 타이머 새로 시작 (슬라이드가 하나면 넘기지 않음)
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, INTERVAL);

    return () => clearTimeout(timer);
  }, [current, slides.length]);

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="메인 이미지"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.key}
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
            {slide.title && <p className={styles.title}>{slide.title}</p>}
            {slide.desc && <p className={styles.desc}>{slide.desc}</p>}
            {slide.linkUrl && (
              <a
                href={slide.linkUrl}
                className={styles.more}
                tabIndex={i === current ? undefined : -1}
              >
                자세히 보기
              </a>
            )}
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <div className={styles.dots}>
          {slides.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
              aria-label={`${i + 1}번째 이미지 보기`}
              aria-current={i === current}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
