"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { saveBanner } from "@/app/admin/(panel)/banner/actions";
import ImageField, {
  type ImageValue,
} from "@/components/admin/ImageField/ImageField";
import styles from "@/styles/admin-form.module.scss";

export type BannerFormValues = {
  image: ImageValue | null;
  alt: string;
  title: string;
  desc: string;
  linkUrl: string;
  active: boolean;
};

type Props = {
  id?: number; // 없으면 새 배너
  initial: BannerFormValues;
};

export default function BannerForm({ id, initial }: Props) {
  // 저장 오류가 나도 입력한 값이 지워지지 않도록 모든 칸을 state로 관리
  const [values, setValues] = useState(initial);
  const set = <K extends keyof BannerFormValues>(
    key: K,
    value: BannerFormValues[K],
  ) => setValues((current) => ({ ...current, [key]: value }));
  const [uploading, setUploading] = useState(false);
  const [error, action, pending] = useActionState(
    saveBanner.bind(null, id ?? null),
    null,
  );
  const { image } = values;

  return (
    <form action={action} className={styles.form}>
      <div className={styles.row}>
        <span className={styles.label}>이미지</span>
        <ImageField
          value={image}
          onChange={(next) => set("image", next)}
          onBusyChange={setUploading}
          help="가로 1920px 이상의 가로형 사진을 권장합니다. 화면 크기에 따라 위아래·양옆이 잘릴 수 있으니 중요한 부분은 가운데에 두세요."
        />
        <input type="hidden" name="imageUrl" value={image?.url ?? ""} />
        <input type="hidden" name="imageWidth" value={image?.width ?? ""} />
        <input type="hidden" name="imageHeight" value={image?.height ?? ""} />
      </div>

      <label className={styles.row}>
        <span className={styles.label}>이미지 설명</span>
        <input
          name="alt"
          value={values.alt}
          onChange={(e) => set("alt", e.target.value)}
          maxLength={100}
          required
          placeholder="예) 국방컨벤션 그랜드홀 웨딩 (검색엔진·화면낭독기용, 화면에는 안 보임)"
          className={styles.input}
        />
      </label>

      <label className={styles.row}>
        <span className={styles.label}>큰 문구</span>
        <input
          name="title"
          value={values.title}
          onChange={(e) => set("title", e.target.value)}
          maxLength={60}
          placeholder="예) Elegant Wedding Hall (없으면 비워 두세요)"
          className={styles.input}
        />
      </label>

      <label className={styles.row}>
        <span className={styles.label}>작은 문구</span>
        <input
          name="desc"
          value={values.desc}
          onChange={(e) => set("desc", e.target.value)}
          maxLength={120}
          placeholder="예) 용산의 중심에서 시작하는 두 사람의 가장 빛나는 순간"
          className={styles.input}
        />
      </label>

      <label className={styles.row}>
        <span className={styles.label}>링크</span>
        <input
          name="linkUrl"
          value={values.linkUrl}
          onChange={(e) => set("linkUrl", e.target.value)}
          maxLength={500}
          placeholder="넣으면 '자세히 보기' 버튼이 생깁니다. 예) /wedding 또는 https://…"
          className={styles.input}
        />
      </label>

      <label className={`${styles.row} ${styles.check}`}>
        <span className={styles.label}>게시</span>
        <span className={styles.inline}>
          <input
            name="active"
            type="checkbox"
            checked={values.active}
            onChange={(e) => set("active", e.target.checked)}
          />
          홈페이지에 보이기
        </span>
      </label>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <Link href="/admin/banner" className={styles.cancel}>
          취소
        </Link>
        <button
          type="submit"
          disabled={pending || uploading}
          className={styles.save}
        >
          {pending ? "저장 중…" : "저장"}
        </button>
      </div>
    </form>
  );
}
