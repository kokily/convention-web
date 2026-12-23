"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/dal";
import { isValidLink } from "@/lib/popup/status";
import { POPUPS_TAG } from "@/lib/popup/query";
import { isDateKey } from "@/lib/schedule/calendar";
import { deleteObjects, PUBLIC_BASE } from "@/lib/storage";
import { KEY_PATTERN } from "@/lib/storage/keys";

const toInt = (value: FormDataEntryValue | null) => {
  const n = Number(value);
  return Number.isInteger(n) ? n : NaN;
};

/** 팝업 저장 (id가 없으면 새로 등록). 오류 문구를 돌려주거나, 성공하면 목록으로 이동 */
export async function savePopup(
  id: number | null,
  _prev: string | null,
  formData: FormData,
): Promise<string | null> {
  await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const imageUrl = String(formData.get("imageUrl") ?? "");
  const imageKey = imageUrl.startsWith(PUBLIC_BASE)
    ? imageUrl.slice(PUBLIC_BASE.length)
    : "";
  const imageWidth = toInt(formData.get("imageWidth"));
  const imageHeight = toInt(formData.get("imageHeight"));
  const width = toInt(formData.get("width"));
  const linkUrl = String(formData.get("linkUrl") ?? "").trim();
  const newWindow = formData.get("newWindow") === "on";
  const startDate = String(formData.get("startDate") ?? "");
  const endDate = String(formData.get("endDate") ?? "");
  const active = formData.get("active") === "on";

  if (!title) return "이름을 입력해 주세요.";
  if (title.length > 100) return "이름은 100자까지 입력할 수 있습니다.";
  if (!imageKey.startsWith("images/") || !KEY_PATTERN.test(imageKey)) {
    return "이미지를 올려 주세요.";
  }
  if (
    !(
      imageWidth > 0 &&
      imageWidth <= 10000 &&
      imageHeight > 0 &&
      imageHeight <= 10000
    )
  ) {
    return "이미지 크기를 읽지 못했습니다. 이미지를 다시 올려 주세요.";
  }
  if (!(width >= 200 && width <= 800))
    return "너비는 200~800px로 입력해 주세요.";
  if (linkUrl && (linkUrl.length > 500 || !isValidLink(linkUrl))) {
    return "링크는 /로 시작하는 사이트 주소나 https://로 시작하는 주소로 입력해 주세요.";
  }
  if (!isDateKey(startDate) || !isDateKey(endDate))
    return "게시 기간을 확인해 주세요.";
  if (startDate > endDate) return "종료일이 시작일보다 빠릅니다.";

  const data = {
    title,
    imageKey,
    imageWidth,
    imageHeight,
    width,
    linkUrl,
    newWindow: linkUrl ? newWindow : false,
    startDate,
    endDate,
    active,
  };

  if (id) {
    const previous = await prisma.popup.findUnique({ where: { id } });
    if (!previous)
      return "팝업을 찾을 수 없습니다. 이미 삭제되었을 수 있습니다.";
    await prisma.popup.update({ where: { id }, data });
    // 이미지를 바꿨으면 예전 이미지는 저장소에서 삭제
    if (previous.imageKey !== imageKey)
      await deleteObjects([previous.imageKey]);
  } else {
    await prisma.popup.create({ data });
  }

  updateTag(POPUPS_TAG);
  redirect("/admin/popup");
}

/** 팝업 삭제 (이미지까지) */
export async function deletePopup(id: number) {
  await requireAdmin();

  const popup = await prisma.popup.findUnique({ where: { id } });
  if (!popup) return;

  await prisma.popup.delete({ where: { id } });
  await deleteObjects([popup.imageKey]);

  updateTag(POPUPS_TAG);
  refresh();
}
