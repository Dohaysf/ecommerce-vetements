
import { PrismaClient } from "./app/generated/prisma";
import bcrypt from "bcryptjs";
import "dotenv/config";
import * as readline from "readline";

const prisma = new PrismaClient();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function main() {
  const email = await new Promise<string>((resolve) => {
    rl.question("Email de ton compte ADMIN : ", resolve);
  });

  const password = await new Promise<string>((resolve) => {
    rl.question("Nouveau mot de passe : ", resolve);
  });

  const user = await prisma.user.findUnique({
    where: { email: email.trim() },
  });

  if (!user || user.role !== "ADMIN") {
    console.log("Aucun compte ADMIN trouvé avec cet email.");
    return;
  }

  if (password.length < 12) {
    console.log("Choisis un mot de passe d'au moins 12 caractères.");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash },
  });

  console.log("Mot de passe administrateur réinitialisé !");
}

main()
  .catch(console.error)
  .finally(async () => {
    rl.close();
    await prisma.$disconnect();
  });
