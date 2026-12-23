import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpaceView from "@/components/sub/SpaceView/SpaceView";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { BANQUET_SPACES } from "@/config/spaces";

function getSpace(slug: string) {
  return BANQUET_SPACES.find((space) => space.slug === slug);
}

export async function generateStaticParams() {
  return BANQUET_SPACES.map((space) => ({ slug: space.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/banquet/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const space = getSpace(slug);

  if (!space) notFound();

  return {
    title: space.title,
    description: `국방컨벤션 ${space.title} - ${space.name}의 사진을 확인하세요.`,
    alternates: { canonical: `/banquet/${space.slug}` },
  };
}

export default async function BanquetSpacePage({
  params,
}: PageProps<"/banquet/[slug]">) {
  const { slug } = await params;
  const space = getSpace(slug);
  if (!space) notFound();

  return (
    <main>
      <SubHeader section="banquet" current={`/banquet/${space.slug}`} />
      <SpaceView space={space} />
    </main>
  );
}
