"use server";

import { and, asc, eq, gt, inArray, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { answers, chapters, choices, lessons, lessonProgress, questions } from "@/db/schema";
import { requireSession } from "@/lib/session";
import type { ActionResult } from "@/types/action-result";
import { latihanSchema } from "@/lib/validations";

export type LatihanFeedback = {
  questionId: string;
  choiceId: string;
  benar: boolean;
  explanationAr: string;
  explanationId: string;
  kutipanAr: string;
};

export type LatihanResult = {
  skor: number;
  total: number;
  feedback: LatihanFeedback[];
  selesai: boolean;
  nextChapterId: string | null;
  nextTitle: string | null;
};

export async function kirimLatihanAction(
  _prev: ActionResult<LatihanResult> | null,
  formData: FormData,
): Promise<ActionResult<LatihanResult>> {
  let session;
  try {
    session = await requireSession();
  } catch {
    return { success: false, error: "Sesi kamu habis. Masuk lagi untuk mengirim jawaban." };
  }

  let parsedAnswers: unknown;
  try {
    parsedAnswers = JSON.parse(String(formData.get("answers") ?? "[]"));
  } catch {
    return { success: false, error: "Jawaban tidak terbaca. Coba lagi." };
  }

  const parsed = latihanSchema.safeParse({
    lessonId: formData.get("lessonId"),
    answers: parsedAnswers,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Pilih satu jawaban terlebih dahulu",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const userId = session.user.id;
  const { lessonId } = parsed.data;

  try {

  const questionRows = await db
    .select({
      id: questions.id,
      promptAr: questions.promptAr,
      explanationAr: questions.explanationAr,
      explanationId: questions.explanationId,
    })
    .from(questions)
    .where(eq(questions.lessonId, lessonId));

  if (questionRows.length === 0) {
    return { success: false, error: "Belum ada soal pada sub bab ini" };
  }

  const questionIds = new Set(questionRows.map((row) => row.id));
  if (parsed.data.answers.some((answer) => !questionIds.has(answer.questionId))) {
    return { success: false, error: "Soal tidak sesuai dengan sub bab ini" };
  }

  const choiceIds = parsed.data.answers.map((answer) => answer.choiceId);
  const choiceRows = await db
    .select({ id: choices.id, questionId: choices.questionId, isCorrect: choices.isCorrect })
    .from(choices)
    .where(inArray(choices.id, choiceIds));
  const choiceMap = new Map(choiceRows.map((row) => [row.id, row]));

  if (choiceRows.some((row) => !questionIds.has(row.questionId))) {
    return { success: false, error: "Pilihan tidak sesuai dengan soal" };
  }

  const existingRows = await db
    .select({
      id: answers.id,
      questionId: answers.questionId,
      choiceId: answers.choiceId,
      isCorrect: choices.isCorrect,
    })
    .from(answers)
    .innerJoin(choices, eq(choices.id, answers.choiceId))
    .where(
      and(eq(answers.userId, userId), inArray(answers.questionId, [...questionIds])),
    );
  const existingMap = new Map(existingRows.map((row) => [row.questionId, row]));

  const feedback: LatihanFeedback[] = [];
  let skor = 0;

  for (const answer of parsed.data.answers) {
    const choice = choiceMap.get(answer.choiceId);
    const question = questionRows.find((row) => row.id === answer.questionId);
    if (!choice || !question) continue;

    const benar = choice.isCorrect;
    const previous = existingMap.get(answer.questionId);

    if (!previous) {
      await db.insert(answers).values({
        userId,
        questionId: answer.questionId,
        choiceId: answer.choiceId,
      });
    } else if (!(previous.isCorrect && !benar)) {
      await db
        .update(answers)
        .set({ choiceId: answer.choiceId })
        .where(eq(answers.id, previous.id));
    }

    const terkunciBenar = Boolean(previous?.isCorrect && !benar);
    if (previous?.isCorrect || benar) skor++;

    feedback.push({
      questionId: answer.questionId,
      choiceId: terkunciBenar ? (previous?.choiceId ?? answer.choiceId) : answer.choiceId,
      benar: terkunciBenar ? true : benar,
      explanationAr: question.explanationAr,
      explanationId: question.explanationId,
      kutipanAr: question.promptAr,
    });
  }

  const selesai =
    parsed.data.answers.length === questionRows.length && skor === questionRows.length;
  let nextChapterId: string | null = null;
  let nextTitle: string | null = null;

  const [existingProgress] = await db
    .select({ bestScore: lessonProgress.bestScore, status: lessonProgress.status })
    .from(lessonProgress)
    .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, lessonId)))
    .limit(1);

  const bestScore = Math.max(skor, existingProgress?.bestScore ?? 0);
  const progressStatus =
    selesai || existingProgress?.status === "selesai" ? "selesai" : "tersedia";

  await db
    .insert(lessonProgress)
    .values({
      userId,
      lessonId,
      status: progressStatus,
      bestScore,
      questionCount: questionRows.length,
    })
    .onConflictDoUpdate({
      target: [lessonProgress.userId, lessonProgress.lessonId],
      set: {
        status: progressStatus,
        bestScore,
        questionCount: questionRows.length,
      },
    });

  if (selesai) {
    const [current] = await db
      .select({
        bookId: chapters.bookId,
        position: chapters.position,
      })
      .from(lessons)
      .innerJoin(chapters, eq(chapters.id, lessons.chapterId))
      .where(eq(lessons.id, lessonId))
      .limit(1);

    if (current) {
      const [next] = await db
        .select({
          chapterId: chapters.id,
          lessonId: lessons.id,
          title: chapters.title,
        })
        .from(chapters)
        .innerJoin(lessons, eq(lessons.chapterId, chapters.id))
        .where(and(eq(chapters.bookId, current.bookId), gt(chapters.position, current.position)))
        .orderBy(asc(chapters.position))
        .limit(1);

      if (next) {
        await db
          .insert(lessonProgress)
          .values({
            userId,
            lessonId: next.lessonId,
            status: "tersedia",
            questionCount: 0,
          })
          .onConflictDoUpdate({
            target: [lessonProgress.userId, lessonProgress.lessonId],
            set: {
              status: sql`CASE WHEN ${lessonProgress.status} = 'selesai' THEN ${lessonProgress.status} ELSE 'tersedia' END`,
            },
          });
        nextChapterId = next.chapterId;
        nextTitle = next.title;
      }
    }
  }

  revalidatePath("/dashboard");
  revalidatePath("/pembelajaran");

  return {
    success: true,
    data: {
      skor,
      total: questionRows.length,
      feedback,
      selesai,
      nextChapterId,
      nextTitle,
    },
  };
  } catch (err) {
    console.error("[kirimLatihanAction]", err);
    return { success: false, error: "Gagal mengirim jawaban. Coba lagi." };
  }
}
