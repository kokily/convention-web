"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/dal";
import { BANNERS_TAG } from "@/lib/banner/query";
import { isValidLink } from "@/lib/popup/status";
import { deleteObjects, PUBLIC_BASE } from "@/lib/storage";
import { KEY_PATTERN } from "@/lib/storage/keys";

const toInt = (value: FormDataEntryValue | null) => {
  const n = Number(value);
  return Number.isInteger(n) ? n : NaN;
};

/** 배너 저장 (id가 없으면 맨 뒤에 새로 등록). 오류 문구를 돌려주거나, 성공하면 목록으로 이동 */
export async function saveBanner(
  id: number | null,
  _prev: string | null,
  formData: FormData,
): Promise<string | null> {
  await requireAdmin();

  const imageUrl = String(formData.get("imageUrl") ?? "");
  const imageKey = imageUrl.startsWith(PUBLIC_BASE)
    ? imageUrl.slice(PUBLIC_BASE.length)
    : "";
  const imageWidth = toInt(formData.get("imageWidth"));
  const imageHeight = toInt(formData.get("imageHeight"));
  const alt = String(formData.get("alt") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const desc = String(formData.get("desc") ?? "").trim();
  const linkUrl = String(formData.get("linkUrl") ?? "").trim();
  const active = formData.get("active") === "on";

  if (!imageKey.startsWith("images/") || !KEY_PATTERN.test(imageKey)) {
    return "이미지를 올려 주세요.";
  }
  if (
    !(
      imageWidth > 0 &&
      imageWidth <= 20000 &&
      imageHeight > 0 &&
      imageHeight <= 20000
    )
  ) {
    return "이미지 크기를 읽지 못했습니다. 이미지를 다시 올려 주세요.";
  }
  if (!alt) return "이미지 설명을 입력해 주세요.";
  if (alt.length > 100) return "이미지 설명은 100자까지 입력할 수 있습니다.";
  if (title.length > 60) return "큰 문구는 60자까지 입력할 수 있습니다.";
  if (desc.length > 120) return "작은 문구는 120자까지 입력할 수 있습니다.";
  if (linkUrl && (linkUrl.length > 500 || !isValidLink(linkUrl))) {
    return "링크는 /로 시작하는 사이트 주소나 https://로 시작하는 주소로 입력해 주세요.";
  }

  const data = {
    imageKey,
    imageWidth,
    imageHeight,
    alt,
    title,
    desc,
    linkUrl,
    active,
  };

  if (id) {
    const previous = await prisma.banner.findUnique({ where: { id } });
    if (!previous)
      return "배너를 찾을 수 없습니다. 이미 삭제되었을 수 있습니다.";
    await prisma.banner.update({ where: { id }, data });
    // 이미지를 바꿨으면 예전 이미지는 저장소에서 삭제
    if (previous.imageKey !== imageKey)
      await deleteObjects([previous.imageKey]);
  } else {
    const last = await prisma.banner.aggregate({ _max: { sortOrder: true } });
    await prisma.banner.create({
      data: { ...data, sortOrder: (last._max.sortOrder ?? -1) + 1 },
    });
  }

  updateTag(BANNERS_TAG);
  redirect("/admin/banner");
}

/** 순서 바꾸기: 바로 앞(-1) 또는 뒤(1) 배너와 자리 바꿈 */
export async function moveBanner(id: number, direction: -1 | 1) {
  await requireAdmin();

  const rows = await prisma.banner.findMany({
    select: { id: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  const ids = rows.map((row) => row.id);
  const from = ids.indexOf(id);
  const to = from + (direction === -1 ? -1 : 1);
  if (from === -1 || to < 0 || to >= ids.length) return;

  [ids[from], ids[to]] = [ids[to], ids[from]];
  // 0, 1, 2 … 로 다시 번호 매김
  await prisma.$transaction(
    ids.map((bannerId, index) =>
      prisma.banner.update({
        where: { id: bannerId },
        data: { sortOrder: index },
      }),
    ),
  );

  updateTag(BANNERS_TAG);
  refresh();
}

/** 배너 삭제 (이미지까지) */
export async function deleteBanner(id: number) {
  await requireAdmin();

  const banner = await prisma.banner.findUnique({ where: { id } });
  if (!banner) return;

  await prisma.banner.delete({ where: { id } });
  await deleteObjects([banner.imageKey]);

  updateTag(BANNERS_TAG);
  refresh();
}
