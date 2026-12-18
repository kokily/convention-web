"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryImage } from "@/config/types";
import styles from "./Gallery.module.scss";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  // 처음에서 이전 → 마지막으로, 마지막에서 다음 → 처음으로
  const go = (index: number) => setCurrent((index + total) % total);

  return (
    <div className={styles.gallery}>
      <div className={styles.main}>
        {images.map((image, i) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1240px) 100vw, 1200px"
            loading={i === 0 ? "eager" : "lazy"}
            className={`${styles.photo} ${i === current ? styles.active : ""}`}
          />
        ))}

        {images[current].caption && (
          <p className={styles.caption}>{images[current].caption}</p>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              className={`${styles.arrow} ${styles.prev}`}
              aria-label="이전 사진"
              onClick={() => go(current - 1)}
            />
            <button
              type="button"
              className={`${styles.arrow} ${styles.next}`}
              aria-label="다음 사진"
              onClick={() => go(current + 1)}
            />
            <p className={styles.counter}>
              {current + 1} / {total}
            </p>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className={styles.thumbs}>
          {images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                className={`${styles.thumb} ${i === current ? styles.thumbActive : ""}`}
                aria-label={`${i + 1}번째 사진 보기`}
                aria-current={i === current}
                onClick={() => setCurrent(i)}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="160px"
                  className={styles.thumbImg}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
