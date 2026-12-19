import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
    // DB 접속 시간대를 UTC로 고정 (KST로 두면 시간을 9시간 잘못 읽음)
    options: "-c timezone=UTC",
  });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// 개발 중 코드가 바뀔 때마다 연결이 새로 쌓이지 않도록 재사용
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
