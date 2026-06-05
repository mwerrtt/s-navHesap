import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateRequiredFinal } from "@/lib/grade-calculator";
import { calculateSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = calculateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Geçersiz veri" },
        { status: 400 }
      );
    }

    const { courseId, midtermScore, projectScore, targetScore } = parsed.data;

    const course = await prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course || !course.isActive) {
      return NextResponse.json(
        { error: "Ders bulunamadı veya aktif değil" },
        { status: 404 }
      );
    }

    const result = calculateRequiredFinal({
      midtermScore,
      projectScore,
      targetScore,
      midtermWeight: course.midtermWeight,
      projectWeight: course.projectWeight,
      finalWeight: course.finalWeight,
    });

    const calculation = await prisma.calculation.create({
      data: {
        courseId: course.id,
        midtermScore,
        projectScore,
        targetScore,
        requiredFinalScore: result.requiredFinalScore,
        currentWeightedScore: result.currentWeightedScore,
        status: result.status,
      },
    });

    return NextResponse.json({
      ...result,
      courseName: course.name,
      calculationId: calculation.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Hesaplama sırasında bir hata oluştu" },
      { status: 500 }
    );
  }
}
