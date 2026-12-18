import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Gallery from "@/components/sub/Gallery/Gallery";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { WEDDING_SPACES } from "@/config/spaces";
import styles from "./page.module.scss";

function getSpace(slug: string) {
  return WEDDING_SPACES.find((space) => space.slug === slug);
}

// 빌드 시 미리 만들 4개 페이지
export async function generateStaticParams() {
  return WEDDING_SPACES.map((space) => ({ slug: space.slug }));
}

// 페이지별 제목, 설명, 대표 주소
export async function generateMetadata({
  params,
}: PageProps<"/wedding/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const space = getSpace(slug);
  if (!space) return {};

  return {
    title: space.title,
    description: `국방컨벤션 ${space.title} - ${space.name}의 사진을 확인하세요.`,
    alternates: { canonical: `/wedding/${space.slug}` },
  };
}

export default async function WeddingSpacePage({
  params,
}: PageProps<"/wedding/[slug]">) {
  const { slug } = await params;
  const space = getSpace(slug);
  if (!space) notFound();

  return (
    <main>
      <SubHeader section="wedding" current={`/wedding/${space.slug}`} />

      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.en}>{space.en}</p>
          <h2 className={styles.name}>{space.name}</h2>
          {space.facilities && (
            <p className={styles.facilities}>
              <span>부대시설</span>
              {space.facilities}
            </p>
          )}
        </div>

        <Gallery images={space.images} />
      </div>
    </main>
  );
}
