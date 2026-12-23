import { Suspense } from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import VisitTracker from "@/components/layout/VisitTracker/VisitTracker";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      {/* 방문 기록 (주소를 읽으므로 Suspense 안에 둠) */}
      <Suspense fallback={null}>
        <VisitTracker />
      </Suspense>
    </>
  );
}
