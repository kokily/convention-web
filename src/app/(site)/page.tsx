import type { Metadata } from "next";
import HeroSlider from "@/components/main/HeroSlider/HeroSlider";
import Intro from "@/components/main/Intro/Intro";
import PopupLayer from "@/components/main/PopupLayer/PopupLayer";
import JsonLd from "@/components/seo/JsonLd/JsonLd";
import { getHeroSlides } from "@/lib/banner/query";
import { getPublicPopups } from "@/lib/popup/query";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [slides, popups] = await Promise.all([
    getHeroSlides(),
    getPublicPopups(),
  ]);

  return (
    <main>
      <JsonLd />
      <h1 className="sr-only">국방컨벤션 - 서울 용산구 웨딩홀·연회장</h1>
      <PopupLayer popups={popups} />
      <HeroSlider slides={slides} />
      <Intro />
    </main>
  );
}
