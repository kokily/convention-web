import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import type { BoardType } from "@/generated/prisma/enums";
import type { ListParams } from "./params";
import { cache } from "react";
import { prisma } from "@/lib/db";
import { PAGE_SIZE } from "@/config/board";

function searchWhere(board: BoardType, { q, field }: ListParams) {
  const where: Prisma.PostWhereInput = { board };
  if (!q) return where;

  const title = { title: { contains: q, mode: "insensitive" as const } };
  const content = {
    contentText: { contains: q, mode: "insensitive" as const },
  };

  if (field === "title") return { ...where, ...title };
  if (field === "content") return { ...where, ...content };
  return { ...where, OR: [title, content] };
}

/** 게시판 목록 (검색·페이지) */
export async function listPosts(board: BoardType, params: ListParams) {
  const where = searchWhere(board, params);

  const total = await prisma.post.count({ where });
  const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(params.page, lastPage);

  const rows = await prisma.post.findMany({
    where,
    select: {
      id: true,
      title: true,
      views: true,
      createdAt: true,
      _count: { select: { attachments: true } },
    },
    orderBy: { id: "desc" },
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  });

  return { rows, total, page, lastPage };
}

/** 게시글 하나 (다른 게시판 글이면 null). 메타데이터와 본문이 같이 써서 한 요청에 한 번만 조회 */
export const getPost = cache(async (board: BoardType, id: number) => {
  return prisma.post.findFirst({
    where: { id, board },
    include: { attachments: { orderBy: { id: "asc" } } },
  });
});

/** 이전글 · 다음글 */
export async function getAdjacent(board: BoardType, id: number) {
  const select = { id: true, title: true };
  const [prev, next] = await Promise.all([
    prisma.post.findFirst({
      where: { board, id: { lt: id } },
      select,
      orderBy: { id: "desc" },
    }),
    prisma.post.findFirst({
      where: { board, id: { gt: id } },
      select,
      orderBy: { id: "asc" },
    }),
  ]);
  return { prev, next };
}
