"use client";

import { useEffect, useState, useTransition } from "react";
import { saveWeddingSlots } from "@/app/admin/(panel)/schedule/actions";
import MonthCalendar from "@/components/schedule/MonthCalendar/MonthCalendar";
import {
  SLOT_LABEL,
  SLOT_TIMES,
  type SlotMap,
  type SlotStatus,
} from "@/config/schedule";
import styles from "./SlotEditor.module.scss";

type Props = {
  month: string;
  today: string;
  slots: SlotMap;
};

// 회차별 선택값: 표시 안 함("") / 예약가능 / 예약완료
type Draft = Record<string, SlotStatus | "">;

const OPTIONS: { value: SlotStatus | ""; label: string; tone: string }[] = [
  { value: "", label: "표시 안 함", tone: styles.none },
  { value: "AVAILABLE", label: SLOT_LABEL.AVAILABLE, tone: styles.available },
  { value: "BOOKED", label: SLOT_LABEL.BOOKED, tone: styles.booked },
];

/** 날짜 클릭 → 회차별 상태 선택 팝업. ESC 닫기 */
export default function SlotEditor({ month, today, slots }: Props) {
  const [date, setDate] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>({});
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const open = (selected: string) => {
    const current = slots[selected] ?? [];
    setDraft(
      Object.fromEntries(
        SLOT_TIMES.map((time) => [
          time,
          current.find((s) => s.time === time)?.status ?? "",
        ]),
      ),
    );
    setError("");
    setDate(selected);
  };

  const fillAll = (value: SlotStatus | "") => {
    setDraft(Object.fromEntries(SLOT_TIMES.map((time) => [time, value])));
  };

  const save = () => {
    if (!date) return;

    const next = SLOT_TIMES.flatMap((time) => {
      const status = draft[time];
      return status ? [{ time, status }] : [];
    });

    startTransition(async () => {
      const res = await saveWeddingSlots(date, next);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setDate(null);
    });
  };

  useEffect(() => {
    if (!date) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !pending) setDate(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [date, pending]);

  return (
    <>
      <MonthCalendar
        month={month}
        today={today}
        slots={slots}
        basePath="/admin/schedule"
        onSelect={open}
      />

      {date && (
        <div
          className={styles.overlay}
          onClick={() => !pending && setDate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${date} 잔여타임`}
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className={styles.title}>{date.replaceAll("-", ". ")}</h3>

            <div className={`${styles.row} ${styles.quick}`}>
              <strong>전체</strong>
              <div className={styles.options}>
                {OPTIONS.map((option) => (
                  <button
                    key={option.value || "none"}
                    type="button"
                    className={option.tone}
                    onClick={() => fillAll(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <ul className={styles.rows}>
              {SLOT_TIMES.map((time) => (
                <li key={time} className={styles.row}>
                  <strong>{time}</strong>
                  <div className={styles.options}>
                    {OPTIONS.map((option) => (
                      <label
                        key={option.value || "none"}
                        className={`${styles.option} ${option.tone} ${
                          draft[time] === option.value ? styles.checked : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name={time}
                          value={option.value}
                          checked={draft[time] === option.value}
                          onChange={() =>
                            setDraft({ ...draft, [time]: option.value })
                          }
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.cancel}
                onClick={() => setDate(null)}
                disabled={pending}
              >
                취소
              </button>
              <button
                type="button"
                className={styles.save}
                onClick={save}
                disabled={pending}
              >
                {pending ? "저장 중…" : "저장"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
