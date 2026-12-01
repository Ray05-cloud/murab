import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { answers, books, choices, examAttempts, questions } from "@/db/schema";
import type { BookListItem } from "@/lib/learn";

export const BANK_TARGET = 100;

export type BankBookItem = BookListItem & {
  bankQuestionCount: number;
  correctCount: number;
  bestScore: number | null;
};

export async function getBankBooks(userId: string): Promise<BankBookItem[]> {
  const rows = await db
    .select({
      id: books.id,
      slug: books.slug,
      title: books.title,
      titleAr: books.titleAr,
      author: books.author,
      level: books.level,
      description: books.description,
      bankQuestionCount: sql<number>`count(distinct ${questions.id})::int`.mapWith(Number),
    })
    .from(books)
    .leftJoin(
      questions,
      and(eq(questions.bookId, books.id), isNull(questions.lessonId)),
    )
    .groupBy(books.id)
    .orderBy(asc(books.level), asc(books.title));

  const [correctRows, attemptRows] = await Promise.all([
    db
      .select({
        bookId: questions.bookId,
        total: sql<number>`count(distinct ${questions.id})::int`.mapWith(Number),
      })
      .from(answers)
      .innerJoin(questions, eq(questions.id, answers.questionId))
      .innerJoin(choices, eq(choices.id, answers.choiceId))
      .where(
        and(
          eq(answers.userId, userId),
          isNull(questions.lessonId),
          eq(choices.isCorrect, true),
        ),
      )
      .groupBy(questions.bookId),
    db
      .select({
        bookId: examAttempts.bookId,
        best: sql<number>`max(${examAttempts.score})::int`.mapWith(Number),
      })
      .from(examAttempts)
      .where(eq(examAttempts.userId, userId))
      .groupBy(examAttempts.bookId),
  ]);

  const correctMap = new Map(correctRows.map((row) => [row.bookId, row.total]));
  const bestMap = new Map(attemptRows.map((row) => [row.bookId, row.best]));

  return rows.map((row) => {
    const bankQuestionCount = row.bankQuestionCount;
    const target = bankQuestionCount > 0 ? bankQuestionCount : BANK_TARGET;
    return {
      ...row,
      chapterCount: 0,
      lessonCount: target,
      questionCount: bankQuestionCount,
      answeredCount: correctMap.get(row.id) ?? 0,
      completedLessonCount: correctMap.get(row.id) ?? 0,
      bankQuestionCount,
      correctCount: correctMap.get(row.id) ?? 0,
      bestScore: bestMap.get(row.id) ?? null,
    };
  });
}
