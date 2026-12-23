// 메인 배너를 하나도 등록하지 않았을 때 보여줄 기본 슬라이드
export type HeroSlide = {
  key: string;
  src: string;
  alt: string;
  title: string;
  desc: string;
  linkUrl: string;
};

export const DEFAULT_SLIDES: HeroSlide[] = [
  {
    key: "default-1",
    src: "/images/main/hero-1.jpg",
    alt: "국방컨벤션 웨딩홀",
    title: "Elegant Wedding Hall",
    desc: "용산의 중심에서 시작하는 두 사람의 가장 빛나는 순간",
    linkUrl: "",
  },
  {
    key: "default-2",
    src: "/images/main/hero-2.jpg",
    alt: "국방컨벤션 연회장",
    title: "Your Special Day",
    desc: "정성을 다한 예식과 품격 있는 연회를 약속합니다",
    linkUrl: "",
  },
];
