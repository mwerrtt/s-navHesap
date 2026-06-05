"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CourseForm } from "./CourseForm";
import { formatDate } from "@/lib/utils";

interface Course {
  id: string;
  name: string;
  slug: string;
  projectWeight: number;
  midtermWeight: number;
  finalWeight: number;
  isActive: boolean;
  createdAt: string;
}

interface CourseListProps {
  initialCourses: Course[];
}

export function CourseList({ initialCourses }: CourseListProps) {
  const [courses, setCourses] = useState(initialCourses);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  async function refreshCourses() {
    const res = await fetch("/api/admin/courses");
    const data = await res.json();
    setCourses(data);
  }

  function handleSuccess() {
    setShowForm(false);
    setEditingCourse(null);
    refreshCourses();
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`"${name}" dersini silmek istediğinize emin misiniz?`)) return;

    const res = await fetch(`/api/admin/courses/${id}`, { method: "DELETE" });
    if (res.ok) refreshCourses();
  }

  if (showForm || editingCourse) {
    return (
      <CourseForm
        initialData={editingCourse || undefined}
        onSuccess={handleSuccess}
        onCancel={() => {
          setShowForm(false);
          setEditingCourse(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">Ders Yönetimi</h2>
        <Button onClick={() => setShowForm(true)}>+ Yeni Ders</Button>
      </div>

      <div className="space-y-3">
        {courses.map((course) => (
          <Card key={course.id} className="p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white">{course.name}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      course.isActive
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-red-500/20 text-red-300"
                    }`}
                  >
                    {course.isActive ? "Aktif" : "Pasif"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2 text-xs text-white/50">
                  <span>Proje: %{course.projectWeight}</span>
                  <span>•</span>
                  <span>Vize: %{course.midtermWeight}</span>
                  <span>•</span>
                  <span>Final: %{course.finalWeight}</span>
                  <span>•</span>
                  <span>{formatDate(course.createdAt)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setEditingCourse(course)}
                >
                  Düzenle
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(course.id, course.name)}
                >
                  Sil
                </Button>
              </div>
            </div>
          </Card>
        ))}

        {courses.length === 0 && (
          <Card className="text-center py-8 text-white/50">
            Henüz ders eklenmemiş.
          </Card>
        )}
      </div>
    </div>
  );
}
