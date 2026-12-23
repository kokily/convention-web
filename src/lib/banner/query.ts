import "server-only";
import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import { PUBLIC_BASE } from "@/lib/storage";
import { DEFAULT_SLIDES, type HeroSlide } from "@/config/hero";

export const BANNERS_TAG = "banners";

/** 메인 슬라이드: 게시중인 배너 (하나도 없으면 기본 슬라이드) */
export async function getHeroSlides(): Promise<HeroSlide[]> {
  "use cache";
  cacheTag(BANNERS_TAG);

  const rows = await prisma.banner.findMany({
    where: { active: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  if (rows.length === 0) return DEFAULT_SLIDES;

  return rows.map((row) => ({
    key: String(row.id),
    src: `${PUBLIC_BASE}${row.imageKey}`,
    alt: row.alt,
    title: row.title,
    desc: row.desc,
    linkUrl: row.linkUrl,
  }));
}

/** 관리자 목록 (보이는 순서대로) */
export async function listBanners() {
  const rows = await prisma.banner.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return rows.map((row) => ({
    ...row,
    imageUrl: `${PUBLIC_BASE}${row.imageKey}`,
  }));
}

/** 배너 하나 (수정 화면) */
export async function getBanner(id: number) {
  const row = await prisma.banner.findUnique({ where: { id } });
  return row ? { ...row, imageUrl: `${PUBLIC_BASE}${row.imageKey}` } : null;
}
