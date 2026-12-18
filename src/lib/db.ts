import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// 개발 중 코드가 바뀔 때마다 연결이 새로 쌓이지 않도록 재사용
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
