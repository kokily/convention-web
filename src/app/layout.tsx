import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond } from "next/font/google";
import { SITE } from "@/config/site";
import "@/styles/globals.scss";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "국방컨벤션",
    "용산 웨딩홀",
    "용산구 웨딩홀",
    "국방회관",
    "피로연장",
    "연회장",
    "스드메",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    // 카카오톡·SNS로 주소를 보낼 때 보이는 대표 이미지
    images: [{ url: "/images/main/hero-1.jpg", alt: SITE.name }],
  },
  formatDetection: {
    telephone: false,
  },
  // 네이버 서치어드바이저·구글 서치콘솔 소유확인 (값은 .env에, 없으면 태그를 넣지 않음)
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.NAVER_SITE_VERIFICATION
      ? { "naver-site-verification": process.env.NAVER_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
