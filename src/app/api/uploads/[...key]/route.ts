import { getSession } from "@/lib/auth/session";
import { isS3, readLocal, writeLocal } from "@/lib/storage";
import { CONTENT_TYPES, KEY_PATTERN, MAX_FILE_SIZE } from "@/lib/storage/keys";

/**
 * 개발용 로컬 업로드 (S3를 쓰는 운영 환경에서는 404)
 * PUT /api/uploads/images/<uuid>.jpg  → 저장 (관리자만)
 * GET /api/uploads/images/<uuid>.jpg  → 보기, ?name=파일명 이면 내려받기
 */
type Context = RouteContext<"/api/uploads/[...key]">;

async function getKey({ params }: Context) {
  if (isS3) return null;
  const key = (await params).key.join("/");
  return KEY_PATTERN.test(key) ? key : null;
}

export async function PUT(request: Request, context: Context) {
  const key = await getKey(context);
  if (!key) return new Response("Not Found", { status: 404 });

  if (!(await getSession())) {
    return new Response("Unauthorized", { status: 401 });
  }

  const data = Buffer.from(await request.arrayBuffer());
  if (data.length > MAX_FILE_SIZE) {
    return new Response("Too Large", { status: 413 });
  }

  await writeLocal(key, data);
  return new Response(null, { status: 204 });
}

export async function GET(request: Request, context: Context) {
  const key = await getKey(context);
  if (!key) return new Response("Not Found", { status: 404 });

  try {
    const data = await readLocal(key);
    const extension = key.split(".").pop() ?? "";
    const name = new URL(request.url).searchParams.get("name");

    const headers = new Headers({
      "Content-Type": CONTENT_TYPES[extension] ?? "application/octet-stream",
    });
    if (name) {
      headers.set(
        "Content-Disposition",
        `attachment; filename*=UTF-8''${encodeURIComponent(name)}`,
      );
    }
    return new Response(data, { headers });
  } catch {
    return new Response("Not Found", { status: 404 });
  }
}
