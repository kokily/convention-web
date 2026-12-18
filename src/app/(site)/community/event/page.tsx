import type { Metadata } from "next";
import BoardList from "@/components/board/BoardList/BoardList";
import BoardPage from "@/components/board/BoardPage/BoardPage";
import { BOARDS } from "@/config/board";
import { parseListParams } from "@/lib/board/params";

export const metadata: Metadata = {
  title: BOARDS.event.label,
  description: BOARDS.event.description,
  alternates: { canonical: BOARDS.event.path },
};

export default function EventPage({
  searchParams,
}: PageProps<"/community/event">) {
  return (
    <BoardPage board="event">
      <List searchParams={searchParams} />
    </BoardPage>
  );
}

async function List({
  searchParams,
}: Pick<PageProps<"/community/event">, "searchParams">) {
  const params = parseListParams(await searchParams);
  return <BoardList board="event" params={params} />;
}
