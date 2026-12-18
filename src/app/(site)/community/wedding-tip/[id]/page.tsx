import PostView from "@/components/board/PostView/PostView";
import BoardPage from "@/components/board/BoardPage/BoardPage";
import { postMetadata } from "@/lib/board/metadata";
import { parseListParams } from "@/lib/board/params";

export async function generateMetadata({
  params,
}: PageProps<"/community/wedding-tip/[id]">) {
  return postMetadata("wedding-tip", (await params).id);
}

export default function WeddingTipPostPage(
  props: PageProps<"/community/wedding-tip/[id]">,
) {
  return (
    <BoardPage board="wedding-tip">
      <Post {...props} />
    </BoardPage>
  );
}

async function Post({
  params,
  searchParams,
}: PageProps<"/community/wedding-tip/[id]">) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  return (
    <PostView board="wedding-tip" id={id} params={parseListParams(query)} />
  );
}
