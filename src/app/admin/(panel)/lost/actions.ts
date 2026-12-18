"use server";

import { updateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/dal";
import { isDateKey } from "@/lib/schedule/calendar";
import { LOST_ITEMS_TAG } from "@/lib/lost/query";

export type LostInput = {
  name: string;
  place: string;
  foundDate: string;
};

type Result = { ok: true } | { ok: false; error: string };

/** 유실물 등록(id 없음) 또는 수정 */
export async function saveLostItem(
  id: number | null,
  input: LostInput,
): Promise<Result> {
  await requireAdmin();

  const name = String(input.name ?? "").trim();
  const place = String(input.place ?? "").trim();
  const foundDate = String(input.foundDate ?? "");

  if (!name || !place) {
    return { ok: false, error: "습득물과 습득장소를 입력해 주세요." };
  }
  if (name.length > 100 || place.length > 100) {
    return { ok: false, error: "100자까지 입력할 수 있습니다." };
  }
  if (!isDateKey(foundDate)) {
    return { ok: false, error: "습득일자를 확인해 주세요." };
  }

  const data = { name, place, foundDate };
  if (id) {
    const { count } = await prisma.lostItem.updateMany({ where: { id }, data });
    if (count === 0) return { ok: false, error: "이미 삭제된 항목입니다." };
  } else {
    await prisma.lostItem.create({ data });
  }

  updateTag(LOST_ITEMS_TAG);
  return { ok: true };
}

/** 유실물 삭제 (주인에게 돌려줬거나 보관기간이 지났을 때) */
export async function deleteLostItem(id: number) {
  await requireAdmin();
  await prisma.lostItem.deleteMany({ where: { id } });
  updateTag(LOST_ITEMS_TAG);
}
