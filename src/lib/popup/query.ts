import "server-only";
import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import { PUBLIC_BASE } from "@/lib/storage";

export const POPUPS_TAG = "popups";

export type PopupItem = {
  id: number;
  title: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  width: number;
  linkUrl: string;
  newWindow: boolean;
  startDate: string;
  endDate: string;
};

/** 메인 화면용: 게시가 켜진 팝업 (기간은 브라우저에서 오늘 날짜로 거름) */
export async function getPublicPopups(): Promise<PopupItem[]> {
  "use cache";
  cacheTag(POPUPS_TAG);

  const rows = await prisma.popup.findMany({
    where: { active: true },
    select: {
      id: true,
      title: true,
      imageKey: true,
      imageWidth: true,
      imageHeight: true,
      width: true,
      linkUrl: true,
      newWindow: true,
      startDate: true,
      endDate: true,
    },
    orderBy: { id: "asc" },
  });
  return rows.map(({ imageKey, ...rest }) => ({
    ...rest,
    imageUrl: `${PUBLIC_BASE}${imageKey}`,
  }));
}

/** 관리자 목록 (최근 등록순) */
export async function listPopups() {
  const rows = await prisma.popup.findMany({ orderBy: { id: "desc" } });
  return rows.map((row) => ({
    ...row,
    imageUrl: `${PUBLIC_BASE}${row.imageKey}`,
  }));
}

/** 팝업 하나 (수정 화면) */
export async function getPopup(id: number) {
  const row = await prisma.popup.findUnique({ where: { id } });
  return row ? { ...row, imageUrl: `${PUBLIC_BASE}${row.imageKey}` } : null;
}
