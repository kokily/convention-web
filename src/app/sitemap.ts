import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { BOARDS } from "@/config/board";
import { NAV } from "@/config/nav";
import { SITE } from "@/config/site";
import { prisma } from "@/lib/db";

/** /sitemap.xml - 검색엔진에 알려줄 페이지 목록 (1시간마다 새로 만듦) */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const pages = new Set([
    "/",
    ...NAV.flatMap((item) => item.children.map((c) => c.href)),
    "/privacy",
  ]);

  const staticEntries: MetadataRoute.Sitemap = [...pages].map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  // 이벤트·웨딩Tip 게시글
  const boards = Object.values(BOARDS);
  const posts = await prisma.post.findMany({
    select: { id: true, board: true, updatedAt: true },
    orderBy: { id: "desc" },
    take: 1000,
  });

  const postEntries: MetadataRoute.Sitemap = posts.flatMap((post) => {
    const board = boards.find((b) => b.type === post.board);
    return board
      ? [
          {
            url: `${SITE.url}${board.path}/${post.id}`,
            lastModified: post.updatedAt,
            priority: 0.5,
          },
        ]
      : [];
  });

  return [...staticEntries, ...postEntries];
}
