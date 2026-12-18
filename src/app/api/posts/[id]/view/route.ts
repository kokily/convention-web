import { prisma } from "@/lib/db";
import { parseId } from "@/lib/board/params";

export async function POST(
  _request: Request,
  { params }: RouteContext<"/api/posts/[id]/view">,
) {
  const id = parseId((await params).id);
  if (id) {
    await prisma.post.updateMany({
      where: { id },
      data: { views: { increment: 1 } },
    });
  }
  return new Response(null, { status: 204 });
}
