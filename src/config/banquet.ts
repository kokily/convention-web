import type { Membership, Note, Prices } from "./types";
import { SITE } from "./site";

/* ───── 연회장 ───── */
export const BANQUET_HALLS = [
  {
    floor: "1층",
    rooms: [{ name: "에메랄드홀", capacity: "약 140명", type: "예식장" }],
  },
  {
    floor: "2층",
    rooms: [
      {
        name: "태극홀",
        capacity: "210명 / 스탠딩뷔페 250명",
        type: "대연회장",
      },
      { name: "진주룸", capacity: "6~12명", type: "소연회장" },
      { name: "루비룸", capacity: "6~12명", type: "소연회장" },
      { name: "토파즈룸", capacity: "10~18명", type: "소연회장" },
      { name: "가네트룸", capacity: "10~30명", type: "소연회장" },
    ],
  },
  {
    floor: "3층",
    rooms: [
      {
        name: "충무홀",
        capacity: "240~310명 (뷔페라인 로비) / 스탠딩뷔페 250명",
        type: "대연회장",
      },
      {
        name: "화랑홀",
        capacity: "170명 / 스탠딩뷔페 200명",
        type: "대연회장",
      },
      { name: "비취룸", capacity: "10~30명", type: "소연회장" },
      { name: "매화", capacity: "6~12명", type: "폐백실" },
    ],
  },
];

/* ───── 이용대상 (웨딩과 기준이 다름) ───── */
export const BANQUET_MEMBERSHIP: Membership[] = [
  {
    grade: "회원",
    en: "Member",
    items: [
      { text: "현역 및 배우자의 가족 (직계 존·비속)" },
      { text: "군무원 및 가족 (직계 존·비속)" },
    ],
  },
  {
    grade: "준회원",
    en: "Associate",
    items: [
      { text: "예비역 (10년 이상 복무 후 전역한 군인)" },
      { text: "군에 종사하고 있는 공무직·파견직 근로자" },
      { text: "공무원 및 무관 후보생" },
      { text: "군 관련 국가유공자" },
      { text: "10년 이상 근무 후 퇴직한 군무원" },
      { text: "국방부 산하기관 및 연구소 직원" },
      { text: "지역 주민 (용산구민)" },
    ],
  },
  {
    grade: "일반회원",
    en: "General",
    items: [{ text: "회원 및 준회원이 아닌 분" }],
  },
];

/* ───── 이용안내 ───── */
// deposit이 없는 줄은 위 줄의 예약금 칸이 세로로 합쳐진(rowSpan) 자리
export const BANQUET_USAGE: {
  menu: string;
  people: string;
  deposit?: string;
  depositRows?: number;
}[] = [
  {
    menu: "세미나 대관",
    people: "소연회장 / 대연회장",
    deposit: "총 대관비용의 10%",
  },
  {
    menu: "뷔페",
    people: "50명 이상",
    deposit: "식대의 10% (31명 이상 예약 시)",
    depositRows: 2,
  },
  { menu: "세미뷔페", people: "31~49명" },
  { menu: "양식", people: "30명 이하", deposit: "-" },
  { menu: "중식", people: "30명 이하", deposit: "-" },
];

export const BANQUET_NOTES: Note[] = [
  {
    text: "소규모 친목 모임, 군 행사, 돌잔치, 회갑연, 향우회 등 각종 모임에 이용하실 수 있습니다.",
  },
  { text: "예약 전화 : 02-748-0707, 0709", highlight: true },
  { text: `예약금 계좌 : ${SITE.bankAccount} (국방컨벤션센터)` },
];

/* ───── 예약금 환불 규정 ───── */
export const BANQUET_REFUND = [
  {
    type: "대연회 (뷔페/대관)",
    deposit: "예상 이용금액의 10%",
    rules: [
      { when: "7일 이전 취소 시", result: "100% 환불" },
      { when: "6~3일 이전 취소 시", result: "예약금의 50% 환불" },
      { when: "2~1일 이전 취소 시", result: "예약금 전액 환수" },
      {
        when: "행사 당일 취소 또는 미통보 시",
        result: "식사/총 대관비용의 50% 지불",
      },
    ],
  },
  {
    type: "소연회장",
    deposit: "-",
    rules: [
      {
        when: "행사 당일 취소 또는 미통보 시",
        result: "식사/총 대관비용의 50% 지불",
      },
    ],
  },
];

/* ───── 메뉴 및 가격 ───── */
export const PRICE_TIERS = [
  { key: "member", label: "회원" },
  { key: "associate", label: "준회원" },
  { key: "general", label: "일반" },
] as const;

export const BUFFET: { types: string[]; prices: Prices } = {
  types: ["뷔페 (50~310명)", "세미뷔페 (31~49명)"],
  prices: { member: "48,000원", associate: "53,000원", general: "58,000원" },
};

const COURSE_A_PRICES: Prices = {
  member: "55,000원",
  associate: "61,000원",
  general: "68,000원",
};
const COURSE_B_PRICES: Prices = {
  member: "45,000원",
  associate: "50,000원",
  general: "55,000원",
};

export const COURSE_MENUS = [
  {
    cuisine: "양정식",
    en: "Western Course",
    courses: [
      {
        name: "Course A",
        prices: COURSE_A_PRICES,
        dishes: [
          "식전빵",
          "관자구이",
          "버섯 크림스프",
          "훈제연어 샐러드",
          "닭가슴살구이",
          "안심스테이크",
          "미니케이크 & 계절과일",
          "커피 또는 차",
        ],
      },
      {
        name: "Course B",
        prices: COURSE_B_PRICES,
        dishes: [
          "식전빵",
          "토마토 카프레제",
          "브로콜리 스프",
          "닭가슴살 샐러드",
          "연어구이",
          "등심스테이크",
          "계절과일",
          "커피 또는 차",
        ],
      },
    ],
  },
  {
    cuisine: "중정식",
    en: "Chinese Course",
    courses: [
      {
        name: "Course A",
        prices: COURSE_A_PRICES,
        dishes: [
          "삼색냉채",
          "송이 전복 죽통스프",
          "광동 샥스핀",
          "칠리새우",
          "중국식 큐브스테이크와 콩자장 소스",
          "식사 (짜장 또는 짬뽕)",
          "시미로",
        ],
      },
      {
        name: "Course B",
        prices: COURSE_B_PRICES,
        dishes: [
          "3품냉채",
          "송이 관자 죽통스프",
          "유산슬",
          "깐풍기",
          "양상추 소고기 굴소스 볶음",
          "식사 (짜장 또는 짬뽕)",
          "계절과일",
        ],
      },
    ],
  },
];

export const MENU_NOTES: Note[] = [
  { text: "세부 메뉴는 계절 등에 따라 달라질 수 있습니다." },
  { text: "모든 금액은 부가세 포함입니다." },
];
