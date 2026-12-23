import type { Metadata } from "next";
import NotFoundView from "@/components/common/NotFoundView/NotFoundView";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
};

/** 일반 페이지에서 notFound()가 불렸을 때 (헤더·푸터는 (site) 레이아웃에 있음) */
export default function SiteNotFound() {
  return (
    <main>
      <NotFoundView />
    </main>
  );
}
