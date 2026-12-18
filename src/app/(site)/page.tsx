import HeroSlider from "@/components/main/HeroSlider/HeroSlider";
import Intro from "@/components/main/Intro/Intro";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <h1 className="sr-only">국방컨벤션 - 서울 용산구 웨딩홀·연회장</h1>
      <HeroSlider />
      <Intro />
    </main>
  );
}
