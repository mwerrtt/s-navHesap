import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { courseSchema, slugify } from "@/lib/validations";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    await requireAdmin();
    const { id } = await params;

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

    const existing = await prisma.course.findFirst({
      where: { slug, NOT: { id } },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Bu slug ile bir ders zaten mevcut" },
        { status: 409 }
      );
    }

    const course = await prisma.course.update({
      where: { id },
      data: {
        name,
        slug,
        projectWeight,
        midtermWeight,
        finalWeight,
        isActive,
      },
    });

    return NextResponse.json(course);
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Ders güncellenemedi" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  try {
    await requireAdmin();
    const { id } = await params;

    await prisma.course.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Ders silinemedi" },
      { status: 500 }
    );
  }
}
