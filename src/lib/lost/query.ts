import "server-only";
import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db";

export const LOST_ITEMS_TAG = "lost-items";

export type LostItemRow = {
  id: number;
  name: string;
  place: string;
  foundDate: string;
};

/** 유실물 목록 (최근 습득한 것부터) */
export async function getLostItems(): Promise<LostItemRow[]> {
  "use cache";
  cacheTag(LOST_ITEMS_TAG);

  return prisma.lostItem.findMany({
    select: { id: true, name: true, place: true, foundDate: true },
    orderBy: [{ foundDate: "desc" }, { id: "desc" }],
  });
}
