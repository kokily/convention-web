import type { Note } from "./types";
import { WEDDING_TIMES } from "./wedding";

// 예식 시간 (예식 시간표와 같은 값을 사용)
export const SLOT_TIMES = WEDDING_TIMES.map((t) => t.wedding);

export const SLOT_LABEL = {
  AVAILABLE: "예약가능",
  BOOKED: "예약완료",
} as const;

export type SlotStatus = keyof typeof SLOT_LABEL;

export type Slot = {
  time: string;
  status: SlotStatus;
};

// { "YYYY-MM-DD": [{ time, status }, ...] }
export type SlotMap = Record<string, Slot[]>;

export const SCHEDULE_NOTES: Note[] = [
  {
    text: "잔여타임은 수시로 바뀔 수 있으니, 정확한 예약 가능 여부는 전화로 확인해 주세요.",
  },
  {
    text: "웨딩 예약은 매월 1일 오전 9시부터 전화 선착순으로 접수합니다.",
    highlight: true,
  },
];
