import type { SurveyType } from "@/generated/prisma/enums";

/**
 * 설문 문항 정의
 * - 선택지 value는 저장·통계에 쓰이는 값이라 한 번 정하면 바꾸지 말 것
 *   (선택지를 추가할 때는 새 value를 뒤에 붙이기)
 * - etc: true 인 선택지는 고르면 직접 입력칸이 열림
 */
export type Choice = { value: string; label: string; etc?: boolean };

export type Question =
  | {
      id: string;
      kind: "text";
      title: string;
      hint?: string;
      maxLength: number;
    }
  | { id: string; kind: "textarea"; title: string; maxLength: number }
  | {
      id: string;
      kind: "choice";
      title: string;
      choices: Choice[];
      required?: boolean;
      // 다른 문항에서 특정 값을 골랐을 때만 보이는 문항
      showIf?: { question: string; values: string[] };
    }
  | { id: string; kind: "rating"; title: string; required?: boolean };

export type SurveyKey = "wedding" | "banquet";

export type SurveyConfig = {
  type: SurveyType;
  label: string;
  path: string;
  description: string;
  questions: Question[];
};

// 5점 척도 (연회 만족도)
export const RATING: Choice[] = [
  { value: "1", label: "매우불만" },
  { value: "2", label: "불만" },
  { value: "3", label: "보통" },
  { value: "4", label: "만족" },
  { value: "5", label: "매우만족" },
];

const IDENTITY: Choice[] = [
  { value: "1", label: "현역 또는 군무원" },
  { value: "2", label: "예비역" },
  { value: "3", label: "공무원" },
  { value: "4", label: "공무직근로자" },
  { value: "5", label: "일반인" },
  { value: "6", label: "기타", etc: true },
];

const AFFILIATION: Choice[] = [
  { value: "1", label: "육군" },
  { value: "2", label: "해군" },
  { value: "3", label: "공군" },
  { value: "4", label: "해병대" },
  { value: "5", label: "국직" },
  { value: "6", label: "그 외", etc: true },
];

const FACTORS: Choice[] = [
  { value: "1", label: "인테리어" },
  { value: "2", label: "접근성 / 주차" },
  { value: "3", label: "피로연 음식" },
  { value: "4", label: "결혼식 비용" },
  { value: "5", label: "스·드·메 및 협력업체" },
  { value: "6", label: "기타", etc: true },
];

