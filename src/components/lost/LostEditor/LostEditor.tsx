"use client";

import { useState, useTransition } from "react";
import {
  deleteLostItem,
  saveLostItem,
  type LostInput,
} from "@/app/admin/(panel)/lost/actions";
import DeleteButton from "@/components/admin/DeleteButton/DeleteButton";
import { formatFoundDate } from "@/lib/lost/format";
import type { LostItemRow } from "@/lib/lost/query";
import styles from "./LostEditor.module.scss";

type Props = {
  items: LostItemRow[];
  today: string; // 새로 등록할 때 습득일자 기본값
};

/** 관리자 유실물 관리: 위에서 등록, 표에서 수정·삭제 */
export default function LostEditor({ items, today }: Props) {
  const empty: LostInput = { name: "", place: "", foundDate: today };
  const [draft, setDraft] = useState<LostInput>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editing, setEditing] = useState<LostInput>(empty);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const save = (id: number | null, input: LostInput, done: () => void) => {
    setError("");
    startTransition(async () => {
      const res = await saveLostItem(id, input);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      done();
    });
  };

  const startEdit = (item: LostItemRow) => {
    setError("");
    setEditingId(item.id);
    setEditing({
      name: item.name,
      place: item.place,
      foundDate: item.foundDate,
    });
  };

  return (
    <>
      <form
        className={styles.add}
        onSubmit={(e) => {
          e.preventDefault();
          save(null, draft, () => setDraft(empty));
        }}
      >
        <Fields value={draft} onChange={setDraft} />
        <button type="submit" className={styles.primary} disabled={pending}>
          등록
        </button>
      </form>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <table className={styles.table}>
        <thead>
          <tr>
            <th>습득물</th>
            <th>습득장소</th>
            <th className={styles.date}>습득일자</th>
            <th className={styles.manage}>관리</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) =>
            editingId === item.id ? (
              <tr key={item.id} className={styles.editing}>
                <td colSpan={3}>
                  <Fields value={editing} onChange={setEditing} />
                </td>
                <td className={styles.manage}>
                  <button
                    type="button"
                    className={styles.link}
                    disabled={pending}
                    onClick={() =>
                      save(item.id, editing, () => setEditingId(null))
                    }
                  >
                    저장
                  </button>
                  <button
                    type="button"
                    className={styles.link}
                    onClick={() => setEditingId(null)}
                  >
                    취소
                  </button>
                </td>
              </tr>
            ) : (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.place}</td>
                <td className={styles.date}>
                  {formatFoundDate(item.foundDate)}
                </td>
                <td className={styles.manage}>
                  <button
                    type="button"
                    className={styles.link}
                    onClick={() => startEdit(item)}
                  >
                    수정
                  </button>
                  <DeleteButton
                    name={`${item.name} (${item.place})`}
                    action={deleteLostItem.bind(null, item.id)}
                  />
                </td>
              </tr>
            ),
          )}
          {items.length === 0 && (
            <tr>
              <td colSpan={4} className={styles.empty}>
                등록된 유실물이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}

/** 습득물 · 습득장소 · 습득일자 입력칸 (등록·수정 공용) */
function Fields({
  value,
  onChange,
}: {
  value: LostInput;
  onChange: (value: LostInput) => void;
}) {
  return (
    <div className={styles.fields}>
      <input
        value={value.name}
        onChange={(e) => onChange({ ...value, name: e.target.value })}
        placeholder="습득물 (예: 카드지갑)"
        aria-label="습득물"
        maxLength={100}
        required
      />
      <input
        value={value.place}
        onChange={(e) => onChange({ ...value, place: e.target.value })}
        placeholder="습득장소 (예: 1층 로비)"
        aria-label="습득장소"
        maxLength={100}
        required
      />
      <input
        type="date"
        value={value.foundDate}
        onChange={(e) => onChange({ ...value, foundDate: e.target.value })}
        aria-label="습득일자"
        required
      />
    </div>
  );
}
