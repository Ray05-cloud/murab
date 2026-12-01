"use server";

import { and, eq, inArray, isNull } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { answers, choices, examAttempts, questions } from "@/db/schema";
import { requireSession } from "@/lib/session";
import type { ActionResult } from "@/types/action-result";
import { ujianSchema } from "@/lib/validations";
import { BANK_PASS_SCORE } from "@/lib/bank-constants";

export type UjianFeedback = {
  questionId: string;
  choiceId: string;
  benar: boolean;
  explanationAr: string;
  explanationId: string;
};

export type UjianResult = {
  attemptId: string;
  skor: number;
  total: number;
  passed: boolean;
  feedback: UjianFeedback[];
};

export async function kirimUjianAction(
  _prev: ActionResult<UjianResult> | null,
  formData: FormData,
): Promise<ActionResult<UjianResult>> {
  let session;
  try {
    session = await requireSession();
  } catch {
    return { success: false, error: "Sesi kamu habis. Masuk lagi untuk mengumpulkan ujian." };
  }
  let parsedAnswers: unknown;
  try {
    parsedAnswers = JSON.parse(String(formData.get("answers") ?? "[]"));
  } catch {
    return { success: false, error: "Jawaban tidak terbaca. Coba lagi." };
  }

  const parsed = ujianSchema.safeParse({
    bookId: formData.get("bookId"),
    answers: parsedAnswers,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Periksa kembali jawabanmu.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const userId = session.user.id;
  const { bookId } = parsed.data;

  try {
    const questionRows = await db
      .select({
        id: questions.id,
        explanationAr: questions.explanationAr,
        explanationId: questions.explanationId,
      })
      .from(questions)
      .where(and(eq(questions.bookId, bookId), isNull(questions.lessonId)));

    if (questionRows.length === 0) {
      return { success: false, error: "Belum ada soal ujian untuk kitab ini." };
    }

    const questionIds = new Set(questionRows.map((row) => row.id));
    if (parsed.data.answers.some((answer) => !questionIds.has(answer.questionId))) {
      return { success: false, error: "Ada soal yang tidak sesuai dengan ujian ini." };
    }

    const answerMap = new Map(parsed.data.answers.map((a) => [a.questionId, a]));
    if (answerMap.size !== questionRows.length) {
      return { success: false, error: "Jawab semua soal sebelum mengumpulkan ujian." };
    }

    const choiceIds = parsed.data.answers.map((answer) => answer.choiceId);
    const choiceRows = await db
      .select({ id: choices.id, questionId: choices.questionId, isCorrect: choices.isCorrect })
      .from(choices)
      .where(inArray(choices.id, choiceIds));

    if (choiceRows.length !== choiceIds.length) {
      return { success: false, error: "Ada pilihan jawaban yang tidak valid." };
    }

    const choiceMap = new Map(choiceRows.map((row) => [row.id, row]));
    if (choiceRows.some((row) => !questionIds.has(row.questionId))) {
      return { success: false, error: "Pilihan tidak sesuai dengan soal ujian." };
    }

    let skor = 0;
    const feedback: UjianFeedback[] = [];

    for (const question of questionRows) {
      const submitted = answerMap.get(question.id);
      if (!submitted) continue;
      const choice = choiceMap.get(submitted.choiceId);
      if (!choice) continue;
      const benar = choice.isCorrect;
      if (benar) skor++;
      feedback.push({
        questionId: question.id,
        choiceId: submitted.choiceId,
        benar,
        explanationAr: question.explanationAr,
        explanationId: question.explanationId,
      });
    }

    const passed = skor >= BANK_PASS_SCORE;

    const [attempt] = await db
      .insert(examAttempts)
      .values({
        userId,
        bookId,
        score: skor,
        passed,
        submittedAt: new Date(),
      })
      .returning({ id: examAttempts.id });

    const answerValues = parsed.data.answers.map((a) => ({
      userId,
      questionId: a.questionId,
      attemptId: attempt.id,
      choiceId: a.choiceId,
      flagged: a.flagged ?? false,
    }));

    if (answerValues.length > 0) {
      await db.insert(answers).values(answerValues);
    }

    revalidatePath("/bank-soal");
  revalidatePath("/dashboard");

    return {
      success: true,
      data: {
        attemptId: attempt.id,
        skor,
        total: questionRows.length,
        passed,
        feedback,
      },
    };
  } catch (err) {
    console.error("[kirimUjianAction]", err);
    return { success: false, error: "Gagal mengumpulkan ujian. Coba lagi." };
  }
}
