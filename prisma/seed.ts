import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const courses = [
  {
    name: "Nesne Tabanlı Programlama",
    slug: "nesne-tabanli-programlama",
    projectWeight: 30,
    midtermWeight: 30,
    finalWeight: 40,
  },
  {
    name: "Görsel Programlama",
    slug: "gorsel-programlama",
    projectWeight: 30,
    midtermWeight: 30,
    finalWeight: 40,
  },
  {
    name: "Veri Tabanı",
    slug: "veri-tabani",
    projectWeight: 35,
    midtermWeight: 25,
    finalWeight: 40,
  },
];

async function main() {
  const passwordHash = await bcrypt.hash("Admin123!", 12);

  await prisma.user.upsert({
    where: { email: "admin@sinavhesap.local" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@sinavhesap.local",
      passwordHash,
      role: "ADMIN",
    },
  });

  for (const course of courses) {
    await prisma.course.upsert({
      where: { slug: course.slug },
      update: {
        name: course.name,
        projectWeight: course.projectWeight,
        midtermWeight: course.midtermWeight,
        finalWeight: course.finalWeight,
        isActive: true,
      },
      create: course,
    });
  }

  console.log("Seed tamamlandı!");
  console.log("Admin: admin@sinavhesap.local / Admin123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
