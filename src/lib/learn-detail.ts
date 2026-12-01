import { and, asc, count, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { answers, books, chapters, lessons, lessonProgress, questions } from "@/db/schema";

export type ChapterListItem = {
  id: string;
  chapterId: string;
  title: string;
  position: number;
  status: string;
  questionCount: number;
  answeredCount: number;
};

export type BookDetail = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  level: string;
  chapters: ChapterListItem[];
};

export async function getBookBySlug(
  slug: string,
  userId: string | null,
): Promise<BookDetail | null> {
  const [book] = await db
    .select({
      id: books.id,
      slug: books.slug,
      title: books.title,
      titleAr: books.titleAr,
      level: books.level,
    })
    .from(books)
    .where(eq(books.slug, slug))
    .limit(1);

  if (!book) return null;

  const rows = await db
    .select({
      chapterId: chapters.id,
      lessonId: lessons.id,
      title: chapters.title,
      position: chapters.position,
      status: lessons.status,
      questionCount: sql<number>`count(distinct ${questions.id})::int`.mapWith(Number),
    })
    .from(chapters)
    .leftJoin(lessons, eq(lessons.chapterId, chapters.id))
    .leftJoin(questions, eq(questions.lessonId, lessons.id))
    .where(eq(chapters.bookId, book.id))
    .groupBy(chapters.id, lessons.id)
    .orderBy(asc(chapters.position));

  const progressRows =
    userId
      ? await db
          .select({ lessonId: lessonProgress.lessonId, status: lessonProgress.status })
          .from(lessonProgress)
          .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
          .innerJoin(chapters, eq(chapters.id, lessons.chapterId))
          .where(and(eq(lessonProgress.userId, userId), eq(chapters.bookId, book.id)))
      : [];
  const progressMap = new Map(progressRows.map((row) => [row.lessonId, row.status]));

  const answeredRows = userId
    ? await db
        .select({
          lessonId: questions.lessonId,
          total: count(answers.id),
        })
        .from(answers)
        .innerJoin(questions, eq(questions.id, answers.questionId))
        .innerJoin(lessons, eq(lessons.id, questions.lessonId))
        .innerJoin(chapters, eq(chapters.id, lessons.chapterId))
        .where(and(eq(chapters.bookId, book.id), eq(answers.userId, userId)))
        .groupBy(questions.lessonId)
    : [];

  const answeredMap = new Map(answeredRows.map((row) => [row.lessonId, row.total]));

  return {
    ...book,
    chapters: rows.map((row, index) => {
      const lessonId = row.lessonId ?? row.chapterId;
      const progressStatus = progressMap.get(row.lessonId ?? "");
      const fallbackStatus = index === 0 ? "tersedia" : "terkunci";
      return {
        id: lessonId,
        chapterId: row.chapterId,
        title: row.title,
        position: row.position,
        status: progressStatus ?? fallbackStatus,
        questionCount: row.questionCount,
        answeredCount: answeredMap.get(row.lessonId ?? "") ?? 0,
      };
    }),
  };
}
