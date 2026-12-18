import { Suspense, type ReactNode } from "react";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { BOARDS, type BoardKey } from "@/config/board";
import styles from "./BoardPage.module.scss";

type Props = {
  board: BoardKey;
  children: ReactNode; // 목록 또는 글 보기 (요청 때 채워짐)
};

/** 게시판 공통 틀: 배너·탭은 미리 만들고, 내용만 요청 때 채움 */
export default function BoardPage({ board, children }: Props) {
  return (
    <main>
      <SubHeader section="community" current={BOARDS[board].path} />
      <div className={styles.inner}>
        <Suspense fallback={<p className={styles.loading}>불러오는 중…</p>}>
          {children}
        </Suspense>
      </div>
    </main>
  );
}
