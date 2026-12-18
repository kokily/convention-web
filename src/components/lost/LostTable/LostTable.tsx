import type { LostItemRow } from "@/lib/lost/query";
import { formatFoundDate } from "@/lib/lost/format";
import content from "@/styles/content.module.scss";

/** 공개 페이지 유실물 표 */
export default function LostTable({ items }: { items: LostItemRow[] }) {
  return (
    <div className={content.tableWrap}>
      <table className={content.table}>
        <caption className="sr-only">보관 중인 유실물</caption>
        <thead>
          <tr>
            <th scope="col">습득물</th>
            <th scope="col">습득장소</th>
            <th scope="col">습득일자</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.name}</th>
              <td>{item.place}</td>
              <td>
                <time dateTime={item.foundDate}>
                  {formatFoundDate(item.foundDate)}
                </time>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={3}>보관 중인 유실물이 없습니다.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
