import { Card } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          Hakkında
        </h1>
        <p className="text-white/60 mt-3">
          SınavHesap — Öğrenciler için final notu hesaplayıcı
        </p>
      </div>

      <div className="space-y-6">
        <Card>
          <h2 className="text-xl font-semibold text-white mb-3">Proje Amacı</h2>
          <p className="text-white/70 leading-relaxed">
            SınavHesap, İzmir Ekonomi Üniversitesi Bilgisayar Programcılığı
            öğrencileri için geliştirilmiş bir final notu hesaplama
            uygulamasıdır. Öğrenciler vize, proje ve hedef geçme notlarını
            girerek final sınavından kaç almaları gerektiğini anında
            öğrenebilir.
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-white mb-3">
            Desteklenen Dersler
          </h2>
          <div className="space-y-3 text-white/70">
            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span>Nesne Tabanlı Programlama</span>
              <span className="text-sm text-white/50">Proje %30 · Vize %30 · Final %40</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span>Görsel Programlama</span>
              <span className="text-sm text-white/50">Proje %30 · Vize %30 · Final %40</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span>Veri Tabanı</span>
              <span className="text-sm text-white/50">Proje %35 · Vize %25 · Final %40</span>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-white mb-3">Teknolojiler</h2>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "PostgreSQL",
              "Prisma",
              "Zod",
              "Docker",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-white/10 px-3 py-1 text-sm text-white/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
