export type AdminNavItem = {
  label: string;
  href: string;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "대시보드", href: "/admin" },
  { label: "웨딩잔여타임", href: "/admin/schedule" },
];
