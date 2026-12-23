import type { NextConfig } from "next";

const bucket = process.env.S3_BUCKET;
const region = process.env.AWS_REGION ?? "ap-northeast-2";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
