export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children: NavChild[] };

export const NAV: NavItem[] = [
  {
    label: "국방컨벤션",
    href: "/about",
    children: [
      { label: "소개", href: "/about" },
      { label: "오시는길", href: "/about/location" },
    ],
  },
  {
    label: "웨딩",
    href: "/wedding",
    children: [
      { label: "웨딩안내", href: "/wedding" },
      { label: "웨딩홀", href: "/wedding/hall" },
      { label: "신부대기실", href: "/wedding/bride-room" },
      { label: "폐백실", href: "/wedding/pyebaek" },
      { label: "피로연장", href: "/wedding/reception" },
      { label: "필수사항", href: "/wedding/notice" },
    ],
  },
  {
    label: "연회",
    href: "/banquet",
    children: [
      { label: "연회안내", href: "/banquet" },
      { label: "소연회장", href: "/banquet/small" },
      { label: "대연회장", href: "/banquet/large" },
    ],
  },
  {
    label: "예약",
    href: "/reservation",
    children: [
      { label: "웨딩예약", href: "/reservation" },
      { label: "웨딩잔여타임", href: "/reservation/schedule" },
    ],
  },
  {
    label: "커뮤니티",
    href: "/community/event",
    children: [
      { label: "이벤트", href: "/community/event" },
      { label: "웨딩Tip", href: "/community/wedding-tip" },
      { label: "유실물 종합 안내", href: "/community/lost" },
      { label: "고객 설문조사 (웨딩)", href: "/community/survey/wedding" },
      { label: "고객 설문조사 (연회)", href: "/community/survey/banquet" },
    ],
  },
];
