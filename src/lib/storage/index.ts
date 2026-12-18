import "server-only";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

/**
 * 파일 저장소
 * - S3_BUCKET이 있으면 AWS S3 (운영)
 * - 없으면 프로젝트의 uploads/ 폴더 (개발)
 */
const bucket = process.env.S3_BUCKET;
const region = process.env.AWS_REGION ?? "ap-northeast-2";

export const isS3 = Boolean(bucket);

const LOCAL_DIR = path.join(process.cwd(), "uploads");
const LOCAL_BASE = "/api/uploads/";

/** 본문 이미지가 공개되는 주소의 앞부분 */
export const PUBLIC_BASE = isS3
  ? `https://${bucket}.s3.${region}.amazonaws.com/`
  : LOCAL_BASE;

let client: S3Client | null = null;
function s3() {
  client ??= new S3Client({
    region,
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });
  return client;
}

/** 브라우저가 파일을 직접 올릴 주소 (PUT) */
export async function createUploadUrl(key: string, contentType: string) {
  if (!isS3) return `${LOCAL_BASE}${key}`;

  return getSignedUrl(
    s3(),
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn: 300 },
  );
}

/** 첨부파일 내려받기 주소 (원래 파일 이름으로 저장되게) */
export async function createDownloadUrl(key: string, fileName: string) {
  if (!isS3) {
    return `${LOCAL_BASE}${key}?name=${encodeURIComponent(fileName)}`;
  }

  return getSignedUrl(
    s3(),
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
      ResponseContentDisposition: `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`,
    }),
    { expiresIn: 60 },
  );
}

/** 파일 삭제 (실패해도 글 저장은 막지 않고 로그만 남김) */
export async function deleteObjects(keys: string[]) {
  const results = await Promise.allSettled(
    keys.map((key) =>
      isS3
        ? s3().send(new DeleteObjectCommand({ Bucket: bucket, Key: key }))
        : rm(localPath(key), { force: true }),
    ),
  );

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("파일 삭제 실패", result.reason);
    }
  }
}

/** 본문 HTML에 들어 있는 우리 저장소 이미지의 key 목록 */
export function imageKeysIn(html: string) {
  return [...html.matchAll(/<img[^>]+src="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((src) => src.startsWith(PUBLIC_BASE))
    .map((src) => src.slice(PUBLIC_BASE.length));
}

/* ───── 개발용 로컬 저장소 ───── */

function localPath(key: string) {
  return path.join(LOCAL_DIR, key);
}

export async function writeLocal(key: string, data: Buffer) {
  await mkdir(path.dirname(localPath(key)), { recursive: true });
  await writeFile(localPath(key), data);
}

export async function readLocal(key: string) {
  return readFile(localPath(key));
}
