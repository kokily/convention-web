import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BoardSearch from "@/components/board/BoardSearch/BoardSearch";
import Pagination from "@/components/board/Pagination/Pagination";
import DeleteButton from "@/components/admin/DeleteButton/DeleteButton";
import { BOARDS, PAGE_SIZE, isBoardKey } from "@/config/board";
import { requireAdmin } from "@/lib/auth/dal";
import { formatDate } from "@/lib/board/format";
import { listQuery, parseListParams } from "@/lib/board/params";
import { listPosts } from "@/lib/board/query";
import { deletePost } from "../actions";
import styles from "./page.module.scss";

export async function generateMetadata({
  params,
}: PageProps<"/admin/board/[board]">): Promise<Metadata> {
  const { board } = await params;
  return { title: isBoardKey(board) ? BOARDS[board].label : "게시판" };
}

export default async function AdminBoardPage({
  params,
  searchParams,
}: PageProps<"/admin/board/[board]">) {
  await requireAdmin();
  const { board } = await params;
  if (!isBoardKey(board)) notFound();

  const config = BOARDS[board];
  const query = parseListParams(await searchParams);
  const { rows, total, page, lastPage } = await listPosts(config.type, query);
  const base = `/admin/board/${board}`;

  return (
    <>
      <div className={styles.top}>
        <h1 className={styles.title}>{config.label}</h1>
        <Link
          href={`${base}/new${listQuery({ page })}`}
          className={styles.write}
        >
          글쓰기
        </Link>
      </div>

      <div className={styles.bar}>
        <p className={styles.count}>
          전체 <strong>{total}</strong>건
        </p>
        <BoardSearch action={base} q={query.q} field={query.field} />
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.num}>번호</th>
            <th>제목</th>
            <th className={styles.date}>작성일</th>
            <th className={styles.views}>조회</th>
            <th className={styles.manage}>관리</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id}>
              <td className={styles.num}>
                {total - (page - 1) * PAGE_SIZE - i}
              </td>
              <td className={styles.subject}>
                <Link href={`${base}/${row.id}/edit${listQuery({ page })}`}>
                  {row.title}
                </Link>
                {row._count.attachments > 0 && (
                  <span className={styles.file}>
                    첨부 {row._count.attachments}
                  </span>
                )}
              </td>
              <td className={styles.date}>{formatDate(row.createdAt)}</td>
              <td className={styles.views}>{row.views.toLocaleString()}</td>
              <td className={styles.manage}>
                <a
                  href={`${config.path}/${row.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  보기
                </a>
                <DeleteButton
                  name={row.title}
                  action={deletePost.bind(null, board, row.id)}
                />
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={5} className={styles.empty}>
                {query.q
                  ? "검색 결과가 없습니다."
                  : "등록된 게시글이 없습니다."}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <Pagination
        page={page}
        lastPage={lastPage}
        href={(n) =>
          `${base}${listQuery({ q: query.q, field: query.field, page: n })}`
        }
      />
    </>
  );
}
