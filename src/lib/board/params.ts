import { SEARCH_FIELDS, type SearchField } from "@/config/board";

export type ListParams = {
  q: string;
  field: SearchField;
  page: number;
};

type RawSearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

/** ?q=&field=&page= 값을 안전한 값으로 정리 */
export function parseListParams(raw: RawSearchParams): ListParams {
  const q = first(raw.q).trim().slice(0, 50);
  const field = SEARCH_FIELDS.some((f) => f.value === first(raw.field))
    ? (first(raw.field) as SearchField)
    : "all";
  const page = Math.max(1, Number.parseInt(first(raw.page), 10) || 1);

  return { q, field, page };
}

/** 목록 조건을 주소 뒤 ?문자열로 (기본값은 생략) */
export function listQuery({ q, field, page }: Partial<ListParams>) {
  const query = new URLSearchParams();
  if (q) query.set("q", q);
  if (q && field && field !== "all") query.set("field", field);
  if (page && page > 1) query.set("page", String(page));

  const value = query.toString();
  return value ? `?${value}` : "";
}

/** 게시글 번호 ("12" 같은 양의 정수만) */
export function parseId(value: string) {
  return /^\d{1,9}$/.test(value) ? Number(value) : null;
}
