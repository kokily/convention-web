// 옛 홈페이지(PHP) 주소 → 새 주소 (검색엔진·즐겨찾기로 들어오는 사람을 위해 301 이동)
// 주소는 모두 소문자로 적음 (대소문자 구분 없이 비교)

const PAGES: Record<string, string> = {
  "/kor": "/",
  "/kor/main": "/",
  "/kor/main/index.php": "/",
  "/kor/about/index.php": "/about",
  "/kor/about/location.php": "/about/location",
  "/kor/wedding/index.php": "/wedding",
  "/kor/wedding/notice.php": "/wedding/notice",
  "/kor/banquet/index.php": "/banquet",
  "/kor/reservation/index.php": "/reservation",
  "/kor/reservation/schedule.php": "/reservation/schedule",
  "/kor/community/index.php": "/community/event",
  "/kor/community/weddingtip.php": "/community/wedding-tip",
  "/kor/community/lost.php": "/community/lost",
  "/kor/community/survey01.php": "/community/survey/wedding",
  "/kor/community/survey02.php": "/community/survey/banquet",
  "/kor/service/privacy.php": "/privacy",
  "/kor/service/privacy_old.php": "/privacy",
  "/kor/service/privacy_old2.php": "/privacy",
};

// 갤러리는 ?param= 번호로 공간을 나눴음
const GALLERIES: Record<string, Record<string, string>> = {
  "/kor/wedding/gallery.php": {
    "1": "/wedding/hall",
    "2": "/wedding/bride-room",
    "3": "/wedding/pyebaek",
    "4": "/wedding/reception",
  },
  "/kor/banquet/gallery.php": {
    "1": "/banquet/small",
    "2": "/banquet/large",
  },
};

/**
 * 옛 주소의 새 주소. /kor 아래인데 모르는 주소는 첫 화면으로.
 * (옛 게시글 번호는 새 게시판과 달라서 글 주소는 게시판 목록으로 보냄)
 */
export function oldUrlTarget(pathname: string, searchParams: URLSearchParams) {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";

  const gallery = GALLERIES[path];
  if (gallery)
    return (
      gallery[searchParams.get("param") ?? ""] ?? Object.values(gallery)[0]
    );

  return PAGES[path] ?? "/";
}
