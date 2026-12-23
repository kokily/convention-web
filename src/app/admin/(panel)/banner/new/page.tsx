import type { Metadata } from "next";
import BannerForm from "@/components/admin/BannerForm/BannerForm";
import { requireAdmin } from "@/lib/auth/dal";
import styles from "../form.module.scss";

export const metadata: Metadata = {
  title: "배너 등록",
};

export default async function NewBannerPage() {
  await requireAdmin();

  return (
    <>
      <h1 className={styles.title}>배너 등록</h1>
      <BannerForm
        initial={{
          image: null,
          alt: "",
          title: "",
          desc: "",
          linkUrl: "",
          active: true,
        }}
      />
    </>
  );
}
