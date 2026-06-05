import { z } from "zod";

export const scoreSchema = z
  .number({ invalid_type_error: "Geçerli bir sayı girin" })
  .min(0, "Not 0'dan küçük olamaz")
  .max(100, "Not 100'den büyük olamaz");

export const calculateSchema = z.object({
  courseId: z.string().min(1, "Ders seçimi zorunludur"),
  midtermScore: scoreSchema,
  projectScore: scoreSchema,
  targetScore: scoreSchema.default(60),
});

export const loginSchema = z.object({
  email: z.string().email("Geçerli bir e-posta girin"),
  password: z.string().min(1, "Şifre zorunludur"),
});

export const courseSchema = z
  .object({
    name: z.string().min(1, "Ders adı boş olamaz"),
    slug: z.string().optional(),
    projectWeight: z
      .number()
      .min(0, "Proje yüzdesi negatif olamaz")
      .max(100, "Proje yüzdesi 100'den büyük olamaz"),
    midtermWeight: z
      .number()
      .min(0, "Vize yüzdesi negatif olamaz")
      .max(100, "Vize yüzdesi 100'den büyük olamaz"),
    finalWeight: z
      .number()
      .min(0, "Final yüzdesi negatif olamaz")
      .max(100, "Final yüzdesi 100'den büyük olamaz"),
    isActive: z.boolean().default(true),
  })
  .refine(
    (data) => data.projectWeight + data.midtermWeight + data.finalWeight === 100,
    {
      message: "Proje + Vize + Final toplamı 100 olmalı",
      path: ["finalWeight"],
    }
  );

export type CalculateInput = z.infer<typeof calculateSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CourseInput = z.infer<typeof courseSchema>;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
