import type { Metadata } from "next";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import NotFoundView from "@/components/common/NotFoundView/NotFoundView";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
};

/** 어떤 주소에도 해당하지 않을 때 (루트 레이아웃만 있으므로 헤더·푸터를 직접 넣음) */
export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <NotFoundView />
      </main>
      <Footer />
    </>
  );
}
