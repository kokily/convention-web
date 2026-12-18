import Link from "next/link";
import BoardSearch from "@/components/board/BoardSearch/BoardSearch";
import Pagination from "@/components/board/Pagination/Pagination";
import { BOARDS, PAGE_SIZE, type BoardKey } from "@/config/board";
import { formatDate } from "@/lib/board/format";
import { listQuery, type ListParams } from "@/lib/board/params";
import { listPosts } from "@/lib/board/query";
import styles from "./BoardList.module.scss";

type Props = {
  board: BoardKey;
  params: ListParams;
};

export default async function BoardList({ board, params }: Props) {
  const config = BOARDS[board];
  const { rows, total, page, lastPage } = await listPosts(config.type, params);
  const { q, field } = params;

  return (
    <>
      <div className={styles.top}>
        <p className={styles.count}>
          전체 <strong>{total}</strong>건
        </p>
        <BoardSearch action={config.path} q={q} field={field} />
      </div>

      <ul className={styles.list}>
        <li className={styles.head} aria-hidden="true">
          <span className={styles.num}>번호</span>
          <span className={styles.title}>제목</span>
          <span className={styles.date}>작성일</span>
          <span className={styles.views}>조회</span>
        </li>

        {rows.map((row, i) => (
          <li key={row.id} className={styles.row}>
            <span className={styles.num}>
              {total - (page - 1) * PAGE_SIZE - i}
            </span>
            <Link
              href={`${config.path}/${row.id}${listQuery({ q, field, page })}`}
              className={styles.title}
            >
              {row.title}
              {row._count.attachments > 0 && (
                <span className={styles.file} aria-label="첨부파일 있음">
                  📎
                </span>
              )}
            </Link>
            <time
              className={styles.date}
              dateTime={row.createdAt.toISOString()}
            >
              {formatDate(row.createdAt)}
            </time>
            <span className={styles.views}>
              <span className={styles.mobileLabel}>조회 </span>
              {row.views.toLocaleString()}
            </span>
          </li>
        ))}

        {rows.length === 0 && (
          <li className={styles.empty}>
            {q ? "검색 결과가 없습니다." : "등록된 게시글이 없습니다."}
          </li>
        )}
      </ul>

      <Pagination
        page={page}
        lastPage={lastPage}
        href={(n) => `${config.path}${listQuery({ q, field, page: n })}`}
      />
    </>
  );
}
