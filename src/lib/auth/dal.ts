import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "./session";

// 관리자 페이지·Server Action에서 호출. 로그인 안 됐으면 로그인 페이지로 보냄
export const requireAdmin = cache(async () => {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const admin = await prisma.admin.findUnique({
    where: { id: session.adminId },
    select: { id: true, username: true },
  });
  if (!admin) redirect("/admin/login");

  return admin;
});
