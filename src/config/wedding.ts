import type { Note } from "./types";

/* ───── 이용대상 ───── */
type MemberItem = { text: string; sub?: string[] };

export const MEMBERSHIP: { grade: string; en: string; items: MemberItem[] }[] =
  [
    {
      grade: "회원",
      en: "Member",
      items: [
        { text: "현역 및 배우자의 가족 (직계 존·비속)" },
        { text: "군무원의 가족 (직계 존·비속)" },
      ],
    },
    {
      grade: "준회원",
      en: "Associate",
      items: [
        {
          text: "본인 기준 (4촌 이내 친척)",
          sub: [
            "현역 및 배우자",
            "예비역 (10년 이상 복무 후 전역한 군인)",
            "군 관련 국가유공자",
            "10년 이상 근무 후 퇴직한 군무원",
          ],
        },
        { text: "군에 종사하고 있는 공무·파견직 근로자" },
        { text: "공무원 및 무관 후보생" },
        { text: "국방부 산하기관 및 연구소 직원" },
        { text: "지역주민 (용산 구민 직계 존·비속)" },
      ],
    },
    {
      grade: "일반회원",
      en: "General",
      items: [{ text: "회원 및 준회원이 아닌 분" }],
    },
  ];

/* ───── 웨딩시간 ───── */
export const WEDDING_TIMES = [
  { wedding: "11:30", reception: "11:00 ~ 13:15" },
  { wedding: "13:00", reception: "12:30 ~ 14:45" },
  { wedding: "14:30", reception: "14:00 ~ 16:15" },
  { wedding: "16:00", reception: "15:30 ~ 17:45" },
  { wedding: "17:30", reception: "17:00 ~ 19:15" },
];

export const WEDDING_PARKING_NOTES: Note[] = [
  {
    text: "다음 예식 손님의 원활한 행사 진행을 위해 하객 무료 주차는 2시간으로 제한됩니다.",
    highlight: true,
  },
  { text: "2시간 초과 시 주차요금이 발생합니다. (30분당 1,500원)" },
  {
    text: "웨딩카 및 혼주 차량은 총 3대까지 최대 6시간 무료 주차가 가능합니다.",
  },
];

/* ───── 예약절차 ───── */
export const PROCESS = [
  {
    title: "예약 접수",
    desc: "1년 전부터 월 단위로, 매월 1일 오전 9시부터 전화 선착순 접수 (1일이 휴관일이면 다음 영업일 오전 9시)",
  },
  {
    title: "증빙서류 제출",
    desc: "회원·준회원은 웨딩일 기준으로 자격 확인 서류를 제출합니다.",
  },
  {
    title: "전자계약서 작성",
    desc: "전화 예약 접수 후 1주일 이내에 작성합니다. (별도 안내)",
  },
  {
    title: "계약금 입금",
    desc: "예약 후 1주일 이내에 계약금(예약금)을 입금하면 예약이 확정됩니다.",
  },
];

export const DOCUMENTS = [
  {
    target: "현역 / 공무원",
    docs: "복무확인서 또는 재직증명서 및 가족 확인 가능 서류 (소속/직책 확인)",
  },
  {
    target: "군무원",
    docs: "재직증명서 및 가족 확인 가능 서류 (소속/직책 확인)",
  },
  {
    target: "예비역 / 기타",
    docs: "전역/연금증, 유공자증 및 가족 확인 가능 서류 (최종 근무지/직책 확인)",
  },
];

export const DEPOSIT = {
  amount: "90만원",
  account: "하나은행 105-910025-90004",
  warning:
    "예약일로부터 1주일 이내에 전자계약서 작성 및 계약금(예약금) 입금이 되지 않으면 예약이 취소됩니다.",
};

/* ───── 환불 및 배상 ───── */
export const REFUND_LAW_URL =
  "https://www.law.go.kr/행정규칙/소비자분쟁해결기준";

export const REFUND = [
  { period: "예식 150일 전까지 (~150일)", rule: "계약금 환급" },
  {
    period: "예식 60일 전까지 (149~60일)",
    rule: "계약금 환급 및 총비용의 10% 배상",
  },
  {
    period: "예식 30일 전까지 (59~30일)",
    rule: "계약금 환급 및 총비용의 20% 배상",
  },
  {
    period: "예식 10일 전까지 (29~10일)",
    rule: "계약금 환급 및 총비용의 40% 배상",
  },
  {
    period: "예식 1일 전까지 (9~1일)",
    rule: "계약금 환급 및 총비용의 50% 배상",
  },
  { period: "예식 당일", rule: "계약금 환급 및 총비용의 70% 배상" },
];

export const REFUND_NOTES: Note[] = [
  {
    text: "총비용이란 연회비용(연회 음식, 음주류 등)과 예식비용(예식장 대관료, 부대시설, 부대서비스, 부대물품 등)을 말합니다.",
  },
  {
    text: "웨딩일 변경 시에도 계약 해제와 동일하게 환불 및 배상 규정이 적용됩니다.",
  },
  {
    text: "계약 체결일로부터 15일 이내는 숙려기간으로, 잔여일에 관계없이 언제든지 철회할 수 있습니다.",
    highlight: true,
  },
  {
    text: "위약금 기준 비용은 웨딩비용·식대 모두 할인가가 아닌 일반회원 금액으로 적용됩니다.",
  },
];

/* ───── 협력업체 ───── */
export const PARTNERS = [
  {
    category: "사진 / 드레스",
    items: [
      {
        name: "라렌클레어 (라비쥬마리에)",
        image: "/images/sub/partner-laviju.jpg",
        url: "https://blog.naver.com/laviju",
        address: "서울시 강남구 강남대로 128길 70, 동우빌딩 5층",
        contacts: ["02-542-2928 (매주 월요일 휴관)"],
      },
      {
        name: "스튜디오 아이리스",
        image: "/images/sub/partner-iris.jpg",
        url: "http://www.studioiris.com",
        address: "서울시 용산구 독서당로 81-1 아이리스 프라자",
        contacts: ["02-790-7888 (매주 화요일 휴관)"],
      },
    ],
  },
  {
    category: "부케 / 연주",
    items: [
      {
        name: "늘꽃사랑",
        image: "/images/sub/partner-flower.jpg",
        url: "http://www.wedflower.co.kr/",
        address: "서울시 강남구 신사동 628-39 1F",
        contacts: [
          "문의 : 02-529-9494",
          "신청 : 02-748-0707, 0709 (컨벤션 주문)",
        ],
      },
    ],
  },
];

/* ───── 필수사항 ───── */
export const ESSENTIALS = [
  {
    category: "뷔페",
    items: [
      {
        name: "대인 (8세 이상)",
        desc: "메뉴는 계절 및 수급 상황에 따라 변경될 수 있습니다.",
      },
    ],
  },
  {
    category: "음·주류",
    items: [{ name: "음료·소주·맥주", desc: "1인당 2,000원" }],
  },
  {
    category: "부대사용",
    items: [
      { name: "웨딩홀 사용", desc: "웨딩홀 사용 (대관료)" },
      { name: "꽃장식", desc: "웨딩홀, 신부대기실, 포토테이블" },
      { name: "폐백실 사용", desc: "폐백용품 + 폐백의상 (수모비 별도)" },
      { name: "시스템 이용", desc: "DVD 스크린, 음향, 특수조명" },
      { name: "혼구용품", desc: "장갑, 성혼선언문, 혼인서약서, 방명록 등" },
      { name: "편의시설 사용", desc: "메이크업실, 환복실, 혼주대기실" },
    ],
  },
];
