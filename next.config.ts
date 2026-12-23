import type { NextConfig } from "next";

// 운영(S3)에서는 배너 이미지를 S3에서 가져와 크기·형식을 최적화
const bucket = process.env.S3_BUCKET;
const region = process.env.AWS_REGION ?? "ap-northeast-2";

// 메타태그를 처음 HTML에 바로 넣어줘야 하는 수집 프로그램
// (Next 기본 목록 + 다음 Daumoa, 카카오톡 링크 미리보기. 설정하면 기본 목록을 대신하므로 기본 목록도 함께 적음)
const HTML_LIMITED_BOTS =
  /[\w-]-Google|Google-[\w-]|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|Daumoa|kakaotalk-scrap/i;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  htmlLimitedBots: HTML_LIMITED_BOTS,
  images: {
    remotePatterns: bucket
      ? [
          {
            protocol: "https",
            hostname: `${bucket}.s3.${region}.amazonaws.com`,
            pathname: "/images/**",
          },
        ]
      : [],
  },
};

export default nextConfig;
