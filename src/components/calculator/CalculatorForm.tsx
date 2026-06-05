"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import {
  getStatusLabel,
  getStatusMessage,
  type CalculationStatus,
} from "@/lib/grade-calculator";

interface Course {
  id: string;
  name: string;
  projectWeight: number;
  midtermWeight: number;
  finalWeight: number;
}

interface CalculationResult {
  requiredFinalScore: number;
  currentWeightedScore: number;
  status: CalculationStatus;
  courseName: string;
}

interface CalculatorFormProps {
  courses: Course[];
}

export function CalculatorForm({ courses }: CalculatorFormProps) {
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [midtermScore, setMidtermScore] = useState("");
  const [projectScore, setProjectScore] = useState("");
  const [targetScore, setTargetScore] = useState("60");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CalculationResult | null>(null);

  const selectedCourse = courses.find((c) => c.id === courseId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          midtermScore: parseFloat(midtermScore),
          projectScore: parseFloat(projectScore),
          targetScore: parseFloat(targetScore),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Hesaplama başarısız oldu");
        return;
      }

      setResult(data);
    } catch {
      setError("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  const statusColors: Record<CalculationStatus, string> = {
    CAN_PASS: "from-violet-600/20 to-cyan-500/20 border-violet-500/30",
    ALREADY_SAFE: "from-emerald-600/20 to-green-500/20 border-emerald-500/30",
    IMPOSSIBLE: "from-red-600/20 to-orange-500/20 border-red-500/30",
  };

  const statusTextColors: Record<CalculationStatus, string> = {
    CAN_PASS: "text-cyan-300",
    ALREADY_SAFE: "text-emerald-300",
    IMPOSSIBLE: "text-red-300",
  };

  return (
    <div className="space-y-8">
      <Card className="neon-glow">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Select
            label="Ders Seçimi"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            options={[
              { value: "", label: "Ders seçin..." },
              ...courses.map((c) => ({ value: c.id, label: c.name })),
            ]}
          />

          {selectedCourse && (
            <div className="flex flex-wrap gap-2 text-xs text-white/50">
              <span className="rounded-full bg-white/10 px-3 py-1">
                Proje: %{selectedCourse.projectWeight}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Vize: %{selectedCourse.midtermWeight}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Final: %{selectedCourse.finalWeight}
              </span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Vize / Ara Sınav Notu"
              type="number"
              min="0"
              max="100"
              step="0.01"
              placeholder="0 - 100"
              value={midtermScore}
              onChange={(e) => setMidtermScore(e.target.value)}
              required
            />
            <Input
              label="Proje Notu"
              type="number"
              min="0"
              max="100"
              step="0.01"
              placeholder="0 - 100"
              value={projectScore}
              onChange={(e) => setProjectScore(e.target.value)}
              required
            />
          </div>

          <Input
            label="Hedef Geçme Notu"
            type="number"
            min="0"
            max="100"
            step="0.01"
            placeholder="Varsayılan: 60"
            value={targetScore}
            onChange={(e) => setTargetScore(e.target.value)}
            required
          />

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <Button type="submit" size="lg" loading={loading} className="w-full">
            Hesapla
          </Button>
        </form>
      </Card>

      {result && (
        <Card
          className={`animate-fade-in-up bg-gradient-to-br ${statusColors[result.status]} border`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Sonuç — {result.courseName}
              </h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${statusTextColors[result.status]} bg-white/10`}
              >
                {getStatusLabel(result.status)}
              </span>
            </div>

            <p className={`text-xl font-bold ${statusTextColors[result.status]}`}>
              {getStatusMessage(result.status, result.requiredFinalScore)}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-sm text-white/50">Gerekli Final Notu</p>
                <p className="text-2xl font-bold text-white">
                  {result.requiredFinalScore.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-sm text-white/50">Şu Anki Katkılı Puan</p>
                <p className="text-2xl font-bold text-white">
                  {result.currentWeightedScore.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
