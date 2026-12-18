"use client";

import { useEffect, useState, useTransition } from "react";
import styles from "./DeleteButton.module.scss";

type Props = {
  name: string; // 확인 창에 보여줄 이름 (글 제목 등)
  action: () => Promise<void>; // 삭제 Server Action (인자는 bind로 미리 넣어서 전달)
};

/** 삭제 버튼 + 확인 창 (게시판·팝업·배너 등에서 공용) */
export default function DeleteButton({ name, action }: Props) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !pending) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, pending]);

  const remove = () => {
    startTransition(async () => {
      await action();
      setOpen(false);
    });
  };

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
      >
        삭제
      </button>

      {open && (
        <div className={styles.overlay}>
          <div
            role="alertdialog"
            aria-modal="true"
            aria-label="삭제 확인"
            className={styles.dialog}
          >
            <p className={styles.name}>{name}</p>
            <p className={styles.message}>
              삭제하면 되돌릴 수 없습니다. 삭제할까요?
            </p>
            <div className={styles.buttons}>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={pending}
              >
                취소
              </button>
              <button
                type="button"
                autoFocus
                onClick={remove}
                disabled={pending}
                className={styles.danger}
              >
                {pending ? "삭제 중…" : "삭제"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
