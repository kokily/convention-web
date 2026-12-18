import type { Metadata } from "next";
import BoardList from "@/components/board/BoardList/BoardList";
import BoardPage from "@/components/board/BoardPage/BoardPage";
import { BOARDS } from "@/config/board";
import { parseListParams } from "@/lib/board/params";

export const metadata: Metadata = {
  title: BOARDS["wedding-tip"].label,
  description: BOARDS["wedding-tip"].description,
  alternates: { canonical: BOARDS["wedding-tip"].path },
};

export default function WeddingTipPage({
  searchParams,
}: PageProps<"/community/wedding-tip">) {
  return (
    <BoardPage board="wedding-tip">
      <List searchParams={searchParams} />
    </BoardPage>
  );
}

async function List({
  searchParams,
}: Pick<PageProps<"/community/wedding-tip">, "searchParams">) {
  const params = parseListParams(await searchParams);
  return <BoardList board="wedding-tip" params={params} />;
}
