import { SEARCH_FIELDS, type SearchField } from "@/config/board";
import styles from "./BoardSearch.module.scss";

type Props = {
  action: string; // 게시판 주소
  q: string;
  field: SearchField;
};

/** 검색 폼 (자바스크립트 없이도 동작하는 GET 폼) */
export default function BoardSearch({ action, q, field }: Props) {
  return (
    <form action={action} className={styles.search} role="search">
      <select
        name="field"
        defaultValue={field}
        aria-label="검색 범위"
        className={styles.select}
      >
        {SEARCH_FIELDS.map((f) => (
          <option key={f.value} value={f.value}>
            {f.label}
          </option>
        ))}
      </select>
      <input
        name="q"
        defaultValue={q}
        placeholder="검색어를 입력하세요"
        aria-label="검색어"
        maxLength={50}
        className={styles.input}
      />
      <button type="submit" className={styles.button}>
        검색
      </button>
    </form>
  );
}
