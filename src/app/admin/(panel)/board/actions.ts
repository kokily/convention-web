"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/dal";
import { BOARDS, type BoardKey } from "@/config/board";
import { cleanHtml, toPlainText } from "@/lib/board/html";
import { listQuery } from "@/lib/board/params";
import { deleteObjects, imageKeysIn } from "@/lib/storage";
import { KEY_PATTERN } from "@/lib/storage/keys";
import type { AttachmentInput } from "@/lib/storage/upload";

function isAttachment(value: unknown): value is AttachmentInput {
  const file = value as AttachmentInput;
  return (
    typeof file?.fileName === "string" &&
    file.fileName.length > 0 &&
    file.fileName.length <= 255 &&
    Number.isInteger(file?.size) &&
    typeof file?.fileKey === "string" &&
    file.fileKey.startsWith("files/") &&
    KEY_PATTERN.test(file.fileKey)
  );
}

function parseAttachments(value: FormDataEntryValue | null) {
  try {
    const parsed: unknown = JSON.parse(String(value ?? "[]"));
    return Array.isArray(parsed) ? parsed.filter(isAttachment) : [];
  } catch {
    return [];
  }
}

/** 글 저장 (id가 없으면 새 글). 오류 문구를 돌려주거나, 성공하면 목록으로 이동 */
export async function savePost(
  board: BoardKey,
  id: number | null,
  page: number,
  _prev: string | null,
  formData: FormData,
): Promise<string | null> {
  await requireAdmin();
  const config = BOARDS[board];

  const title = String(formData.get("title") ?? "").trim();
  const contentHtml = cleanHtml(String(formData.get("contentHtml") ?? ""));
  const contentText = toPlainText(contentHtml);
  const files = parseAttachments(formData.get("attachments"));

  if (!title) return "제목을 입력해 주세요.";
  if (title.length > 200) return "제목은 200자까지 입력할 수 있습니다.";
  if (!contentText && !contentHtml.includes("<img")) {
    return "본문을 입력해 주세요.";
  }

  const previous = id
    ? await prisma.post.findFirst({
        where: { id, board: config.type },
        include: { attachments: true },
      })
    : null;
  if (id && !previous)
    return "글을 찾을 수 없습니다. 이미 삭제되었을 수 있습니다.";

  const nextKeys = new Set(files.map((file) => file.fileKey));
  const currentKeys = new Set(previous?.attachments.map((f) => f.fileKey));
  const removedFiles = (previous?.attachments ?? []).filter(
    (file) => !nextKeys.has(file.fileKey),
  );

  await prisma.$transaction(async (tx) => {
    const values = { title, contentHtml, contentText };
    const post = previous
      ? await tx.post.update({ where: { id: previous.id }, data: values })
      : await tx.post.create({ data: { ...values, board: config.type } });

    await tx.attachment.deleteMany({
      where: { id: { in: removedFiles.map((file) => file.id) } },
    });
    await tx.attachment.createMany({
      data: files
        .filter((file) => !currentKeys.has(file.fileKey))
        .map(({ fileName, fileKey, size }) => ({
          postId: post.id,
          fileName,
          fileKey,
          size,
        })),
    });
  });

  // 빠진 첨부파일, 본문에서 지운 이미지는 저장소에서도 삭제
  const nextImages = new Set(imageKeysIn(contentHtml));
  const removedImages = imageKeysIn(previous?.contentHtml ?? "").filter(
    (key) => !nextImages.has(key),
  );
  await deleteObjects([
    ...removedFiles.map((file) => file.fileKey),
    ...removedImages,
  ]);

  redirect(`/admin/board/${board}${listQuery({ page })}`);
}

/** 글 삭제 (첨부파일·본문 이미지까지) */
export async function deletePost(board: BoardKey, id: number) {
  await requireAdmin();

  const post = await prisma.post.findFirst({
    where: { id, board: BOARDS[board].type },
    include: { attachments: true },
  });
  if (!post) return;

  await prisma.post.delete({ where: { id: post.id } });
  await deleteObjects([
    ...post.attachments.map((file) => file.fileKey),
    ...imageKeysIn(post.contentHtml),
  ]);

  refresh();
}
