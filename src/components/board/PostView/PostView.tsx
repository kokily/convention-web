import Link from "next/link";
import { notFound } from "next/navigation";
import ViewCounter from "@/components/board/ViewCounter/ViewCounter";
import { BOARDS, type BoardKey } from "@/config/board";
import { formatDate, formatSize } from "@/lib/board/format";
import { listQuery, parseId, type ListParams } from "@/lib/board/params";
import { getAdjacent, getPost } from "@/lib/board/query";
import styles from "./PostView.module.scss";

type Props = {
  board: BoardKey;
  id: string;
  params: ListParams; // 목록에서 넘어온 검색·페이지 조건
};

export default async function PostView({ board, id, params }: Props) {
  const config = BOARDS[board];
  const postId = parseId(id);
  const post = postId ? await getPost(config.type, postId) : null;
  if (!post) notFound();

  const { prev, next } = await getAdjacent(config.type, post.id);
  const suffix = listQuery(params);

  return (
    <article className={styles.post}>
      <header className={styles.header}>
        <h2 className={styles.title}>{post.title}</h2>
        <dl className={styles.meta}>
          <dt>작성일</dt>
          <dd>
            <time dateTime={post.createdAt.toISOString()}>
              {formatDate(post.createdAt)}
            </time>
          </dd>
          <dt>조회</dt>
          <dd>{post.views.toLocaleString()}</dd>
        </dl>
      </header>

      {post.attachments.length > 0 && (
        <ul className={styles.files} aria-label="첨부파일">
          {post.attachments.map((file) => (
            <li key={file.id}>
              <a href={`/api/files/${file.id}`} download>
                {file.fileName}
              </a>
              <span>{formatSize(file.size)}</span>
            </li>
          ))}
        </ul>
      )}

      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      <dl className={styles.adjacent}>
        <div>
          <dt>이전글</dt>
          <dd>
            {prev ? (
              <Link href={`${config.path}/${prev.id}${suffix}`}>
                {prev.title}
              </Link>
            ) : (
              <span>이전 글이 없습니다.</span>
            )}
          </dd>
        </div>
        <div>
          <dt>다음글</dt>
          <dd>
            {next ? (
              <Link href={`${config.path}/${next.id}${suffix}`}>
                {next.title}
              </Link>
            ) : (
              <span>다음 글이 없습니다.</span>
            )}
          </dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <Link href={`${config.path}${suffix}`} className={styles.list}>
          목록
        </Link>
      </div>

      <ViewCounter id={post.id} />
    </article>
  );
}
