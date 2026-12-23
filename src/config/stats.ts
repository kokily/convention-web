import { NAV } from "./nav";

// 유입 경로 이름 (그 외 사이트는 주소 그대로 표시)
export const SOURCE_LABEL: Record<string, string> = {
  "": "직접 방문·즐겨찾기",
  naver: "네이버",
  daum: "다음",
  google: "구글",
  bing: "빙",
  kakao: "카카오",
  instagram: "인스타그램",
  facebook: "페이스북",
  youtube: "유튜브",
};

// 페이지 주소 → 메뉴 이름 (통계 화면 표시용)
const PAGE_LABEL: Record<string, string> = Object.fromEntries([
  ["/", "메인"],
  ...NAV.flatMap((item) =>
    item.children.map((child) => [child.href, child.label]),
  ),
]);

export function pageLabel(path: string) {
  if (PAGE_LABEL[path]) return PAGE_LABEL[path];

  // 게시글 상세 (/community/event/12 → 이벤트 글)
  const parent = path.replace(/\/\d+$/, "");

  return parent !== path && PAGE_LABEL[parent]
    ? `${PAGE_LABEL[parent]} 글`
    : "";
}
