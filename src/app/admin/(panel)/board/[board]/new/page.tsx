import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm/PostForm";
import { BOARDS, isBoardKey } from "@/config/board";
import { requireAdmin } from "@/lib/auth/dal";
import { parseListParams } from "@/lib/board/params";
import styles from "../form.module.scss";

export const metadata: Metadata = {
  title: "새 글",
};

export default async function NewPostPage({
  params,
  searchParams,
}: PageProps<"/admin/board/[board]/new">) {
  await requireAdmin();
  const { board } = await params;
  if (!isBoardKey(board)) notFound();
  const { page } = parseListParams(await searchParams);

  return (
    <>
      <h1 className={styles.title}>{BOARDS[board].label} · 새 글</h1>
      <PostForm board={board} page={page} />
    </>
  );
}
