import type { BoardType } from "@/generated/prisma/enums";

export type BoardKey = "event" | "wedding-tip";

export type BoardConfig = {
  type: BoardType;
  label: string;
  path: string; // 공개 페이지 주소
  description: string;
};

export const BOARDS: Record<BoardKey, BoardConfig> = {
  event: {
    type: "EVENT",
    label: "이벤트",
    path: "/community/event",
    description:
      "국방컨벤션에서 진행하는 웨딩·연회 이벤트와 프로모션 소식입니다.",
  },
  "wedding-tip": {
    type: "TIP",
    label: "웨딩Tip",
    path: "/community/wedding-tip",
    description:
      "국방컨벤션 예식 준비 안내, 예약 일정, 시식 안내 등 웨딩에 필요한 정보를 전해드립니다.",
  },
};

export const PAGE_SIZE = 10;

// 검색 범위: 전체(제목+내용) / 제목 / 내용
export const SEARCH_FIELDS = [
  { value: "all", label: "전체" },
  { value: "title", label: "제목" },
  { value: "content", label: "내용" },
] as const;

export type SearchField = (typeof SEARCH_FIELDS)[number]["value"];

export function isBoardKey(value: string): value is BoardKey {
  return Object.hasOwn(BOARDS, value);
}
