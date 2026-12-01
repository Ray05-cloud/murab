import { z } from "zod";

export const masukSchema = z.object({
  email: z.email("Format email tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter"),
});

export const daftarSchema = z
  .object({
    name: z.string().min(2, "Nama minimal 2 karakter").max(80, "Nama maksimal 80 karakter"),
    email: z.email("Format email tidak valid"),
    password: z.string().min(8, "Password minimal 8 karakter"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Konfirmasi password tidak sama",
    path: ["confirmPassword"],
  });

export const latihanSchema = z.object({
  lessonId: z.uuid("Sub bab tidak valid"),
  answers: z
    .array(
      z.object({
        questionId: z.uuid("Soal tidak valid"),
        choiceId: z.uuid("Pilihan tidak valid"),
      }),
    )
    .min(1, "Pilih satu jawaban terlebih dahulu"),
});

export type MasukInput = z.infer<typeof masukSchema>;
export type DaftarInput = z.infer<typeof daftarSchema>;
export type LatihanInput = z.infer<typeof latihanSchema>;
export type UjianInput = z.infer<typeof ujianSchema>;
export const ujianSchema = z.object({
  bookId: z.uuid("Kitab tidak valid"),
  answers: z
    .array(
      z.object({
        questionId: z.uuid("Soal tidak valid"),
        choiceId: z.uuid("Pilihan tidak valid"),
        flagged: z.boolean().optional().default(false),
      }),
    )
    .min(1, "Pilih satu jawaban terlebih dahulu"),
});
