// 팝업 게시 상태 (서버·브라우저 공용)
type Period = { active: boolean; startDate: string; endDate: string };

export type PopupStatus = "showing" | "scheduled" | "ended" | "hidden";

export const POPUP_STATUS_LABEL: Record<PopupStatus, string> = {
  showing: "게시중",
  scheduled: "예정",
  ended: "종료",
  hidden: "숨김",
};

/** today("YYYY-MM-DD") 기준 상태 */
export function popupStatus(popup: Period, today: string): PopupStatus {
  if (!popup.active) return "hidden";
  if (today < popup.startDate) return "scheduled";
  if (today > popup.endDate) return "ended";
  return "showing";
}

/** 누르면 이동할 주소: 사이트 안 주소(/…) 또는 http(s):// 주소만 */
export function isValidLink(url: string) {
  return /^\/(?!\/)/.test(url) || /^https?:\/\/[^\s]+$/i.test(url);
}
