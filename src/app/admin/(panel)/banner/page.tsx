import type { Metadata } from "next";
import Link from "next/link";
import DeleteButton from "@/components/admin/DeleteButton/DeleteButton";
import { requireAdmin } from "@/lib/auth/dal";
import { listBanners } from "@/lib/banner/query";
import { deleteBanner, moveBanner } from "./actions";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "메인 배너",
};

export default async function AdminBannerPage() {
  await requireAdmin();
  const banners = await listBanners();

  return (
    <>
      <div className={styles.top}>
        <h1 className={styles.title}>메인 배너</h1>
        <Link href="/admin/banner/new" className={styles.write}>
          배너 등록
        </Link>
      </div>
      <p className={styles.help}>
        홈페이지 첫 화면에 위에서부터 순서대로 넘어갑니다. 게시중인 배너가
        하나도 없으면 기본 이미지가 보입니다.
      </p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.order}>순서</th>
            <th className={styles.thumb}>이미지</th>
            <th>문구</th>
            <th className={styles.status}>상태</th>
            <th className={styles.manage}>관리</th>
          </tr>
        </thead>
        <tbody>
          {banners.map((banner, i) => (
            <tr key={banner.id}>
              <td className={styles.order}>
                <form action={moveBanner.bind(null, banner.id, -1)}>
                  <button type="submit" disabled={i === 0} aria-label="위로">
                    ▲
                  </button>
                </form>
                <form action={moveBanner.bind(null, banner.id, 1)}>
                  <button
                    type="submit"
                    disabled={i === banners.length - 1}
                    aria-label="아래로"
                  >
                    ▼
                  </button>
                </form>
              </td>
              <td className={styles.thumb}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={banner.imageUrl}
                  alt=""
                  width={banner.imageWidth}
                  height={banner.imageHeight}
                />
              </td>
              <td className={styles.text}>
                <Link href={`/admin/banner/${banner.id}/edit`}>
                  {banner.title || banner.desc || banner.alt}
                </Link>
                {banner.title && banner.desc && (
                  <span className={styles.sub}>{banner.desc}</span>
                )}
                {banner.linkUrl && (
                  <span className={styles.sub}>링크: {banner.linkUrl}</span>
                )}
              </td>
              <td className={styles.status}>
                <span
                  className={`${styles.badge} ${banner.active ? styles.on : styles.off}`}
                >
                  {banner.active ? "게시중" : "숨김"}
                </span>
              </td>
              <td className={styles.manage}>
                <Link href={`/admin/banner/${banner.id}/edit`}>수정</Link>
                <DeleteButton
                  name={banner.title || banner.alt}
                  action={deleteBanner.bind(null, banner.id)}
                />
              </td>
            </tr>
          ))}
          {banners.length === 0 && (
            <tr>
              <td colSpan={5} className={styles.empty}>
                등록된 배너가 없습니다. 지금은 기본 이미지가 보입니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
