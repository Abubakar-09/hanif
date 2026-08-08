import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

try {
  const rows = await prisma.clientStatus.findMany();
  console.log(JSON.stringify(rows, null, 2));
} catch (error) {
  console.error(error);
} finally {
  await prisma.$disconnect();
}