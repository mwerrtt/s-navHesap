import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();

    const calculations = await prisma.calculation.findMany({
      orderBy: { createdAt: "desc" },
      include: { course: { select: { name: true } } },
    });

    return NextResponse.json(calculations);
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Hesaplamalar yüklenemedi" },
      { status: 500 }
    );
  }
}
