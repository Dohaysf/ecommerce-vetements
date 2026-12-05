import { PrismaClient } from "../app/generated/prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.NEW_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.NEW_ADMIN_PASSWORD;

  if (!email || !password || password.length < 12) {
    throw new Error(
      "Définis NEW_ADMIN_EMAIL et NEW_ADMIN_PASSWORD (12 caractères minimum)."
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash, role: "ADMIN" },
    create: { name: "Administrateur", email, passwordHash, role: "ADMIN" },
  });

  const demo = [
    "admin@boutique.com",
    "camille@example.com",
    "sarah@example.com",
    "lea@example.com",
  ].filter((e) => e !== email);

  await prisma.order.deleteMany({ where: { user: { email: { in: demo } } } });
  await prisma.cartItem.deleteMany({ where: { user: { email: { in: demo } } } });
  const removed = await prisma.user.deleteMany({ where: { email: { in: demo } } });

  console.log(`Administrateur prêt : ${email}. Comptes de démonstration supprimés : ${removed.count}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });