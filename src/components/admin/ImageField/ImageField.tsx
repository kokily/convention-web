"use client";

import { useRef, useState } from "react";
import { createImageUpload } from "@/app/admin/upload-actions";
import { putFile } from "@/lib/storage/upload";
import styles from "./ImageField.module.scss";

export type ImageValue = { url: string; width: number; height: number };

type Props = {
  value: ImageValue | null;
  onChange: (value: ImageValue) => void;
  onBusyChange?: (busy: boolean) => void;
  help?: string;
};

// 이미지 한 장 올리기 (팝업·배너 공용). 올린 뒤 주소와 원본 크기를 돌려줌
export default function ImageField({
  value,
  onChange,
  onBusyChange,
  help,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const setLoading = (next: boolean) => {
    setBusy(next);
    onBusyChange?.(next);
  };

  const upload = async (file: File) => {
    setError("");
    setLoading(true);
    try {
      const bitmap = await createImageBitmap(file);
      const size = { width: bitmap.width, height: bitmap.height };
      bitmap.close();

      const result = await createImageUpload(file.type, file.size);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      await putFile(result.uploadUrl, file, file.type);
      onChange({ url: result.publicUrl, ...size });
    } catch {
      setError("이미지를 올리지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className={styles.field}>
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={value.url}
          alt="올린 이미지"
          width={value.width}
          height={value.height}
          className={styles.preview}
        />
      ) : (
        <div className={styles.empty}>이미지가 없습니다</div>
      )}

      <div className={styles.side}>
        <button
          type="button"
          className={styles.button}
          disabled={busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? "올리는 중…" : value ? "이미지 바꾸기" : "이미지 올리기"}
        </button>
        {value && (
          <p className={styles.size}>
            원본 {value.width} × {value.height}px
          </p>
        )}
        {help && <p className={styles.help}>{help}</p>}
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) upload(file);
        }}
      />
    </div>
  );
}
