import { CalculatorForm } from "@/components/calculator/CalculatorForm";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const courses = await prisma.course.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      projectWeight: true,
      midtermWeight: true,
      finalWeight: true,
    },
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="text-center mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-4 py-1.5 text-sm text-violet-300">
          İEÜ Bilgisayar Programcılığı
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Finalden{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Kaç Almam Lazım?
          </span>
        </h1>
        <p className="text-lg text-white/60 max-w-xl mx-auto">
          Vize ve proje notunu gir, dersi geçmek için finalde kaç alman
          gerektiğini anında öğren.
        </p>
      </div>

      <CalculatorForm courses={courses} />

      <div className="mt-12 glass-card p-6 text-sm text-white/50 space-y-2">
        <h3 className="text-white/80 font-medium">Nasıl Çalışır?</h3>
        <p>
          Dersin değerlendirme oranlarına göre vize ve proje notunun katkılı
          puanı hesaplanır. Hedef notundan bu katkı çıkarılarak finalden
          almanız gereken minimum not bulunur.
        </p>
        <p>
          Örnek: Proje %30, Vize %30, Final %40 olan bir derste vize 50, proje
          70, hedef 60 girildiğinde → Gerekli Final = (60 - 70×0.30 - 50×0.30)
          / 0.40 = <strong className="text-white/70">62.50</strong>
        </p>
      </div>
    </div>
  );
}
