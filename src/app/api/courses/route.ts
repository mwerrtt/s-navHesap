import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        slug: true,
        projectWeight: true,
        midtermWeight: true,
        finalWeight: true,
      },
    });

    return NextResponse.json(courses);
  } catch {
    return NextResponse.json(
      { error: "Dersler yüklenemedi" },
      { status: 500 }
    );
  }
}
