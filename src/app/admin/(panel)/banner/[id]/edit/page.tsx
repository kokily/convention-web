import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BannerForm from "@/components/admin/BannerForm/BannerForm";
import { requireAdmin } from "@/lib/auth/dal";
import { getBanner } from "@/lib/banner/query";
import { parseId } from "@/lib/board/params";
import styles from "../../form.module.scss";

export const metadata: Metadata = {
  title: "배너 수정",
};

export default async function EditBannerPage({
  params,
}: PageProps<"/admin/banner/[id]/edit">) {
  await requireAdmin();
  const { id } = await params;
  const bannerId = parseId(id);
  const banner = bannerId ? await getBanner(bannerId) : null;
  if (!banner) notFound();

  return (
    <>
      <h1 className={styles.title}>배너 수정</h1>
      <BannerForm
        key={banner.id}
        id={banner.id}
        initial={{
          image: {
            url: banner.imageUrl,
            width: banner.imageWidth,
            height: banner.imageHeight,
          },
          alt: banner.alt,
          title: banner.title,
          desc: banner.desc,
          linkUrl: banner.linkUrl,
          active: banner.active,
        }}
      />
    </>
  );
}
