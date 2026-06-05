"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

interface CourseData {
  id?: string;
  name: string;
  projectWeight: number;
  midtermWeight: number;
  finalWeight: number;
  isActive: boolean;
}

interface CourseFormProps {
  initialData?: CourseData;
  onSuccess: () => void;
  onCancel: () => void;
}

export function CourseForm({
  initialData,
  onSuccess,
  onCancel,
}: CourseFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [projectWeight, setProjectWeight] = useState(
    String(initialData?.projectWeight ?? 30)
  );
  const [midtermWeight, setMidtermWeight] = useState(
    String(initialData?.midtermWeight ?? 30)
  );
  const [finalWeight, setFinalWeight] = useState(
    String(initialData?.finalWeight ?? 40)
  );
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total =
    parseInt(projectWeight || "0") +
    parseInt(midtermWeight || "0") +
    parseInt(finalWeight || "0");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = {
      name,
      projectWeight: parseInt(projectWeight),
      midtermWeight: parseInt(midtermWeight),
      finalWeight: parseInt(finalWeight),
      isActive,
    };

    try {
      const url = initialData?.id
        ? `/api/admin/courses/${initialData.id}`
        : "/api/admin/courses";
      const method = initialData?.id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "İşlem başarısız");
        return;
      }

      onSuccess();
    } catch {
      setError("Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h3 className="text-lg font-semibold text-white mb-4">
        {initialData?.id ? "Dersi Düzenle" : "Yeni Ders Ekle"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Ders Adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Örn: Nesne Tabanlı Programlama"
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="Proje (%)"
            type="number"
            min="0"
            max="100"
            value={projectWeight}
            onChange={(e) => setProjectWeight(e.target.value)}
            required
          />
          <Input
            label="Vize (%)"
            type="number"
            min="0"
            max="100"
            value={midtermWeight}
            onChange={(e) => setMidtermWeight(e.target.value)}
            required
          />
          <Input
            label="Final (%)"
            type="number"
            min="0"
            max="100"
            value={finalWeight}
            onChange={(e) => setFinalWeight(e.target.value)}
            required
          />
        </div>

        <div
          className={`text-sm ${total === 100 ? "text-emerald-400" : "text-red-400"}`}
        >
          Toplam: %{total} {total !== 100 && "(100 olmalı)"}
        </div>

        <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="rounded border-white/20 bg-white/5 text-violet-600 focus:ring-violet-500"
          />
          Aktif
        </label>

        {error && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <Button type="submit" loading={loading}>
            {initialData?.id ? "Güncelle" : "Ekle"}
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel}>
            İptal
          </Button>
        </div>
      </form>
    </Card>
  );
}
