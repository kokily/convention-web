export type BadgeColor = "line4" | "line6" | "blue" | "green" | "red" | "sky";
export type Note = { text: string; highlight?: boolean };

export const LOCATION_TEL = "02-748-0707 / 02-748-0709";

const MAP_QUERY = encodeURIComponent("국방컨벤션");

export const MAP_LINKS = [
  { label: "네이버 지도", href: `https://map.naver.com/p/search/${MAP_QUERY}` },
  { label: "카카오맵", href: `https://map.kakao.com/link/search/${MAP_QUERY}` },
];

/* ───── 교통안내 ───── */
export const SUBWAY: { line: string; color: BadgeColor; text: string }[] = [
  { line: "6호선", color: "line6", text: "삼각지역 13번 출구 400m" },
  { line: "4호선", color: "line4", text: "삼각지역 1번 출구 500m" },
];

export const BUS: { type: string; color: BadgeColor; lines: string[] }[] = [
  {
    type: "간선",
    color: "blue",
    lines: [
      "삼각지역 : 100, 150, 151, 152, 500, 501, 502, 504, 506, 507, 605, 742, 750A, 750B, 752",
      "전쟁기념관역 : 421, 740, 110A고려대, 110B국민대",
    ],
  },
  { type: "마을", color: "green", lines: ["용산03"] },
  { type: "광역", color: "red", lines: ["5101"] },
  { type: "공항", color: "sky", lines: ["6001"] },
];

export const CAR = [
  {
    from: "한강대교",
    text: "서울역 방면으로 오셔서 삼각지역 사거리에서 우회전 후 약 200m",
  },
  {
    from: "서울역",
    text: "한강대교 방면으로 오셔서 삼각지역 사거리에서 좌회전 후 약 200m",
  },
  {
    from: "반포대교",
    text: "이태원 방면으로 오셔서 녹사평역 사거리에서 좌회전 후 약 300m",
  },
  {
    from: "마포(공덕역)",
    text: "삼각지 고가차도를 넘어 삼각지역 사거리에서 직진 후 약 200m",
  },
];

export const VISITOR_NOTICE =
  "개인 승용차 이용 시 교통 혼잡 및 주차 어려움이 예상되오니 가급적 대중교통을 이용해 주시고, 차량 통제 등으로 불편함이 있더라도 널리 양해해 주시기 바랍니다.";

/* ───── 주차 ───── */
export const PARKING_FEES = [
  {
    label: "기본",
    weekday: { time: "30분", price: "2,000원" },
    weekend: { time: "30분", price: "3,000원" },
  },
  {
    label: "추가",
    weekday: { time: "30분당", price: "1,000원" },
    weekend: { time: "30분당", price: "1,500원" },
  },
];

export const PARKING_NOTES: Note[] = [
  { text: "예식 참석 하객은 2시간 무료 주차가 가능합니다.", highlight: true },
  {
    text: "웨딩카 및 혼주 차량은 총 3대까지 최대 6시간 무료 주차가 가능합니다.",
  },
  { text: "대형 차량(버스)은 1층 지상주차장에 주차해 주세요. (주차요원 통제)" },
  {
    text: "연회 및 대관 행사는 행사 종료 시까지 주차요금이 면제됩니다. 주차할인권을 받아 출차 시 제출해 주세요.",
  },
  { text: "입차 후 30분 이내 출차 시 주차요금이 면제됩니다." },
  { text: "주차 문의 : 02-748-0710 (야간·휴일 070-7758-1409)" },
];

/* ───── 운영시간 ───── */
export const HOURS = [
  { label: "연회", value: "화요일 ~ 금요일 09:00 ~ 21:00" },
  {
    label: "예식",
    value: "토요일 ~ 일요일 11:30 / 13:00 / 14:30 / 16:00 / 17:30",
  },
  {
    label: "예약 전화 문의",
    value: "화요일 ~ 금요일 09:00 ~ 17:00 / 주말 09:00 ~ 16:00",
  },
  {
    label: "예약 카카오톡 문의",
    value: "화요일 ~ 금요일 08:00 ~ 17:00 / 주말 08:00 ~ 16:00",
  },
];

export const HOURS_NOTES: Note[] = [
  {
    text: "방문 상담은 예약제로 진행됩니다. 전화 또는 카카오톡으로 사전 예약 후 방문해 주세요.",
  },
  { text: "운영시간은 상황에 따라 탄력적으로 운영되며 변경될 수 있습니다." },
  { text: "매주 월요일은 정기 휴관일입니다.", highlight: true },
];
