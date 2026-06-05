import { Card } from "@/components/ui/Card";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { getStatusLabel } from "@/lib/grade-calculator";

export const dynamic = "force-dynamic";

export default async function AdminCalculationsPage() {
  const calculations = await prisma.calculation.findMany({
    orderBy: { createdAt: "desc" },
    include: { course: { select: { name: true } } },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Hesaplamalar</h1>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/50 border-b border-white/10 bg-white/5">
                <th className="text-left py-3 px-4">Ders</th>
                <th className="text-center py-3 px-3">Vize</th>
                <th className="text-center py-3 px-3">Proje</th>
                <th className="text-center py-3 px-3">Hedef</th>
                <th className="text-center py-3 px-3">Gerekli Final</th>
                <th className="text-center py-3 px-3">Durum</th>
                <th className="text-right py-3 px-4">Tarih</th>
              </tr>
            </thead>
            <tbody>
              {calculations.map((calc) => (
                <tr
                  key={calc.id}
                  className="border-b border-white/5 text-white/80 hover:bg-white/5 transition-colors"
                >
                  <td className="py-3 px-4">{calc.course.name}</td>
                  <td className="text-center py-3 px-3">
                    {calc.midtermScore}
                  </td>
                  <td className="text-center py-3 px-3">
                    {calc.projectScore}
                  </td>
                  <td className="text-center py-3 px-3">
                    {calc.targetScore}
                  </td>
                  <td className="text-center py-3 px-3 font-medium text-cyan-300">
                    {calc.requiredFinalScore.toFixed(2)}
                  </td>
                  <td className="text-center py-3 px-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        calc.status === "ALREADY_SAFE"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : calc.status === "IMPOSSIBLE"
                            ? "bg-red-500/20 text-red-300"
                            : "bg-violet-500/20 text-violet-300"
                      }`}
                    >
                      {getStatusLabel(calc.status)}
                    </span>
                  </td>
                  <td className="text-right py-3 px-4 text-white/50">
                    {formatDate(calc.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {calculations.length === 0 && (
          <div className="text-center py-12 text-white/50">
            Henüz hesaplama yapılmamış.
          </div>
        )}
      </Card>
    </div>
  );
}
