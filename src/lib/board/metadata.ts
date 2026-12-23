import "server-only";
import type { Metadata } from "next";
import { BOARDS, type BoardKey } from "@/config/board";
import { parseId } from "./params";
import { getPost } from "./query";
import { notFound } from "next/navigation";

/** 게시글 상세 페이지 메타데이터 (제목·요약·대표 이미지) */
export async function postMetadata(
  board: BoardKey,
  id: string,
): Promise<Metadata> {
  const config = BOARDS[board];
  const postId = parseId(id);
  const post = postId ? await getPost(config.type, postId) : null;

  if (!post) notFound();

  const description =
    post.contentText.replace(/\s+/g, " ").trim().slice(0, 120) ||
    config.description;
  const image = post.contentHtml.match(/<img[^>]+src="([^"]+)"/)?.[1];
  const url = `${config.path}/${post.id}`;

  return {
    title: `${post.title} - ${config.label}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url,
      ...(image && { images: [image] }),
    },
  };
}
