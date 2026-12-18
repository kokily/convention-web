import type { Note } from "./types";
import { LOCATION_TEL } from "./location";

export const LOST_INFO = [
  { label: "보관장소", value: "국방컨벤션 프런트" },
  { label: "보관장소 연락처", value: LOCATION_TEL },
];

export const LOST_NOTES: Note[] = [
  { text: "유실물 보관기간은 6개월입니다.", highlight: true },
];
