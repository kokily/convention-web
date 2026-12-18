import type { GalleryImage } from "./types";

export type Space = {
  slug: string; // 주소 (/wedding/{slug})
  title: string; // 메뉴 이름 (브라우저 탭 제목)
  en: string;
  name: string; // 실제 공간 이름
  facilities?: string;
  images: GalleryImage[];
};

// "/images/wedding/hall", 3, "에메랄드홀"
//   → hall-1.jpg ~ hall-3.jpg 경로와 대체 텍스트를 자동 생성
function photos(path: string, count: number, alt: string): GalleryImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `${path}-${i + 1}.jpg`,
    alt: `${alt} 사진 ${i + 1}`,
  }));
}

export const WEDDING_SPACES: Space[] = [
  {
    slug: "hall",
    title: "웨딩홀",
    en: "Wedding Hall",
    name: "1층 에메랄드홀",
    facilities:
      "조명, 유무선 마이크, 음향장비, 그랜드피아노, 빔프로젝터, 대형 스크린",
    images: photos("/images/wedding/hall", 3, "에메랄드홀"),
  },
  {
    slug: "bride-room",
    title: "신부대기실",
    en: "Bride Room",
    name: "1층 신부대기실",
    images: photos("/images/wedding/bride-room", 2, "신부대기실"),
  },
  {
    slug: "pyebaek",
    title: "폐백실",
    en: "Pyebaek Room",
    name: "3층 매화홀",
    images: photos("/images/wedding/pyebaek", 1, "매화홀 폐백실"),
  },
  {
    slug: "reception",
    title: "피로연장",
    en: "Reception Hall",
    name: "2층 태극홀 / 3층 충무홀",
    images: photos("/images/wedding/reception", 2, "피로연장"),
  },
];

export const BANQUET_SPACES: Space[] = [
  {
    slug: "small",
    title: "소연회장",
    en: "Small Banquet Room",
    name: "2층 · 3층 소연회장",
    images: [
      {
        src: "/images/banquet/small-1.jpg",
        alt: "가네트룸",
        caption: "가네트룸",
      },
      { src: "/images/banquet/small-2.jpg", alt: "루비룸", caption: "루비룸" },
      { src: "/images/banquet/small-3.jpg", alt: "진주룸", caption: "진주룸" },
      {
        src: "/images/banquet/small-4.jpg",
        alt: "토파즈룸",
        caption: "토파즈룸",
      },
      { src: "/images/banquet/small-5.jpg", alt: "매화", caption: "매화" },
    ],
  },
  {
    slug: "large",
    title: "대연회장",
    en: "Grand Banquet Hall",
    name: "2층 태극홀 · 3층 충무홀 · 화랑홀",
    facilities: "조명, 유무선 마이크, 음향장비, 빔프로젝터, 대형 스크린",
    images: photos("/images/banquet/large", 6, "대연회장"),
  },
];
