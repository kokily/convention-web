"use client";

import { useEffect, useState, useTransition } from "react";
import {
  deleteSchedule,
  saveSchedule,
} from "@/app/admin/(panel)/event-schedule/actions";
import ScheduleCalendar from "@/components/schedule/ScheduleCalendar/ScheduleCalendar";
import styles from "./ScheduleEditor.module.scss";

type Props = {
  month: string;
  today: string;
  items: Record<string, string>;
};

/**
 * 스케줄 편집 달력
 * 날짜 클릭 → 입력 창. Ctrl+S 저장, ESC 취소, 삭제는 확인을 한 번 더 거침
 */
export default function ScheduleEditor({ month, today, items }: Props) {
  const [date, setDate] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  const open = (selected: string) => {
    setDate(selected);
    setText(items[selected] ?? "");
    setError("");
    setConfirming(false);
  };

  const close = () => {
    setDate(null);
    setConfirming(false);
  };

  const save = () => {
    if (!date) return;
    startTransition(async () => {
      const res = await saveSchedule(date, text);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      close();
    });
  };

  const remove = () => {
    if (!date) return;
    startTransition(async () => {
      const res = await deleteSchedule(date);
      if (!res.ok) {
        setError(res.error);
        setConfirming(false);
        return;
      }
      close();
    });
  };

  // 단축키 (창이 열려 있을 때만)
  useEffect(() => {
    if (!date) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "KeyS" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (!confirming && text.trim() && !pending) save();
        return;
      }
      if (e.key !== "Escape" || pending) return;
      if (confirming) setConfirming(false);
      else close();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <>
      <ScheduleCalendar
        month={month}
        today={today}
        items={items}
        basePath="/admin/event-schedule"
        onSelect={open}
      />

      {date && (
        <div className={styles.overlay} onClick={() => !pending && close()}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${date} 일정`}
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className={styles.title}>{date.replaceAll("-", ". ")}</h3>

            {confirming ? (
              <>
                <p className={styles.confirm}>이 날짜의 일정을 삭제할까요?</p>
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.cancel}
                    onClick={() => setConfirming(false)}
                    disabled={pending}
                  >
                    취소
                  </button>
                  <button
                    type="button"
                    className={styles.danger}
                    onClick={remove}
                    disabled={pending}
                    autoFocus
                  >
                    {pending ? "삭제 중…" : "삭제"}
                  </button>
                </div>
              </>
            ) : (
              <>
                <textarea
                  autoFocus
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={7}
                  maxLength={1000}
                  placeholder={
                    "일정을 입력해 주세요 (저장: Ctrl+S, 취소: ESC)\n예) 11:00 칠순연 (그랜드홀, 120명)"
                  }
                  className={styles.textarea}
                />

                {error && (
                  <p className={styles.error} role="alert">
                    {error}
                  </p>
                )}

                <div className={styles.actions}>
                  {items[date] && (
                    <button
                      type="button"
                      className={styles.remove}
                      onClick={() => setConfirming(true)}
                      disabled={pending}
                    >
                      일정 삭제
                    </button>
                  )}
                  <button
                    type="button"
                    className={styles.cancel}
                    onClick={close}
                    disabled={pending}
                  >
                    취소
                  </button>
                  <button
                    type="button"
                    className={styles.save}
                    onClick={save}
                    disabled={pending || !text.trim()}
                  >
                    {pending ? "저장 중…" : "저장"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
