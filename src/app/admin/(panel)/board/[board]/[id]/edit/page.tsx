import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm/PostForm";
import { BOARDS, isBoardKey } from "@/config/board";
import { requireAdmin } from "@/lib/auth/dal";
import { parseId, parseListParams } from "@/lib/board/params";
import { getPost } from "@/lib/board/query";
import styles from "../../form.module.scss";

export const metadata: Metadata = {
  title: "글 수정",
};

export default async function EditPostPage({
  params,
  searchParams,
}: PageProps<"/admin/board/[board]/[id]/edit">) {
  await requireAdmin();
  const { board, id } = await params;
  if (!isBoardKey(board)) notFound();

  const postId = parseId(id);
  const post = postId ? await getPost(BOARDS[board].type, postId) : null;
  if (!post) notFound();

  const { page } = parseListParams(await searchParams);

  return (
    <>
      <h1 className={styles.title}>{BOARDS[board].label} · 글 수정</h1>
      <PostForm
        key={post.id}
        board={board}
        id={post.id}
        page={page}
        initialTitle={post.title}
        initialHtml={post.contentHtml}
        initialFiles={post.attachments.map(
          ({ id, fileName, fileKey, size }) => ({
            id,
            fileName,
            fileKey,
            size,
          }),
        )}
      />
    </>
  );
}
