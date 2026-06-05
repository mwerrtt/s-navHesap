import { Card } from "@/components/ui/Card";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { getStatusLabel } from "@/lib/grade-calculator";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [courseCount, calculationCount, recentCalculations, courses] =
    await Promise.all([
      prisma.course.count(),
      prisma.calculation.count(),
      prisma.calculation.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { course: { select: { name: true } } },
      }),
      prisma.course.findMany({
        orderBy: { name: "asc" },
        select: {
          name: true,
          projectWeight: true,
          midtermWeight: true,
          finalWeight: true,
          isActive: true,
        },
      }),
    ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="text-center">
          <p className="text-sm text-white/50">Toplam Ders</p>
          <p className="text-4xl font-bold text-violet-400 mt-2">
            {courseCount}
          </p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-white/50">Toplam Hesaplama</p>
          <p className="text-4xl font-bold text-cyan-400 mt-2">
            {calculationCount}
          </p>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">
          Ders Ağırlık Oranları
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/50 border-b border-white/10">
                <th className="text-left py-2 pr-4">Ders</th>
                <th className="text-center py-2 px-2">Proje</th>
                <th className="text-center py-2 px-2">Vize</th>
                <th className="text-center py-2 px-2">Final</th>
                <th className="text-center py-2 pl-2">Durum</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr
                  key={course.name}
                  className="border-b border-white/5 text-white/80"
                >
                  <td className="py-2.5 pr-4">{course.name}</td>
                  <td className="text-center py-2.5 px-2">
                    %{course.projectWeight}
                  </td>
                  <td className="text-center py-2.5 px-2">
                    %{course.midtermWeight}
                  </td>
                  <td className="text-center py-2.5 px-2">
                    %{course.finalWeight}
                  </td>
                  <td className="text-center py-2.5 pl-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        course.isActive
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      {course.isActive ? "Aktif" : "Pasif"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">
          Son Hesaplamalar
        </h2>
        {recentCalculations.length === 0 ? (
          <p className="text-white/50 text-sm">Henüz hesaplama yapılmamış.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-white/50 border-b border-white/10">
                  <th className="text-left py-2 pr-3">Ders</th>
                  <th className="text-center py-2 px-2">Vize</th>
                  <th className="text-center py-2 px-2">Proje</th>
                  <th className="text-center py-2 px-2">Hedef</th>
                  <th className="text-center py-2 px-2">Final</th>
                  <th className="text-center py-2 px-2">Durum</th>
                  <th className="text-right py-2 pl-3">Tarih</th>
                </tr>
              </thead>
              <tbody>
                {recentCalculations.map((calc) => (
                  <tr
                    key={calc.id}
                    className="border-b border-white/5 text-white/80"
                  >
                    <td className="py-2.5 pr-3">{calc.course.name}</td>
                    <td className="text-center py-2.5 px-2">
                      {calc.midtermScore}
                    </td>
                    <td className="text-center py-2.5 px-2">
                      {calc.projectScore}
                    </td>
                    <td className="text-center py-2.5 px-2">
                      {calc.targetScore}
                    </td>
                    <td className="text-center py-2.5 px-2 font-medium">
                      {calc.requiredFinalScore.toFixed(2)}
                    </td>
                    <td className="text-center py-2.5 px-2">
                      <span className="text-xs text-white/60">
                        {getStatusLabel(calc.status)}
                      </span>
                    </td>
                    <td className="text-right py-2.5 pl-3 text-white/50">
                      {formatDate(calc.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
