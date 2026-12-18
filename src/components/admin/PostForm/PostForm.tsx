"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { savePost } from "@/app/admin/(panel)/board/actions";
import AttachmentField from "@/components/admin/AttachmentField/AttachmentField";
import RichEditor from "@/components/admin/RichEditor/RichEditor";
import type { BoardKey } from "@/config/board";
import { listQuery } from "@/lib/board/params";
import type { AttachmentInput } from "@/lib/storage/upload";
import styles from "./PostForm.module.scss";

type Props = {
  board: BoardKey;
  id?: number; // 없으면 새 글
  page?: number; // 저장·취소 후 돌아갈 목록 페이지
  initialTitle?: string;
  initialHtml?: string;
  initialFiles?: AttachmentInput[];
};

export default function PostForm({
  board,
  id,
  page = 1,
  initialTitle = "",
  initialHtml = "",
  initialFiles = [],
}: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [html, setHtml] = useState(initialHtml);
  const [files, setFiles] = useState(initialFiles);
  const [editorBusy, setEditorBusy] = useState(false);
  const [filesBusy, setFilesBusy] = useState(false);
  const [error, action, pending] = useActionState(
    savePost.bind(null, board, id ?? null, page),
    null,
  );

  const busy = pending || editorBusy || filesBusy;

  return (
    <form action={action} className={styles.form}>
      <input
        name="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="제목"
        aria-label="제목"
        maxLength={200}
        className={styles.title}
      />

      <RichEditor
        initialHtml={initialHtml}
        onChange={setHtml}
        onBusyChange={setEditorBusy}
      />
      <input type="hidden" name="contentHtml" value={html} />

      <AttachmentField
        files={files}
        onChange={setFiles}
        onBusyChange={setFilesBusy}
      />
      <input type="hidden" name="attachments" value={JSON.stringify(files)} />

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <Link
          href={`/admin/board/${board}${listQuery({ page })}`}
          className={styles.cancel}
        >
          취소
        </Link>
        <button type="submit" disabled={busy} className={styles.save}>
          {pending ? "저장 중…" : "저장"}
        </button>
      </div>
    </form>
  );
}
