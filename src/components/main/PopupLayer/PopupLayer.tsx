"use client";

import { useState, useSyncExternalStore } from "react";
import type { PopupItem } from "@/lib/popup/query";
import { popupStatus } from "@/lib/popup/status";
import { todayKST } from "@/lib/schedule/calendar";
import styles from "./PopupLayer.module.scss";

const HIDE_KEY = (id: number) => `mnd-popup-hide-${id}`;

// 서버 렌더링 중에는 false, 브라우저에서는 true (날짜·저장된 '오늘 하루 보지 않기'는 브라우저에서만 확인)
const subscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

function hiddenToday(id: number, today: string) {
  try {
    return localStorage.getItem(HIDE_KEY(id)) === today;
  } catch {
    return false;
  }
}

// 메인 화면 팝업 (PC: 왼쪽 위에 나란히 / 모바일: 가운데에 하나씩)
export default function PopupLayer({ popups }: { popups: PopupItem[] }) {
  const isClient = useIsClient();
  const [closed, setClosed] = useState<number[]>([]);

  if (!isClient) return null;

  const today = todayKST();
  const visible = popups.filter(
    (p) =>
      popupStatus({ active: true, ...p }, today) === "showing" &&
      !closed.includes(p.id) &&
      !hiddenToday(p.id, today),
  );
  if (visible.length === 0) return null;

  const close = (id: number) => setClosed((current) => [...current, id]);
  const hideToday = (id: number) => {
    try {
      localStorage.setItem(HIDE_KEY(id), today);
    } catch {
      // 저장이 막힌 브라우저는 닫기만
    }
    close(id);
  };

  return (
    <div className={styles.anchor}>
      <div className={styles.layer}>
        {visible.map((p) => {
          const image = (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.imageUrl}
              alt={p.title}
              width={p.imageWidth}
              height={p.imageHeight}
              className={styles.image}
            />
          );
          return (
            <div
              key={p.id}
              role="dialog"
              aria-label={p.title}
              className={styles.popup}
              style={{ width: p.width }}
            >
              {p.linkUrl ? (
                <a
                  href={p.linkUrl}
                  target={p.newWindow ? "_blank" : undefined}
                  rel={p.newWindow ? "noopener" : undefined}
                >
                  {image}
                </a>
              ) : (
                image
              )}
              <div className={styles.bar}>
                <button type="button" onClick={() => hideToday(p.id)}>
                  오늘 하루 보지 않기
                </button>
                <button type="button" onClick={() => close(p.id)}>
                  닫기 ✕
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
