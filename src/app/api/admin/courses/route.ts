import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { courseSchema, slugify } from "@/lib/validations";

export async function GET() {
  try {
    await requireAdmin();

    const courses = await prisma.course.findMany({
      orderBy: { name: "asc" },
    });

    return NextResponse.json(courses);
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Dersler yüklenemedi" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();

    const body = await request.json();
    const parsed = courseSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Geçersiz veri" },
        { status: 400 }
      );
    }

    const { name, projectWeight, midtermWeight, finalWeight, isActive } =
      parsed.data;
    const slug = parsed.data.slug || slugify(name);

    const existing = await prisma.course.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "Bu slug ile bir ders zaten mevcut" },
        { status: 409 }
      );
    }

    const course = await prisma.course.create({
      data: {
        name,
        slug,
        projectWeight,
        midtermWeight,
        finalWeight,
        isActive,
      },
    });

    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Ders oluşturulamadı" },
      { status: 500 }
    );
  }
}
