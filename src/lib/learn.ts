import { and, asc, count, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { answers, books, chapters, lessonProgress, lessons, questions } from "@/db/schema";

export type BookListItem = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  author: string;
  level: string;
  description: string;
  chapterCount: number;
  lessonCount: number;
  questionCount: number;
  answeredCount: number;
  completedLessonCount: number;
};

type BookRow = Omit<BookListItem, "answeredCount" | "completedLessonCount">;

export async function getBooks(userId: string): Promise<BookListItem[]> {
  const rows = await db
    .select({
      id: books.id,
      slug: books.slug,
      title: books.title,
      titleAr: books.titleAr,
      author: books.author,
      level: books.level,
      description: books.description,
      chapterCount: sql<number>`count(distinct ${chapters.id})::int`.mapWith(Number),
      lessonCount: sql<number>`count(distinct ${lessons.id})::int`.mapWith(Number),
      questionCount: sql<number>`count(distinct ${questions.id})::int`.mapWith(Number),
    })
    .from(books)
    .leftJoin(chapters, eq(chapters.bookId, books.id))
    .leftJoin(lessons, eq(lessons.chapterId, chapters.id))
    .leftJoin(questions, eq(questions.lessonId, lessons.id))
    .groupBy(books.id)
    .orderBy(asc(books.level), asc(books.title));

  const [answeredRows, completedRows] = await Promise.all([
    db
      .select({ bookId: questions.bookId, total: count(answers.id) })
      .from(answers)
      .innerJoin(questions, eq(questions.id, answers.questionId))
      .where(eq(answers.userId, userId))
      .groupBy(questions.bookId),
    db
      .select({ bookId: chapters.bookId, total: count(lessonProgress.id) })
      .from(lessonProgress)
      .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
      .innerJoin(chapters, eq(chapters.id, lessons.chapterId))
      .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.status, "selesai")))
      .groupBy(chapters.bookId),
  ]);

  const answeredMap = new Map(answeredRows.map((row) => [row.bookId, row.total]));
  const completedMap = new Map(completedRows.map((row) => [row.bookId, row.total]));

  return (rows as BookRow[]).map((row) => ({
    ...row,
    answeredCount: answeredMap.get(row.id) ?? 0,
    completedLessonCount: completedMap.get(row.id) ?? 0,
  }));
}
