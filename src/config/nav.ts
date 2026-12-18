export type NavChild = { label: string; href: string };

export type NavItem = {
  key: string; // 배너 이미지 파일명 (/images/sub/{key}.jpg)
  label: string;
  en: string; // 배너 영문 제목
  slogan: string; // 배너 슬로건
  href: string;
  children: NavChild[];
};

export const NAV: NavItem[] = [
  {
    key: "about",
    label: "국방컨벤션",
    en: "About MND",
    slogan: "당신의 특별한 웨딩을 위해 국방컨벤션이 함께합니다.",
    href: "/about",
    children: [
      { label: "국방컨벤션 소개", href: "/about" },
      { label: "오시는길", href: "/about/location" },
    ],
  },
  {
    key: "wedding",
    label: "웨딩",
    en: "Wedding",
    slogan: "평생 기억될 하루를 위한 품격 있는 공간",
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
    key: "banquet",
    label: "연회",
    en: "Banquet",
    slogan: "격조 있는 연회와 행사를 위한 최적의 공간",
    href: "/banquet",
    children: [
      { label: "연회안내", href: "/banquet" },
      { label: "소연회장", href: "/banquet/small" },
      { label: "대연회장", href: "/banquet/large" },
    ],
  },
  {
    key: "reservation",
    label: "예약",
    en: "Reservation",
    slogan: "두 사람의 소중한 날을 미리 준비하세요.",
    href: "/reservation",
    children: [
      { label: "웨딩예약", href: "/reservation" },
      { label: "웨딩잔여타임", href: "/reservation/schedule" },
    ],
  },
  {
    key: "community",
    label: "커뮤니티",
    en: "Community",
    slogan: "국방컨벤션의 새로운 소식을 전해드립니다.",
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
