"use client";

import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";
import { createFileUpload } from "@/app/admin/upload-actions";
import { formatSize } from "@/lib/board/format";
import { putFile, type AttachmentInput } from "@/lib/storage/upload";
import styles from "./AttachmentField.module.scss";

type Props = {
  files: AttachmentInput[];
  onChange: Dispatch<SetStateAction<AttachmentInput[]>>;
  onBusyChange: (busy: boolean) => void;
};

/** 첨부파일 올리기·빼기 (저장 버튼을 눌러야 글에 반영) */
export default function AttachmentField({
  files,
  onChange,
  onBusyChange,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const upload = async (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (selected.length === 0) return;

    setError("");
    setUploading(true);
    onBusyChange(true);

    try {
      for (const file of selected) {
        const result = await createFileUpload(file.name, file.size);
        if (!result.ok) {
          setError(result.error);
          continue;
        }

        await putFile(result.uploadUrl, file, result.contentType);
        onChange((current) => [
          ...current,
          { fileName: file.name, fileKey: result.fileKey, size: file.size },
        ]);
      }
    } catch {
      setError("파일 업로드에 실패했습니다.");
    } finally {
      setUploading(false);
      onBusyChange(false);
    }
  };

  return (
    <div className={styles.field}>
      <div className={styles.top}>
        <label className={styles.add}>
          첨부파일 추가
          <input type="file" multiple onChange={upload} className="sr-only" />
        </label>
        <span className={styles.help}>
          {uploading
            ? "올리는 중…"
            : "PDF, 한글, 오피스, 이미지, ZIP · 파일당 50MB까지"}
        </span>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {files.length > 0 && (
        <ul className={styles.list}>
          {files.map((file) => (
            <li key={file.fileKey}>
              <span className={styles.name}>{file.fileName}</span>
              <span className={styles.size}>{formatSize(file.size)}</span>
              <button
                type="button"
                onClick={() =>
                  onChange((current) =>
                    current.filter((f) => f.fileKey !== file.fileKey),
                  )
                }
              >
                빼기
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
