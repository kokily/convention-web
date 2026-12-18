import PostView from "@/components/board/PostView/PostView";
import BoardPage from "@/components/board/BoardPage/BoardPage";
import { postMetadata } from "@/lib/board/metadata";
import { parseListParams } from "@/lib/board/params";

export async function generateMetadata({
  params,
}: PageProps<"/community/event/[id]">) {
  return postMetadata("event", (await params).id);
}

export default function EventPostPage(
  props: PageProps<"/community/event/[id]">,
) {
  return (
    <BoardPage board="event">
      <Post {...props} />
    </BoardPage>
  );
}

async function Post({
  params,
  searchParams,
}: PageProps<"/community/event/[id]">) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  return <PostView board="event" id={id} params={parseListParams(query)} />;
}
