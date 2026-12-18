import { Suspense } from "react";
import Sidebar from "@/components/admin/Sidebar/Sidebar";
import { requireAdmin } from "@/lib/auth/dal";
import styles from "./layout.module.scss";

// 관리자 화면은 매 요청마다 세션을 확인하므로 즉시 이동 검사를 끔
export const instant = false;

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className={styles.wrap}>
      <Sidebar />
      <main className={styles.content}>
        <Suspense fallback={<p className={styles.loading}>불러오는 중…</p>}>
          <AdminGate>{children}</AdminGate>
        </Suspense>
      </main>
    </div>
  );
}

async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return children;
}
