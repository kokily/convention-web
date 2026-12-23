export type AdminNavItem = {
  label: string;
  href: string;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "대시보드", href: "/admin" },
  { label: "방문자 통계", href: "/admin/stats" },
  { label: "웨딩잔여타임", href: "/admin/schedule" },
  { label: "스케줄", href: "/admin/event-schedule" },
  { label: "이벤트", href: "/admin/board/event" },
  { label: "웨딩Tip", href: "/admin/board/wedding-tip" },
  { label: "설문조사(웨딩)", href: "/admin/survey/wedding" },
  { label: "설문조사(연회)", href: "/admin/survey/banquet" },
  { label: "유실물", href: "/admin/lost" },
  { label: "메인 배너", href: "/admin/banner" },
  { label: "팝업", href: "/admin/popup" },
];
