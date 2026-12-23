"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { savePopup } from "@/app/admin/(panel)/popup/actions";
import ImageField, {
  type ImageValue,
} from "@/components/admin/ImageField/ImageField";
import styles from "@/styles/admin-form.module.scss";

export type PopupFormValues = {
  title: string;
  image: ImageValue | null;
  width: number;
  linkUrl: string;
  newWindow: boolean;
  startDate: string;
  endDate: string;
  active: boolean;
};

type Props = {
  id?: number; // 없으면 새 팝업
  initial: PopupFormValues;
};

export default function PopupForm({ id, initial }: Props) {
  // 저장 오류가 나도 입력한 값이 지워지지 않도록 모든 칸을 state로 관리
  const [values, setValues] = useState(initial);
  const { image, width, linkUrl } = values;
  const set = <K extends keyof PopupFormValues>(
    key: K,
    value: PopupFormValues[K],
  ) => setValues((current) => ({ ...current, [key]: value }));
  const [uploading, setUploading] = useState(false);
  const [error, action, pending] = useActionState(
    savePopup.bind(null, id ?? null),
    null,
  );

  return (
    <form action={action} className={styles.form}>
      <label className={styles.row}>
        <span className={styles.label}>이름</span>
        <input
          name="title"
          value={values.title}
          onChange={(e) => set("title", e.target.value)}
          maxLength={100}
          required
          placeholder="예) 2027 웨딩 프로모션"
          className={styles.input}
        />
      </label>

      <div className={styles.row}>
        <span className={styles.label}>이미지</span>
        <ImageField
          value={image}
          onChange={(next) => set("image", next)}
          onBusyChange={setUploading}
          help="JPG·PNG·GIF·WebP, 10MB까지"
        />
        <input type="hidden" name="imageUrl" value={image?.url ?? ""} />
        <input type="hidden" name="imageWidth" value={image?.width ?? ""} />
        <input type="hidden" name="imageHeight" value={image?.height ?? ""} />
      </div>

      <label className={styles.row}>
        <span className={styles.label}>너비</span>
        <span className={styles.inline}>
          <input
            name="width"
            type="number"
            min={200}
            max={800}
            step={10}
            value={width}
            onChange={(e) => set("width", Number(e.target.value))}
            required
            className={`${styles.input} ${styles.short}`}
          />
          px
          {image && width > 0 && (
            <small className={styles.hint}>
              화면에서 {width} ×{" "}
              {Math.round((image.height * width) / image.width)}px로 보입니다
              (모바일에서는 화면 폭에 맞춤)
            </small>
          )}
        </span>
      </label>

      <label className={styles.row}>
        <span className={styles.label}>링크</span>
        <input
          name="linkUrl"
          value={linkUrl}
          onChange={(e) => set("linkUrl", e.target.value)}
          maxLength={500}
          placeholder="없으면 비워 두세요. 예) /community/event/12 또는 https://…"
          className={styles.input}
        />
      </label>

      <label className={`${styles.row} ${styles.check}`}>
        <span className={styles.label} />
        <span className={styles.inline}>
          <input
            name="newWindow"
            type="checkbox"
            checked={values.newWindow}
            onChange={(e) => set("newWindow", e.target.checked)}
            disabled={!linkUrl}
          />
          링크를 새 창으로 열기
        </span>
      </label>

      <div className={styles.row}>
        <span className={styles.label}>게시 기간</span>
        <span className={styles.inline}>
          <input
            name="startDate"
            type="date"
            value={values.startDate}
            onChange={(e) => set("startDate", e.target.value)}
            required
            aria-label="시작일"
            className={styles.input}
          />
          ~
          <input
            name="endDate"
            type="date"
            value={values.endDate}
            onChange={(e) => set("endDate", e.target.value)}
            required
            aria-label="종료일"
            className={styles.input}
          />
        </span>
      </div>

      <label className={`${styles.row} ${styles.check}`}>
        <span className={styles.label}>게시</span>
        <span className={styles.inline}>
          <input
            name="active"
            type="checkbox"
            checked={values.active}
            onChange={(e) => set("active", e.target.checked)}
          />
          홈페이지에 보이기 (끄면 기간과 관계없이 숨김)
        </span>
      </label>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <Link href="/admin/popup" className={styles.cancel}>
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
