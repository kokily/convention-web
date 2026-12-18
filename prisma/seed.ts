import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) {
    throw new Error(".env에 ADMIN_USERNAME, ADMIN_PASSWORD를 설정하세요.");
  }

  // 이미 있으면 그대로 둠 (비밀번호를 덮어쓰지 않음)
  await prisma.admin.upsert({
    where: { username },
    update: {},
    create: { username, password: await bcrypt.hash(password, 10) },
  });

  console.log(`관리자 계정 준비 완료: ${username}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
