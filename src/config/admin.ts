export type AdminNavItem = {
  label: string;
  href: string;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "대시보드", href: "/admin" },
  { label: "웨딩잔여타임", href: "/admin/schedule" },
  { label: "이벤트", href: "/admin/board/event" },
  { label: "웨딩Tip", href: "/admin/board/wedding-tip" },
  { label: "웨딩Tip", href: "/admin/board/wedding-tip" },
  { label: "유실물", href: "/admin/lost" },
  { label: "설문조사(웨딩)", href: "/admin/survey/wedding" },
  { label: "설문조사(연회)", href: "/admin/survey/banquet" },
  { label: "유실물", href: "/admin/lost" },
  { label: "팝업", href: "/admin/popup" },
];
