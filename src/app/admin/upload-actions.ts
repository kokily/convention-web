"use server";

import { randomUUID } from "node:crypto";
import { requireAdmin } from "@/lib/auth/dal";
import { createUploadUrl, PUBLIC_BASE } from "@/lib/storage";
import {
  FILE_EXTENSIONS,
  IMAGE_TYPES,
  MAX_FILE_SIZE,
  MAX_IMAGE_SIZE,
} from "@/lib/storage/keys";

type Fail = { ok: false; error: string };

/** 본문 이미지 업로드 준비: 올릴 주소와 올린 뒤 보일 주소 */
export async function createImageUpload(
  type: string,
  size: number,
): Promise<{ ok: true; uploadUrl: string; publicUrl: string } | Fail> {
  await requireAdmin();

  const extension = IMAGE_TYPES[type];
  if (!extension) {
    return {
      ok: false,
      error: "JPG, PNG, GIF, WebP 이미지만 올릴 수 있습니다.",
    };
  }
  if (size > MAX_IMAGE_SIZE) {
    return { ok: false, error: "이미지는 10MB까지 올릴 수 있습니다." };
  }

  const key = `images/${randomUUID()}.${extension}`;
  return {
    ok: true,
    uploadUrl: await createUploadUrl(key, type),
    publicUrl: `${PUBLIC_BASE}${key}`,
  };
}

/** 첨부파일 업로드 준비 */
export async function createFileUpload(
  fileName: string,
  size: number,
): Promise<
  { ok: true; uploadUrl: string; fileKey: string; contentType: string } | Fail
> {
  await requireAdmin();

  const extension = fileName.split(".").pop()?.toLowerCase() ?? "";
  if (!FILE_EXTENSIONS.includes(extension)) {
    return { ok: false, error: `${fileName}: 올릴 수 없는 파일 형식입니다.` };
  }
  if (size > MAX_FILE_SIZE) {
    return {
      ok: false,
      error: `${fileName}: 파일은 50MB까지 올릴 수 있습니다.`,
    };
  }

  const fileKey = `files/${randomUUID()}.${extension}`;
  const contentType = "application/octet-stream";
  return {
    ok: true,
    uploadUrl: await createUploadUrl(fileKey, contentType),
    fileKey,
    contentType,
  };
}
