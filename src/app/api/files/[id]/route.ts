import { prisma } from "@/lib/db";
import { parseId } from "@/lib/board/params";
import { createDownloadUrl } from "@/lib/storage";

/** 첨부파일 내려받기: 저장소의 실제 주소로 보내줌 */
export async function GET(
  request: Request,
  { params }: RouteContext<"/api/files/[id]">,
) {
  const id = parseId((await params).id);
  const file = id
    ? await prisma.attachment.findUnique({ where: { id } })
    : null;

  if (!file) return new Response("Not Found", { status: 404 });

  const url = await createDownloadUrl(file.fileKey, file.fileName);
  return new Response(null, {
    status: 302,
    headers: {
      Location: new URL(url, request.url).toString(),
      "Cache-Control": "no-store",
    },
  });
}
