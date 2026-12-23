import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpaceView from "@/components/sub/SpaceView/SpaceView";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { WEDDING_SPACES } from "@/config/spaces";

function getSpace(slug: string) {
  return WEDDING_SPACES.find((space) => space.slug === slug);
}

export async function generateStaticParams() {
  return WEDDING_SPACES.map((space) => ({ slug: space.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/wedding/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const space = getSpace(slug);

  if (!space) notFound();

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
      <SpaceView space={space} />
    </main>
  );
}
