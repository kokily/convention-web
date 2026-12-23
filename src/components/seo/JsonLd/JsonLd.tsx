import { SITE } from "@/config/site";

// 검색엔진이 업체 정보(이름·주소·전화·SNS)를 정확히 알 수 있게 하는 구조화 데이터
const DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "EventVenue"],
      "@id": `${SITE.url}/#venue`,
      name: SITE.name,
      alternateName: SITE.nameEn,
      description: SITE.description,
      url: SITE.url,
      telephone: SITE.tel,
      image: `${SITE.url}/images/main/hero-1.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "이태원로 22",
        addressLocality: "용산구",
        addressRegion: "서울특별시",
        postalCode: "04383",
        addressCountry: "KR",
      },
      sameAs: [SITE.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE.url}/#venue` },
    },
  ],
};

/** 메인 화면에 넣는 JSON-LD */
export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(DATA).replace(/</g, "\\u003c"),
      }}
    />
  );
}
