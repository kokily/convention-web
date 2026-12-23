import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PopupForm from "@/components/admin/PopupForm/PopupForm";
import { requireAdmin } from "@/lib/auth/dal";
import { parseId } from "@/lib/board/params";
import { getPopup } from "@/lib/popup/query";
import styles from "../../form.module.scss";

export const metadata: Metadata = {
  title: "팝업 수정",
};

export default async function EditPopupPage({
  params,
}: PageProps<"/admin/popup/[id]/edit">) {
  await requireAdmin();
  const { id } = await params;
  const popupId = parseId(id);
  const popup = popupId ? await getPopup(popupId) : null;
  if (!popup) notFound();

  return (
    <>
      <h1 className={styles.title}>팝업 수정</h1>
      <PopupForm
        key={popup.id}
        id={popup.id}
        initial={{
          title: popup.title,
          image: {
            url: popup.imageUrl,
            width: popup.imageWidth,
            height: popup.imageHeight,
          },
          width: popup.width,
          linkUrl: popup.linkUrl,
          newWindow: popup.newWindow,
          startDate: popup.startDate,
          endDate: popup.endDate,
          active: popup.active,
        }}
      />
    </>
  );
}