export const SURVEYS: Record<SurveyKey, SurveyConfig> = {
  wedding: {
    type: "WEDDING",
    label: "고객 설문조사 (웨딩)",
    path: "/community/survey/wedding",
    description:
      "국방컨벤션에서 예식을 올리신 고객님의 소중한 평가와 의견을 들려주세요.",
    questions: [
      {
        id: "date",
        kind: "text",
        title: "결혼식 날짜 및 시간",
        hint: "공개를 원치 않는 경우 기재하지 않으셔도 됩니다",
        maxLength: 100,
      },
      {
        id: "identity",
        kind: "choice",
        title: "군 관련자 신분은?",
        choices: IDENTITY,
        required: true,
      },
      {
        id: "affiliation",
        kind: "choice",
        title: "귀하의 소속은?",
        choices: AFFILIATION,
        required: true,
        showIf: { question: "identity", values: ["1", "2", "3", "4"] },
      },
      {
        id: "path",
        kind: "choice",
        title: "국방컨벤션을 알게 되신 경로는?",
        required: true,
        choices: [
          { value: "1", label: "가족 및 지인소개" },
          { value: "2", label: "하객 참석" },
          { value: "3", label: "인터넷 검색(블로그, 카페 등)" },
          { value: "4", label: "웨딩플래너 소개" },
          { value: "5", label: "기타", etc: true },
        ],
      },
      {
        id: "factor",
        kind: "choice",
        title: "웨딩홀 선택 시 가장 중요하게 고려한 요소는?",
        choices: FACTORS,
        required: true,
      },
      {
        id: "reason",
        kind: "choice",
        title: "국방컨벤션을 웨딩장소로 선택 시 고려한 요소는?",
        choices: FACTORS,
        required: true,
      },
      {
        id: "compare",
        kind: "choice",
        title: "국방컨벤션 이외에 비교했던 웨딩홀이 있다면?",
        choices: [
          { value: "1", label: "해군호텔W웨딩홀" },
          { value: "2", label: "공군회관(Sky컨벤션)" },
          { value: "3", label: "밀리토피아호텔" },
          { value: "4", label: "M플러스(군인공제회관)" },
          { value: "5", label: "일반 웨딩홀", etc: true },
          { value: "6", label: "기타", etc: true },
        ],
      },
      {
        id: "good",
        kind: "textarea",
        title: "국방컨벤션 웨딩홀의 장점은?",
        maxLength: 2000,
      },
      {
        id: "bad",
        kind: "textarea",
        title: "국방컨벤션 웨딩 진행 시 아쉬웠던 점은?",
        maxLength: 2000,
      },
      {
        id: "wish",
        kind: "textarea",
        title: "국방컨벤션에 바라는 점은?",
        maxLength: 2000,
      },
    ],
  },
  banquet: {
    type: "BANQUET",
    label: "고객 설문조사 (연회)",
    path: "/community/survey/banquet",
    description:
      "국방컨벤션에서 연회를 이용하신 고객님의 소중한 평가와 의견을 들려주세요.",
    questions: [
      {
        id: "event",
        kind: "text",
        title: "행사 날짜 및 행사명",
        hint: "공개를 원치 않는 경우 기재하지 않으셔도 됩니다",
        maxLength: 100,
      },
      {
        id: "identity",
        kind: "choice",
        title: "귀하의 신분은?",
        choices: IDENTITY,
        required: true,
      },
      {
        id: "affiliation",
        kind: "choice",
        title: "귀하의 소속은?",
        choices: AFFILIATION,
        required: true,
        showIf: { question: "identity", values: ["1", "2"] },
      },
      {
        id: "path",
        kind: "choice",
        title: "최초 국방컨벤션을 알게 되신 경로는?",
        required: true,
        choices: [
          { value: "1", label: "소개" },
          { value: "2", label: "손님으로 참석" },
          { value: "3", label: "인터넷 (인스타, 블로그 등)" },
          { value: "4", label: "국군복지단 복지포털" },
          { value: "5", label: "기타", etc: true },
        ],
      },
      {
        id: "service",
        kind: "rating",
        title: "컨벤션 직원에 대한 서비스 만족도는?",
        required: true,
      },
      {
        id: "food",
        kind: "rating",
        title: "음식에 대한 만족도는?",
        required: true,
      },
      {
        id: "facility",
        kind: "rating",
        title: "시설(접근성, 전망, 주차)에 대한 만족도는?",
        required: true,
      },
      {
        id: "revisit",
        kind: "rating",
        title: "재이용 의향은?",
        required: true,
      },
      { id: "opinion", kind: "textarea", title: "기타 의견", maxLength: 2000 },
    ],
  },
};

export const SURVEY_INTRO = {
  title: "여러분의 소중한 평가와 의견이 국방컨벤션 발전의 기초가 됩니다.",
  privacy:
    "※ 작성해주신 개인정보 및 설문내용은 영업참고 목적 외 일체 타용도로 활용하지 않습니다.",
};

/** 선택형 문항의 선택지 (rating은 5점 척도) */
export function choicesOf(question: Question): Choice[] {
  if (question.kind === "choice") return question.choices;
  if (question.kind === "rating") return RATING;
  return [];
}

/** 화면에 보일 문항 번호: 1, 2, 2-1, 3 … (조건부 문항은 앞 번호의 하위 번호) */
export function questionNumbers(questions: Question[]) {
  const numbers: Record<string, string> = {};
  let main = 0;
  let sub = 0;
  for (const q of questions) {
    if (q.kind === "choice" && q.showIf) {
      sub += 1;
      numbers[q.id] = `${main}-${sub}`;
    } else {
      main += 1;
      sub = 0;
      numbers[q.id] = String(main);
    }
  }
  return numbers;
}

/** 관리자 응답 목록 한 페이지 개수 */
export const SURVEY_PAGE_SIZE = 20;

/** 주소의 [survey] 값이 설문 종류인지 */
export function isSurveyKey(value: string): value is SurveyKey {
  return Object.hasOwn(SURVEYS, value);
}
